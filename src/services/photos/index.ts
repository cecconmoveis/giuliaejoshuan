import type { SupabaseClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"

type Client = SupabaseClient<Database>

export async function listPhotos(supabase: Client, weddingId: string) {
  const { data, error } = await supabase
    .from("photos")
    .select("*")
    .eq("wedding_id", weddingId)
    .order("sort_order", { ascending: true })

  if (error) {
    throw error
  }

  return data
}

export async function getNextPhotoSortOrder(
  supabase: Client,
  weddingId: string
) {
  const { data, error } = await supabase
    .from("photos")
    .select("sort_order")
    .eq("wedding_id", weddingId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) {
    throw error
  }

  return (data?.sort_order ?? -1) + 1
}

export async function createPhoto(
  supabase: Client,
  input: Database["public"]["Tables"]["photos"]["Insert"]
) {
  const { data, error } = await supabase
    .from("photos")
    .insert(input)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function updatePhoto(
  supabase: Client,
  photoId: string,
  input: Database["public"]["Tables"]["photos"]["Update"]
) {
  const { data, error } = await supabase
    .from("photos")
    .update(input)
    .eq("id", photoId)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function deletePhoto(supabase: Client, photoId: string) {
  const { data, error } = await supabase
    .from("photos")
    .delete()
    .eq("id", photoId)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function setCoverImage(
  supabase: Client,
  weddingId: string,
  coverImage: string | null
) {
  const { data, error } = await supabase
    .from("weddings")
    .update({ cover_image: coverImage })
    .eq("id", weddingId)
    .select("id, slug, cover_image")
    .single()

  if (error) {
    throw error
  }

  return data
}
