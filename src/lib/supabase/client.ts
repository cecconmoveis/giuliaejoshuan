import { createBrowserClient } from "@supabase/ssr"
import type { Database } from "@/types/database"
import { getSupabaseEnv } from "@/constants/site"

export function createClient() {
  const { url, anonKey } = getSupabaseEnv()
  return createBrowserClient<Database>(url, anonKey)
}
