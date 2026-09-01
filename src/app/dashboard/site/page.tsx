import { getDashboardContext } from "@/lib/auth/dashboard"
import { getWeddingSection, getWeddingSettings } from "@/services/weddings"
import { WeddingForm } from "@/components/dashboard/wedding-form"
import { SiteCopyForm } from "@/components/dashboard/site-copy-form"
import { StoryForm } from "@/components/dashboard/story-form"

export default async function SitePage() {
  const { supabase, wedding } = await getDashboardContext()
  const [story, settings] = wedding
    ? await Promise.all([
        getWeddingSection(supabase, wedding.id, "story"),
        getWeddingSettings(supabase, wedding.id),
      ])
    : [null, null]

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
        <>
          <SiteCopyForm
            key={`copy-${wedding.id}-${settings?.updated_at ?? "new"}`}
            weddingId={wedding.id}
            settings={settings}
          />
          <StoryForm key={`story-${wedding.id}`} weddingId={wedding.id} story={story} />
        </>
      ) : null}
    </div>
  )
}
