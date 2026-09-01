import Image from "next/image"
import type { WeddingWithRelations } from "@/types"
import { coupleDisplayName, formatDate } from "@/lib/format"
import { resolveSiteCopy } from "@/constants/site-copy"
import { cn } from "@/lib/utils"

export function HeroSection({ wedding }: { wedding: WeddingWithRelations }) {
  const hasCover = Boolean(wedding.cover_image)
  const copy = resolveSiteCopy(wedding.settings)

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      {wedding.cover_image ? (
        <>
          <Image
            src={wedding.cover_image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/45" />
        </>
      ) : null}
      <div className={cn("relative z-10", hasCover && "text-white")}>
        <p className="text-[11px] tracking-[0.32em] uppercase opacity-70">
          {copy.heroKicker}
        </p>
        <h1 className="font-heading mt-6 text-5xl leading-tight sm:text-7xl">
          {coupleDisplayName(wedding.partner_one_name, wedding.partner_two_name)}
        </h1>
        <div className="mt-8 h-px w-16 bg-current opacity-30 mx-auto" />
        <p className="mt-8 text-sm tracking-[0.18em] uppercase">
          {formatDate(wedding.wedding_date)}
        </p>
      </div>
    </section>
  )
}
