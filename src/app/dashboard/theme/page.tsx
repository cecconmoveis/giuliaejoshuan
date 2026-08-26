import { getDashboardContext } from "@/lib/auth/dashboard"
import { getWeddingSettings } from "@/services/weddings"
import { listThemes } from "@/services/themes"
import { ThemePicker } from "@/components/themes/theme-picker"
import { EmptyState } from "@/components/shared/empty-state"

export default async function ThemePage() {
  const { supabase, wedding } = await getDashboardContext()
  const themes = await listThemes(supabase)

  if (!wedding) {
    return (
      <EmptyState
        title="Crie o casamento primeiro"
        description="Escolha o tema depois de criar o site do casal."
      />
    )
  }

  const settings = await getWeddingSettings(supabase, wedding.id)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Temas</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Grace, Black Tie e Garden. A seleção já altera o site público.
        </p>
      </div>
      <ThemePicker
        weddingId={wedding.id}
        themes={themes}
        selectedThemeId={settings?.theme_id ?? null}
      />
    </div>
  )
}
