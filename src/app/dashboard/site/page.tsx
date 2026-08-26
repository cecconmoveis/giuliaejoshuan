import { getDashboardContext } from "@/lib/auth/dashboard"
import { WeddingForm } from "@/components/dashboard/wedding-form"

export default async function SitePage() {
  const { wedding } = await getDashboardContext()

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Meu site</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {wedding
            ? "Atualize as informações que aparecem no site público."
            : "Crie o casamento para gerar um endereço público exclusivo."}
        </p>
      </div>
      <WeddingForm wedding={wedding} />
    </div>
  )
}
