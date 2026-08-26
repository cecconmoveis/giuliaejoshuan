export const APP_NAME = "Nuptia"
export const APP_TAGLINE = "O site do seu casamento, em poucos minutos."

export const DEFAULT_APP_URL = "http://localhost:3000"

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? DEFAULT_APP_URL
}

export function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      "Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no .env.local"
    )
  }

  return { url, anonKey }
}
