import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getPrimaryWedding } from "@/services/weddings"
import { getProfileByUserId } from "@/services/profiles"

export async function getDashboardContext() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const [profile, wedding] = await Promise.all([
    getProfileByUserId(supabase, user.id),
    getPrimaryWedding(supabase, user.id),
  ])

  return { supabase, user, profile, wedding }
}
