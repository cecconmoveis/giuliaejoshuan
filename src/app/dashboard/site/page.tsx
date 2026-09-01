import { getDashboardContext } from "@/lib/auth/dashboard"
import { getWeddingSection } from "@/services/weddings"
import { WeddingForm } from "@/components/dashboard/wedding-form"
import { StoryForm } from "@/components/dashboard/story-form"

export default async function SitePage() {
  const { supabase, wedding } = await getDashboardContext()
  const story = wedding
    ? await getWeddingSection(supabase, wedding.id, "story")
    : null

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
      <WeddingForm
        key={`${wedding?.id ?? "new"}-${wedding?.updated_at ?? "draft"}`}
        wedding={wedding}
      />
      {wedding ? (
        <StoryForm key={`story-${wedding.id}`} weddingId={wedding.id} story={story} />
      ) : null}
    </div>
  )
}
