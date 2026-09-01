import type { SupabaseClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"

export const GALLERY_BUCKET = "wedding-photos"
export const COVER_BUCKET = "wedding-covers"
export const GALLERY_MAX_BYTES = 8 * 1024 * 1024
export const COVER_MAX_BYTES = 5 * 1024 * 1024
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const

const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
}

type Client = SupabaseClient<Database>

export function validateImageFile(
  file: File,
  maxBytes: number
): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
    return "Use uma imagem JPEG, PNG, WebP ou AVIF."
  }

  if (file.size > maxBytes) {
    const mb = Math.floor(maxBytes / (1024 * 1024))
    return `A imagem deve ter no máximo ${mb} MB.`
  }

  return null
}

export function buildMediaPath(
  weddingId: string,
  file: File,
  folder?: string
): string {
  const ext = EXTENSION_BY_TYPE[file.type] ?? "jpg"
  const fileName = `${crypto.randomUUID()}.${ext}`
  return folder
    ? `${weddingId}/${folder}/${fileName}`
    : `${weddingId}/${fileName}`
}

export function storagePathFromPublicUrl(
  url: string,
  bucket: string
): string | null {
  const marker = `/object/public/${bucket}/`
  const index = url.indexOf(marker)
  if (index === -1) {
    return null
  }
  return decodeURIComponent(url.slice(index + marker.length))
}

export async function uploadWeddingMedia(
  client: Client,
  bucket: string,
  weddingId: string,
  file: File,
  folder?: string
) {
  const path = buildMediaPath(weddingId, file, folder)
  const { error } = await client.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    upsert: false,
  })

  if (error) {
    throw error
  }

  const { data } = client.storage.from(bucket).getPublicUrl(path)
  return { path, url: data.publicUrl }
}

export async function deleteWeddingMedia(
  client: Client,
  bucket: string,
  path: string
) {
  const { error } = await client.storage.from(bucket).remove([path])
  if (error) {
    throw error
  }
}
