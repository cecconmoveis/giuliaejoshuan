"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import {
  createWeddingSchema,
  siteCopySchema,
  storySectionSchema,
  updateWeddingSchema,
  weddingSettingsSchema,
} from "@/lib/validations/wedding"
import {
  createWedding as createWeddingRecord,
  getWeddingBySlug,
  isSlugTaken,
  updateWedding as updateWeddingRecord,
  updateWeddingSettings as updateSettingsRecord,
  upsertWeddingSection,
} from "@/services/weddings"
import { canonicalizeGoogleMapsUrl } from "@/lib/maps/google-embed-server"

export type ActionResult = { error: string } | { success: string }

export async function createWeddingAction(
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  const parsed = createWeddingSchema.safeParse({
    partner_one_name: formData.get("partner_one_name"),
    partner_two_name: formData.get("partner_two_name"),
    slug: formData.get("slug"),
    wedding_date: emptyToUndefined(formData.get("wedding_date")),
    ceremony_location: emptyToUndefined(formData.get("ceremony_location")),
    party_location: emptyToUndefined(formData.get("party_location")),
    maps_url: emptyToUndefined(formData.get("maps_url")),
    description: emptyToUndefined(formData.get("description")),
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const taken = await isSlugTaken(supabase, parsed.data.slug)
  if (taken) {
    return { error: "Este endereço já está em uso. Escolha outro slug." }
  }

  const mapsUrl = parsed.data.maps_url
    ? ((await canonicalizeGoogleMapsUrl(parsed.data.maps_url)) ?? parsed.data.maps_url)
    : null

  await createWeddingRecord(supabase, {
    owner_id: user.id,
    partner_one_name: parsed.data.partner_one_name,
    partner_two_name: parsed.data.partner_two_name,
    slug: parsed.data.slug,
    wedding_date: parsed.data.wedding_date || null,
    ceremony_location: parsed.data.ceremony_location || null,
    party_location: parsed.data.party_location || null,
    maps_url: mapsUrl,
    description: parsed.data.description || null,
    status: "draft",
  })

  revalidatePath("/dashboard")
  revalidatePath("/dashboard/site")
  revalidatePath(`/w/${parsed.data.slug}`)
  return { success: "Casamento criado com sucesso." }
}

export async function updateWeddingAction(
  weddingId: string,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  const parsed = updateWeddingSchema.safeParse({
    partner_one_name: emptyToUndefined(formData.get("partner_one_name")),
    partner_two_name: emptyToUndefined(formData.get("partner_two_name")),
    slug: emptyToUndefined(formData.get("slug")),
    wedding_date: emptyToUndefined(formData.get("wedding_date")),
    ceremony_time: emptyToUndefined(formData.get("ceremony_time")),
    ceremony_location: emptyToUndefined(formData.get("ceremony_location")),
    party_location: emptyToUndefined(formData.get("party_location")),
    maps_url: emptyToUndefined(formData.get("maps_url")),
    description: emptyToUndefined(formData.get("description")),
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  if (parsed.data.slug) {
    const taken = await isSlugTaken(supabase, parsed.data.slug, weddingId)
    if (taken) {
      return { error: "Este endereço já está em uso. Escolha outro slug." }
    }
  }

  try {
    const mapsUrl = parsed.data.maps_url
      ? ((await canonicalizeGoogleMapsUrl(parsed.data.maps_url)) ??
        parsed.data.maps_url)
      : null

    const wedding = await updateWeddingRecord(supabase, weddingId, {
      ...parsed.data,
      wedding_date: parsed.data.wedding_date || null,
      ceremony_time: parsed.data.ceremony_time || null,
      ceremony_location: parsed.data.ceremony_location || null,
      party_location: parsed.data.party_location || null,
      maps_url: mapsUrl,
      description: parsed.data.description || null,
    })

    revalidatePath("/dashboard")
    revalidatePath("/dashboard/site")
    revalidatePath(`/w/${wedding.slug}`)
    return { success: "Informações atualizadas." }
  } catch {
    return { error: "Não foi possível salvar as alterações." }
  }
}

export async function updateStorySectionAction(
  weddingId: string,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  const parsed = storySectionSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content") ?? "",
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const { data: wedding } = await supabase
    .from("weddings")
    .select("id, slug")
    .eq("id", weddingId)
    .eq("owner_id", user.id)
    .maybeSingle()

  if (!wedding) {
    return { error: "Casamento não encontrado." }
  }

  try {
    await upsertWeddingSection(supabase, wedding.id, "story", parsed.data)
  } catch {
    return { error: "Não foi possível salvar a história." }
  }

  revalidatePath("/dashboard/site")
  revalidatePath(`/w/${wedding.slug}`)
  return { success: "História atualizada." }
}

export async function updateSiteCopyAction(
  weddingId: string,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  const parsed = siteCopySchema.safeParse({
    hero_kicker: String(formData.get("hero_kicker") ?? ""),
    welcome_kicker: String(formData.get("welcome_kicker") ?? ""),
    welcome_title: String(formData.get("welcome_title") ?? ""),
    ceremony_kicker: String(formData.get("ceremony_kicker") ?? ""),
    ceremony_title: String(formData.get("ceremony_title") ?? ""),
    party_kicker: String(formData.get("party_kicker") ?? ""),
    party_title: String(formData.get("party_title") ?? ""),
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  const { data: wedding } = await supabase
    .from("weddings")
    .select("id, slug")
    .eq("id", weddingId)
    .eq("owner_id", user.id)
    .maybeSingle()

  if (!wedding) {
    return { error: "Casamento não encontrado." }
  }

  try {
    await updateSettingsRecord(supabase, wedding.id, parsed.data)
  } catch {
    return { error: "Não foi possível salvar os textos." }
  }

  revalidatePath("/dashboard/site")
  revalidatePath(`/w/${wedding.slug}`)
  return { success: "Textos do site atualizados." }
}

export async function publishWeddingAction(
  weddingId: string,
  status: "draft" | "published"
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  const wedding = await updateWeddingRecord(supabase, weddingId, { status })
  revalidatePath("/dashboard")
  revalidatePath("/dashboard/settings")
  revalidatePath(`/w/${wedding.slug}`)
  return {
    success:
      status === "published" ? "Site publicado." : "Site voltou para rascunho.",
  }
}

export async function selectThemeAction(
  weddingId: string,
  themeId: string
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  await updateSettingsRecord(supabase, weddingId, { theme_id: themeId })
  const { data: wedding } = await supabase
    .from("weddings")
    .select("slug")
    .eq("id", weddingId)
    .single()

  revalidatePath("/dashboard/theme")
  if (wedding?.slug) {
    revalidatePath(`/w/${wedding.slug}`)
  }
  return { success: "Tema aplicado." }
}

export async function updateSettingsAction(
  weddingId: string,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Você precisa estar autenticado." }
  }

  const parsed = weddingSettingsSchema.safeParse({
    primary_color: emptyToNull(formData.get("primary_color")),
    secondary_color: emptyToNull(formData.get("secondary_color")),
    font_family: emptyToNull(formData.get("font_family")),
    show_countdown: formData.get("show_countdown") === "on",
    show_gallery: formData.get("show_gallery") === "on",
    show_story: formData.get("show_story") === "on",
    show_gifts: formData.get("show_gifts") === "on",
    show_map: formData.get("show_map") === "on",
    show_music: formData.get("show_music") === "on",
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos" }
  }

  await updateSettingsRecord(supabase, weddingId, parsed.data)
  revalidatePath("/dashboard/customize")
  return { success: "Personalização salva." }
}

export async function getWeddingSlugAvailability(slug: string) {
  const supabase = await createClient()
  const existing = await getWeddingBySlug(supabase, slug)
  return { available: !existing }
}

function emptyToUndefined(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined
  }
  return value
}

function emptyToNull(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return null
  }
  return value
}
