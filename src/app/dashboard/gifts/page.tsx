import { getDashboardContext } from "@/lib/auth/dashboard"
import { getWeddingSettings } from "@/services/weddings"
import { listGiftContributions, listGifts } from "@/services/gifts"
import { GiftsManager } from "@/components/dashboard/gifts/gifts-manager"
import { GiftConfirmationsList } from "@/components/dashboard/gifts/gift-confirmations-list"
import { PixKeyForm } from "@/components/dashboard/gifts/pix-key-form"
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

  const [gifts, settings, confirmations] = await Promise.all([
    listGifts(supabase, wedding.id),
    getWeddingSettings(supabase, wedding.id),
    listGiftContributions(supabase, wedding.id),
  ])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl">Lista de presentes</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cadastre a chave PIX do casal, os itens e, se quiser, um link para pagamento no cartão.
        </p>
      </div>
      <PixKeyForm weddingId={wedding.id} value={settings?.pix_key ?? null} />
      <GiftConfirmationsList weddingId={wedding.id} confirmations={confirmations} />
      <GiftsManager weddingId={wedding.id} gifts={gifts} />
    </div>
  )
}
