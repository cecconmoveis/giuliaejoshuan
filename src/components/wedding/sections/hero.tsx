import type { WeddingWithRelations } from "@/types"
import { coupleDisplayName, formatDate } from "@/lib/format"

export function HeroSection({ wedding }: { wedding: WeddingWithRelations }) {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-[11px] tracking-[0.32em] uppercase opacity-70">
        Nosso casamento
      </p>
      <h1 className="font-heading mt-6 text-5xl leading-tight sm:text-7xl">
        {coupleDisplayName(wedding.partner_one_name, wedding.partner_two_name)}
      </h1>
      <div className="mt-8 h-px w-16 bg-current opacity-30" />
      <p className="mt-8 text-sm tracking-[0.18em] uppercase">
        {formatDate(wedding.wedding_date)}
      </p>
    </section>
  )
}
