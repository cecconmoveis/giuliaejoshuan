"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import type { ActionResult } from "@/app/actions/weddings"
import {
  createPhoto,
  deletePhoto,
  getNextPhotoSortOrder,
  setCoverImage,
  updatePhoto,
} from "@/services/photos"
import {
  COVER_BUCKET,
  GALLERY_BUCKET,
  deleteWeddingMedia,
  storagePathFromPublicUrl,
} from "@/lib/storage/wedding-media"
import {
  createPhotoRecordSchema,
  updatePhotoCaptionSchema,
} from "@/lib/validations/photos"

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
    .select("id, slug, cover_image, owner_id")
    .eq("id", weddingId)
    .eq("owner_id", user.id)
    .maybeSingle()

  if (!wedding) {
    return { error: "Casamento não encontrado." as const, supabase, wedding: null }
  }

  return { error: null, supabase, wedding }
}

function revalidateWeddingMedia(slug: string) {
  revalidatePath("/dashboard")
  revalidatePath("/dashboard/photos")
  revalidatePath(`/w/${slug}`)
}

export async function createGalleryPhotoAction(input: {
  weddingId: string
  storagePath: string
  url: string
  caption?: string
}): Promise<ActionResult> {
  const parsed = createPhotoRecordSchema.safeParse(input)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const { error, supabase, wedding } = await requireOwnedWedding(
    parsed.data.weddingId
  )
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  if (!parsed.data.storagePath.startsWith(`${wedding.id}/`)) {
    return { error: "Caminho de arquivo inválido." }
  }

  try {
    const sortOrder = await getNextPhotoSortOrder(supabase, wedding.id)
    await createPhoto(supabase, {
      wedding_id: wedding.id,
      storage_path: parsed.data.storagePath,
      url: parsed.data.url,
      caption: parsed.data.caption || null,
      sort_order: parsed.data.sortOrder ?? sortOrder,
    })
  } catch {
    return { error: "Não foi possível salvar a foto." }
  }

  revalidateWeddingMedia(wedding.slug)
  return { success: "Foto adicionada à galeria." }
}

export async function updatePhotoCaptionAction(
  photoId: string,
  caption: string
): Promise<ActionResult> {
  const parsed = updatePhotoCaptionSchema.safeParse({
    photoId,
    caption: caption.trim() === "" ? null : caption.trim(),
  })
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Legenda inválida" }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  try {
    const photo = await updatePhoto(supabase, parsed.data.photoId, {
      caption: parsed.data.caption,
    })

    const { data: wedding } = await supabase
      .from("weddings")
      .select("slug")
      .eq("id", photo.wedding_id)
      .maybeSingle()

    if (wedding) {
      revalidateWeddingMedia(wedding.slug)
    }
  } catch {
    return { error: "Não foi possível atualizar a legenda." }
  }

  return { success: "Legenda atualizada." }
}

export async function deletePhotoAction(photoId: string): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  try {
    const photo = await deletePhoto(supabase, photoId)

    try {
      await deleteWeddingMedia(supabase, GALLERY_BUCKET, photo.storage_path)
    } catch {
      // A linha já foi removida; o arquivo órfão pode ser limpo depois.
    }

    const { data: wedding } = await supabase
      .from("weddings")
      .select("slug")
      .eq("id", photo.wedding_id)
      .maybeSingle()

    if (wedding) {
      revalidateWeddingMedia(wedding.slug)
    }
  } catch {
    return { error: "Não foi possível excluir a foto." }
  }

  return { success: "Foto removida." }
}

export async function setCoverImageAction(
  weddingId: string,
  coverUrl: string
): Promise<ActionResult> {
  const { error, supabase, wedding } = await requireOwnedWedding(weddingId)
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  const previousPath = wedding.cover_image
    ? storagePathFromPublicUrl(wedding.cover_image, COVER_BUCKET)
    : null

  try {
    await setCoverImage(supabase, wedding.id, coverUrl)
  } catch {
    return { error: "Não foi possível atualizar a capa." }
  }

  if (previousPath) {
    try {
      await deleteWeddingMedia(supabase, COVER_BUCKET, previousPath)
    } catch {
      // Mantém a nova capa mesmo se a anterior não puder ser apagada.
    }
  }

  revalidateWeddingMedia(wedding.slug)
  return { success: "Foto de capa atualizada." }
}

export async function removeCoverAction(weddingId: string): Promise<ActionResult> {
  const { error, supabase, wedding } = await requireOwnedWedding(weddingId)
  if (error || !wedding) {
    return { error: error ?? "Casamento não encontrado." }
  }

  const previousPath = wedding.cover_image
    ? storagePathFromPublicUrl(wedding.cover_image, COVER_BUCKET)
    : null

  try {
    await setCoverImage(supabase, wedding.id, null)
  } catch {
    return { error: "Não foi possível remover a capa." }
  }

  if (previousPath) {
    try {
      await deleteWeddingMedia(supabase, COVER_BUCKET, previousPath)
    } catch {
      // Capa já foi desvinculada.
    }
  }

  revalidateWeddingMedia(wedding.slug)
  return { success: "Foto de capa removida." }
}
