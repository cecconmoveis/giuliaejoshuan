import { getDashboardContext } from "@/lib/auth/dashboard"
import { getWeddingSettings } from "@/services/weddings"
import { CustomizeForm } from "@/components/dashboard/customize-form"
import { EmptyState } from "@/components/shared/empty-state"

export default async function CustomizePage() {
  const { supabase, wedding } = await getDashboardContext()

  if (!wedding) {
    return (
      <EmptyState
        title="Crie o casamento primeiro"
        description="A personalização fica disponível depois de criar o site."
      />
    )
  }

  const settings = await getWeddingSettings(supabase, wedding.id)

  if (!settings) {
    return (
      <EmptyState
        title="Configurações indisponíveis"
        description="As configurações deste casamento ainda não foram geradas."
      />
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Personalização</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cores, fontes e visibilidade das seções. O editor visual completo chega depois.
        </p>
      </div>
      <CustomizeForm weddingId={wedding.id} settings={settings} />
    </div>
  )
}
