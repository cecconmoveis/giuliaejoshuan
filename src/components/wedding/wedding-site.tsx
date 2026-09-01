import type { WeddingWithRelations } from "@/types"
import { WeddingShell } from "@/components/wedding/wedding-shell"
import { HeroSection } from "@/components/wedding/sections/hero"
import { WelcomeSection } from "@/components/wedding/sections/welcome"
import { CountdownSection } from "@/components/wedding/sections/countdown"
import { StorySection } from "@/components/wedding/sections/story"
import { CeremonySection } from "@/components/wedding/sections/ceremony"
import { LocationSection } from "@/components/wedding/sections/location"
import { GallerySection } from "@/components/wedding/sections/gallery"
import { GiftsSection } from "@/components/wedding/sections/gifts"
import { WeddingFooter } from "@/components/wedding/sections/footer"

export async function WeddingSite({ wedding }: { wedding: WeddingWithRelations }) {
  const settings = wedding.settings

  return (
    <WeddingShell wedding={wedding}>
      <HeroSection wedding={wedding} />
      <WelcomeSection wedding={wedding} />
      {settings?.show_countdown !== false ? <CountdownSection wedding={wedding} /> : null}
      {settings?.show_story !== false ? <StorySection wedding={wedding} /> : null}
      <CeremonySection wedding={wedding} />
      {settings?.show_map !== false ? <LocationSection wedding={wedding} /> : null}
      {settings?.show_gallery !== false ? <GallerySection wedding={wedding} /> : null}
      {settings?.show_gifts !== false ? <GiftsSection wedding={wedding} /> : null}
      <WeddingFooter wedding={wedding} />
    </WeddingShell>
  )
}
