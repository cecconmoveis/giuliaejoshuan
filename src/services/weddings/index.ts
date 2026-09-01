import type { SupabaseClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"
import type {
  ChecklistItem,
  DashboardOverview,
  Theme,
  Wedding,
  WeddingSettings,
  WeddingWithRelations,
} from "@/types"

type Client = SupabaseClient<Database>

export async function getOwnedWeddings(supabase: Client, userId: string) {
  const { data, error } = await supabase
    .from("weddings")
    .select("*")
    .eq("owner_id", userId)
    .order("created_at", { ascending: false })

  if (error) {
    throw error
  }

  return data
}

export async function getPrimaryWedding(supabase: Client, userId: string) {
  const weddings = await getOwnedWeddings(supabase, userId)
  return weddings[0] ?? null
}

export async function getWeddingBySlug(supabase: Client, slug: string) {
  const { data, error } = await supabase
    .from("weddings")
    .select("*")
    .eq("slug", slug)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

export async function isSlugTaken(
  supabase: Client,
  slug: string,
  excludeId?: string
) {
  let query = supabase.from("weddings").select("id").eq("slug", slug)

  if (excludeId) {
    query = query.neq("id", excludeId)
  }

  const { data, error } = await query.maybeSingle()

  if (error) {
    throw error
  }

  return Boolean(data)
}

export async function createWedding(
  supabase: Client,
  input: Database["public"]["Tables"]["weddings"]["Insert"]
) {
  const { data, error } = await supabase
    .from("weddings")
    .insert(input)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function updateWedding(
  supabase: Client,
  weddingId: string,
  input: Database["public"]["Tables"]["weddings"]["Update"]
) {
  const { data, error } = await supabase
    .from("weddings")
    .update(input)
    .eq("id", weddingId)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function getWeddingSettings(supabase: Client, weddingId: string) {
  const { data, error } = await supabase
    .from("wedding_settings")
    .select("*")
    .eq("wedding_id", weddingId)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

export async function getWeddingSection(
  supabase: Client,
  weddingId: string,
  sectionType: Database["public"]["Tables"]["wedding_sections"]["Row"]["section_type"]
) {
  const { data, error } = await supabase
    .from("wedding_sections")
    .select("*")
    .eq("wedding_id", weddingId)
    .eq("section_type", sectionType)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

export async function upsertWeddingSection(
  supabase: Client,
  weddingId: string,
  sectionType: Database["public"]["Tables"]["wedding_sections"]["Row"]["section_type"],
  input: {
    title: string
    content: string
  }
) {
  const existing = await getWeddingSection(supabase, weddingId, sectionType)

  if (existing) {
    const { data, error } = await supabase
      .from("wedding_sections")
      .update({
        title: input.title,
        content: input.content || null,
      })
      .eq("id", existing.id)
      .select("*")
      .single()

    if (error) {
      throw error
    }

    return data
  }

  const { data, error } = await supabase
    .from("wedding_sections")
    .insert({
      wedding_id: weddingId,
      section_type: sectionType,
      title: input.title,
      content: input.content || null,
      is_visible: true,
      sort_order: 1,
    })
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function updateWeddingSettings(
  supabase: Client,
  weddingId: string,
  input: Database["public"]["Tables"]["wedding_settings"]["Update"]
) {
  const { data, error } = await supabase
    .from("wedding_settings")
    .update(input)
    .eq("wedding_id", weddingId)
    .select("*")
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function getPublicWeddingBySlug(
  supabase: Client,
  slug: string
): Promise<WeddingWithRelations | null> {
  const { data: wedding, error } = await supabase
    .from("weddings")
    .select("*")
    .eq("slug", slug)
    .maybeSingle()

  if (error) {
    throw error
  }

  if (!wedding) {
    return null
  }

  const [settings, sections, photos, giftsResult] = await Promise.all([
    supabase
      .from("wedding_settings")
      .select("*")
      .eq("wedding_id", wedding.id)
      .maybeSingle(),
    supabase
      .from("wedding_sections")
      .select("*")
      .eq("wedding_id", wedding.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("photos")
      .select("*")
      .eq("wedding_id", wedding.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("gifts")
      .select("*")
      .eq("wedding_id", wedding.id)
      .eq("is_active", true)
      .order("created_at", { ascending: true }),
  ])

  let theme: Theme | null = null
  if (settings.data?.theme_id) {
    const themeResult = await supabase
      .from("themes")
      .select("*")
      .eq("id", settings.data.theme_id)
      .maybeSingle()
    theme = themeResult.data
  }

  const gifts = giftsResult.data ?? []

  return {
    ...wedding,
    settings: settings.data,
    theme,
    sections: sections.data ?? [],
    photos: photos.data ?? [],
    gifts,
  }
}

export async function getDashboardOverview(
  supabase: Client,
  wedding: Wedding | null
): Promise<DashboardOverview> {
  if (!wedding) {
    return {
      wedding: null,
      settings: null,
      theme: null,
      giftsCount: 0,
    }
  }

  const [settings, gifts] = await Promise.all([
    getWeddingSettings(supabase, wedding.id),
    supabase.from("gifts").select("id").eq("wedding_id", wedding.id),
  ])

  const giftsCount = gifts.data?.length ?? 0

  let theme: Theme | null = null
  if (settings?.theme_id) {
    const themeResult = await supabase
      .from("themes")
      .select("*")
      .eq("id", settings.theme_id)
      .maybeSingle()
    theme = themeResult.data
  }

  return {
    wedding,
    settings,
    theme,
    giftsCount,
  }
}

export function buildChecklist(
  wedding: Wedding | null,
  settings: WeddingSettings | null
): ChecklistItem[] {
  return [
    {
      id: "cover",
      label: "Adicionar foto de capa",
      done: Boolean(wedding?.cover_image),
      href: "/dashboard/photos",
    },
    {
      id: "info",
      label: "Adicionar informações do casamento",
      done: Boolean(
        wedding?.partner_one_name &&
          wedding?.partner_two_name &&
          wedding?.wedding_date
      ),
      href: "/dashboard/site",
    },
    {
      id: "theme",
      label: "Escolher um tema",
      done: Boolean(settings?.theme_id),
      href: "/dashboard/theme",
    },
    {
      id: "publish",
      label: "Publicar site",
      done: wedding?.status === "published",
      href: "/dashboard/settings",
    },
  ]
}
