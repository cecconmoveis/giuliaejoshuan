import { getDashboardContext } from "@/lib/auth/dashboard"
import { listRsvp } from "@/services/rsvp"
import { ModulePlaceholder } from "@/components/dashboard/module-placeholder"

export default async function RsvpPage() {
  const { supabase, wedding } = await getDashboardContext()
  const responses = wedding ? await listRsvp(supabase, wedding.id) : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Confirmações</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {responses.length} respostas registradas.
        </p>
      </div>
      <ModulePlaceholder
        title="Painel de RSVP"
        description="Aqui o casal acompanhará confirmações, recusas e mensagens. A tabela rsvp já está no banco com RLS."
      />
    </div>
  )
}
