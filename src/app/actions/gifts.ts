"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import type { ActionResult } from "@/app/actions/weddings"
import { createGift, deleteGift, updateGift } from "@/services/gifts"
import { giftSchema, updateGiftSchema } from "@/lib/validations/gifts"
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
