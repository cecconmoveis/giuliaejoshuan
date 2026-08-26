import { getDashboardContext } from "@/lib/auth/dashboard"
import { listGuests } from "@/services/guests"
import { ModulePlaceholder } from "@/components/dashboard/module-placeholder"

export default async function GuestsPage() {
  const { supabase, wedding } = await getDashboardContext()
  const guests = wedding ? await listGuests(supabase, wedding.id) : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Convidados</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {guests.length} convidados cadastrados. Importação e grupos entram na próxima fase.
        </p>
      </div>
      <ModulePlaceholder
        title="Gestão de convidados"
        description="A tabela, grupos e importação serão adicionados na fase de convidados. A estrutura no banco já existe."
      />
    </div>
  )
}
