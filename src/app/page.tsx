import { LandingHeader } from "@/components/landing/header"
import { LandingHero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Features } from "@/components/landing/features"
import { ThemesPreview } from "@/components/landing/themes"
import { RsvpHighlight } from "@/components/landing/rsvp"
import { GiftsHighlight } from "@/components/landing/gifts"
import { GalleryHighlight } from "@/components/landing/gallery"
import { PersonalizationHighlight } from "@/components/landing/personalization"
import { Testimonials } from "@/components/landing/testimonials"
import { Faq } from "@/components/landing/faq"
import { FinalCta } from "@/components/landing/final-cta"
import { LandingFooter } from "@/components/landing/footer"

export default function HomePage() {
  return (
    <>
      <LandingHeader />
      <LandingHero />
      <HowItWorks />
      <Features />
      <ThemesPreview />
      <RsvpHighlight />
      <GiftsHighlight />
      <GalleryHighlight />
      <PersonalizationHighlight />
      <Testimonials />
      <Faq />
      <FinalCta />
      <LandingFooter />
    </>
  )
}
