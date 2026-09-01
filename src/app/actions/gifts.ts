"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import type { ActionResult } from "@/app/actions/weddings"
import {
  createGift,
  createGiftContribution,
  deleteGift,
  deleteGiftContribution,
  updateGift,
} from "@/services/gifts"
import { updateWeddingSettings } from "@/services/weddings"
import {
  confirmGiftSchema,
  giftSchema,
  pixKeySchema,
  updateGiftSchema,
} from "@/lib/validations/gifts"
import {
  GALLERY_BUCKET,
  deleteWeddingMedia,
  storagePathFromPublicUrl,
} from "@/lib/storage/wedding-media"

async function requireOwnedWedding(weddingId: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." as const, supabase, wedding: null }
  }

  const { data: wedding } = await supabase
    .from("weddings")
    .select("id, slug, owner_id")
    .eq("id", weddingId)
    .eq("owner_id", user.id)
    .maybeSingle()

  if (!wedding) {
    return { error: "Casamento não encontrado." as const, supabase, wedding: null }
  }

  return { error: null, supabase, wedding }
}

function revalidateGifts(slug: string) {
  revalidatePath("/dashboard")
  revalidatePath("/dashboard/gifts")
  revalidatePath(`/w/${slug}`)
}

export async function createGiftAction(input: {
  weddingId: string
  name: string
  description?: string | null
  price: number
  quantity: number
  checkoutUrl?: string | null
  imageUrl?: string | null
  isActive?: boolean
}): Promise<ActionResult> {
  const parsed = giftSchema.safeParse(input)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const { error, supabase, wedding } = await requireOwnedWedding(
    parsed.data.weddingId
  )
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  try {
    await createGift(supabase, {
      wedding_id: wedding.id,
      name: parsed.data.name,
      description: parsed.data.description || null,
      price: parsed.data.price,
      quantity: parsed.data.quantity,
      checkout_url: parsed.data.checkoutUrl,
      image_url: parsed.data.imageUrl || null,
      is_active: parsed.data.isActive ?? true,
    })
  } catch {
    return { error: "Não foi possível salvar o presente." }
  }

  revalidateGifts(wedding.slug)
  return { success: "Presente adicionado." }
}

export async function updateGiftAction(input: {
  weddingId: string
  giftId: string
  name: string
  description?: string | null
  price: number
  quantity: number
  checkoutUrl?: string | null
  imageUrl?: string | null
  isActive?: boolean
}): Promise<ActionResult> {
  const parsed = updateGiftSchema.safeParse(input)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const { error, supabase, wedding } = await requireOwnedWedding(
    parsed.data.weddingId
  )
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  const { data: current } = await supabase
    .from("gifts")
    .select("id, image_url")
    .eq("id", parsed.data.giftId)
    .eq("wedding_id", wedding.id)
    .maybeSingle()

  if (!current) {
    return { error: "Presente não encontrado." }
  }

  if (
    parsed.data.imageUrl &&
    parsed.data.imageUrl !== current.image_url &&
    current.image_url
  ) {
    const path = storagePathFromPublicUrl(current.image_url, GALLERY_BUCKET)
    if (path) {
      await deleteWeddingMedia(supabase, GALLERY_BUCKET, path).catch(
        () => undefined
      )
    }
  }

  try {
    await updateGift(supabase, parsed.data.giftId, {
      name: parsed.data.name,
      description: parsed.data.description || null,
      price: parsed.data.price,
      quantity: parsed.data.quantity,
      checkout_url: parsed.data.checkoutUrl,
      image_url: parsed.data.imageUrl ?? current.image_url,
      is_active: parsed.data.isActive,
    })
  } catch {
    return { error: "Não foi possível atualizar o presente." }
  }

  revalidateGifts(wedding.slug)
  return { success: "Presente atualizado." }
}

export async function deleteGiftAction(
  weddingId: string,
  giftId: string
): Promise<ActionResult> {
  const { error, supabase, wedding } = await requireOwnedWedding(weddingId)
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  const { data: current } = await supabase
    .from("gifts")
    .select("id, image_url")
    .eq("id", giftId)
    .eq("wedding_id", wedding.id)
    .maybeSingle()

  if (!current) {
    return { error: "Presente não encontrado." }
  }

  try {
    await deleteGift(supabase, giftId)
    if (current.image_url) {
      const path = storagePathFromPublicUrl(current.image_url, GALLERY_BUCKET)
      if (path) {
        await deleteWeddingMedia(supabase, GALLERY_BUCKET, path).catch(
          () => undefined
        )
      }
    }
  } catch {
    return { error: "Não foi possível excluir o presente." }
  }

  revalidateGifts(wedding.slug)
  return { success: "Presente excluído." }
}

export async function updatePixKeyAction(
  weddingId: string,
  pixKey: string
): Promise<ActionResult> {
  const parsed = pixKeySchema.safeParse({ weddingId, pixKey })
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const { error, wedding } = await requireOwnedWedding(parsed.data.weddingId)
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  const supabase = await createClient()
  try {
    await updateWeddingSettings(supabase, wedding.id, {
      pix_key: parsed.data.pixKey,
    })
  } catch {
    return { error: "Não foi possível salvar a chave PIX." }
  }

  revalidateGifts(wedding.slug)
  return { success: "Chave PIX salva." }
}

export async function confirmGiftAction(input: {
  giftId: string
  guestName: string
}): Promise<ActionResult> {
  const parsed = confirmGiftSchema.safeParse(input)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const supabase = await createClient()
  const { data: gift } = await supabase
    .from("gifts")
    .select("id, price, is_active, wedding_id")
    .eq("id", parsed.data.giftId)
    .eq("is_active", true)
    .maybeSingle()

  if (!gift) {
    return { error: "Não foi possível confirmar o presente." }
  }

  const { data: wedding } = await supabase
    .from("weddings")
    .select("status")
    .eq("id", gift.wedding_id)
    .maybeSingle()

  if (!wedding || wedding.status !== "published") {
    return { error: "Não foi possível confirmar o presente." }
  }

  try {
    await createGiftContribution(supabase, {
      gift_id: gift.id,
      guest_name: parsed.data.guestName,
      guest_email: null,
      amount: gift.price ?? 0,
      status: "completed",
    })
  } catch {
    return { error: "Não foi possível confirmar o presente." }
  }

  revalidatePath("/dashboard/gifts")
  return { success: "Presente confirmado. Obrigado!" }
}

export async function deleteGiftContributionAction(
  weddingId: string,
  contributionId: string
): Promise<ActionResult> {
  const { error, supabase, wedding } = await requireOwnedWedding(weddingId)
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  const { data: current } = await supabase
    .from("gift_contributions")
    .select("id, gift_id")
    .eq("id", contributionId)
    .maybeSingle()

  if (!current) {
    return { error: "Confirmação não encontrada." }
  }

  const { data: gift } = await supabase
    .from("gifts")
    .select("id")
    .eq("id", current.gift_id)
    .eq("wedding_id", wedding.id)
    .maybeSingle()

  if (!gift) {
    return { error: "Confirmação não encontrada." }
  }

  try {
    await deleteGiftContribution(supabase, contributionId)
  } catch {
    return { error: "Não foi possível remover a confirmação." }
  }

  revalidatePath("/dashboard/gifts")
  return { success: "Confirmação removida." }
}
