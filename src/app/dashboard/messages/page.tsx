import { getDashboardContext } from "@/lib/auth/dashboard"
import { listMessages } from "@/services/messages"
import { ModulePlaceholder } from "@/components/dashboard/module-placeholder"

export default async function MessagesPage() {
  const { supabase, wedding } = await getDashboardContext()
  const messages = wedding ? await listMessages(supabase, wedding.id) : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Mural de recados</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {messages.length} mensagens. A moderação entra na próxima fase de conteúdo.
        </p>
      </div>
      <ModulePlaceholder
        title="Moderação de mensagens"
        description="O casal poderá aprovar recados antes de aparecerem no site público. A coluna is_approved já existe."
      />
    </div>
  )
}
