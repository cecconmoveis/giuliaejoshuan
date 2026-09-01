import { getDashboardContext } from "@/lib/auth/dashboard"
import { listGifts } from "@/services/gifts"
import { GiftsManager } from "@/components/dashboard/gifts/gifts-manager"
import { EmptyState } from "@/components/shared/empty-state"

export default async function GiftsPage() {
  const { supabase, wedding } = await getDashboardContext()

  if (!wedding) {
    return (
      <EmptyState
        title="Crie o casamento primeiro"
        description="A lista de presentes fica disponível depois de criar o site do casal."
      />
    )
  }

  const gifts = await listGifts(supabase, wedding.id)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl">Lista de presentes</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cadastre itens com foto, preço e um link de pagamento. No site, o convidado
          abre esse link para presentear.
        </p>
      </div>
      <GiftsManager weddingId={wedding.id} gifts={gifts} />
    </div>
  )
}
