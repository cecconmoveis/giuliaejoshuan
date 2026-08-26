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
