import type { SupabaseClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"

type Client = SupabaseClient<Database>

export async function listGifts(supabase: Client, weddingId: string) {
  const { data, error } = await supabase
    .from("gifts")
    .select("*")
    .eq("wedding_id", weddingId)
    .order("created_at", { ascending: false })

  if (error) {
    throw error
  }

  return data
}

export async function createGift(
  supabase: Client,
  input: Database["public"]["Tables"]["gifts"]["Insert"]
) {
  const { data, error } = await supabase
    .from("gifts")
    .insert(input)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function updateGift(
  supabase: Client,
  giftId: string,
  input: Database["public"]["Tables"]["gifts"]["Update"]
) {
  const { data, error } = await supabase
    .from("gifts")
    .update(input)
    .eq("id", giftId)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function deleteGift(supabase: Client, giftId: string) {
  const { data, error } = await supabase
    .from("gifts")
    .delete()
    .eq("id", giftId)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}
