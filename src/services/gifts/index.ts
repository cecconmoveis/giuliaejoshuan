import type { SupabaseClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"
import type { GiftConfirmation } from "@/types"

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

function contributionGiftName(
  gifts:
    | { name: string }
    | { name: string }[]
    | null
    | undefined
): string {
  if (Array.isArray(gifts)) {
    return gifts[0]?.name ?? "Presente"
  }
  return gifts?.name ?? "Presente"
}

export async function listGiftContributions(
  supabase: Client,
  weddingId: string
): Promise<GiftConfirmation[]> {
  const { data: gifts, error: giftsError } = await supabase
    .from("gifts")
    .select("id, name")
    .eq("wedding_id", weddingId)

  if (giftsError) {
    throw giftsError
  }

  const giftIds = (gifts ?? []).map((gift) => gift.id)
  if (giftIds.length === 0) {
    return []
  }

  const { data, error } = await supabase
    .from("gift_contributions")
    .select("id, guest_name, created_at, gift_id")
    .in("gift_id", giftIds)
    .order("created_at", { ascending: false })

  if (error) {
    throw error
  }

  const names = new Map((gifts ?? []).map((gift) => [gift.id, gift.name]))

  return (data ?? []).map((row) => ({
    id: row.id,
    guest_name: row.guest_name,
    gift_id: row.gift_id,
    gift_name: names.get(row.gift_id) ?? "Presente",
    created_at: row.created_at,
  }))
}

export async function createGiftContribution(
  supabase: Client,
  input: Database["public"]["Tables"]["gift_contributions"]["Insert"]
) {
  const { data, error } = await supabase
    .from("gift_contributions")
    .insert(input)
    .select("id")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function deleteGiftContribution(
  supabase: Client,
  contributionId: string
) {
  const { error } = await supabase
    .from("gift_contributions")
    .delete()
    .eq("id", contributionId)

  if (error) {
    throw error
  }
}
