import type { WeddingWithRelations } from "@/types"
import { formatDate } from "@/lib/format"
import { resolveSiteCopy } from "@/constants/site-copy"

export function CeremonySection({ wedding }: { wedding: WeddingWithRelations }) {
  const copy = resolveSiteCopy(wedding.settings)

  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">
            {copy.ceremonyKicker}
          </p>
          <h2 className="font-heading mt-4 text-3xl">{copy.ceremonyTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            {wedding.ceremony_location || "Local da cerimônia será confirmado em breve."}
          </p>
          <p className="mt-2 text-sm opacity-70">
            {formatDate(wedding.wedding_date)}
            {wedding.ceremony_time ? ` · ${wedding.ceremony_time.slice(0, 5)}` : ""}
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">
            {copy.partyKicker}
          </p>
          <h2 className="font-heading mt-4 text-3xl">{copy.partyTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            {wedding.party_location || "Local da festa será confirmado em breve."}
          </p>
        </div>
      </div>
    </section>
  )
}
