import type { SupabaseClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"

type Client = SupabaseClient<Database>

export async function listMessages(supabase: Client, weddingId: string) {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("wedding_id", weddingId)
    .order("created_at", { ascending: false })

  if (error) {
    throw error
  }

  return data
}
