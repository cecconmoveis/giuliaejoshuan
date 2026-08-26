import type { WeddingWithRelations } from "@/types"
import { HeroSection } from "@/components/wedding/sections/hero"
import { WelcomeSection } from "@/components/wedding/sections/welcome"
import { CountdownSection } from "@/components/wedding/sections/countdown"
import { StorySection } from "@/components/wedding/sections/story"
import { CeremonySection } from "@/components/wedding/sections/ceremony"
import { LocationSection } from "@/components/wedding/sections/location"
import { GallerySection } from "@/components/wedding/sections/gallery"
import { RsvpSection } from "@/components/wedding/sections/rsvp"
import { GiftsSection } from "@/components/wedding/sections/gifts"
import { MessagesSection } from "@/components/wedding/sections/messages"
import { WeddingFooter } from "@/components/wedding/sections/footer"
import { cn } from "@/lib/utils"

const themeClass: Record<string, string> = {
  grace: "theme-grace",
  "black-tie": "theme-black-tie",
  garden: "theme-garden",
}

export function WeddingSite({ wedding }: { wedding: WeddingWithRelations }) {
  const slug = wedding.theme?.slug ?? "grace"
  const settings = wedding.settings

  return (
    <main className={cn("min-h-screen bg-background text-foreground", themeClass[slug])}>
      <HeroSection wedding={wedding} />
      <WelcomeSection wedding={wedding} />
      {settings?.show_countdown !== false ? <CountdownSection wedding={wedding} /> : null}
      {settings?.show_story !== false ? <StorySection wedding={wedding} /> : null}
      <CeremonySection wedding={wedding} />
      {settings?.show_map !== false ? <LocationSection wedding={wedding} /> : null}
      {settings?.show_gallery !== false ? <GallerySection wedding={wedding} /> : null}
      {settings?.show_rsvp !== false ? <RsvpSection /> : null}
      {settings?.show_gifts !== false ? <GiftsSection wedding={wedding} /> : null}
      {settings?.show_messages !== false ? <MessagesSection wedding={wedding} /> : null}
      <WeddingFooter wedding={wedding} />
    </main>
  )
}
