import { getDashboardContext } from "@/lib/auth/dashboard"
import { listGifts } from "@/services/gifts"
import { ModulePlaceholder } from "@/components/dashboard/module-placeholder"

export default async function GiftsPage() {
  const { supabase, wedding } = await getDashboardContext()
  const gifts = wedding ? await listGifts(supabase, wedding.id) : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Lista de presentes</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {gifts.length} itens. Checkout e PIX não fazem parte desta etapa.
        </p>
      </div>
      <ModulePlaceholder
        title="Presentes e contribuições"
        description="As tabelas gifts e gift_contributions já estão prontas para receber a fase de monetização."
      />
    </div>
  )
}
