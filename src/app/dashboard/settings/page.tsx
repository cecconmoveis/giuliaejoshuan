import { getDashboardContext } from "@/lib/auth/dashboard"
import { PublishControls } from "@/components/dashboard/publish-controls"
import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function SettingsPage() {
  const { wedding } = await getDashboardContext()

  if (!wedding) {
    return (
      <EmptyState
        title="Crie o casamento primeiro"
        description="As configurações de publicação ficam disponíveis após criar o site."
      />
    )
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Configurações</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Publique o site e compartilhe o endereço com os convidados.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Endereço público</CardTitle>
          <CardDescription>
            {appUrl}/w/{wedding.slug}
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-6">
          <p className="mb-4 text-sm text-muted-foreground">
            Status atual: {wedding.status === "published" ? "Publicado" : "Rascunho"}.
            Convidados só veem o site quando ele estiver publicado.
          </p>
          <PublishControls wedding={wedding} />
        </CardContent>
      </Card>
    </div>
  )
}
