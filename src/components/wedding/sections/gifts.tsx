import Image from "next/image"
import type { Gift, WeddingWithRelations } from "@/types"
import { formatCurrency } from "@/lib/format"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function GiftsSection({ wedding }: { wedding: WeddingWithRelations }) {
  const gifts = wedding.gifts

  return (
    <section id="presentes" className="px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Presentes</p>
        <h2 className="font-heading mt-4 text-3xl">Lista de presentes</h2>
        {gifts.length === 0 ? (
          <p className="mt-6 text-sm leading-relaxed opacity-80">
            A lista será publicada em breve.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
            {gifts.map((gift) => (
              <GiftCard key={gift.id} gift={gift} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function GiftCard({ gift }: { gift: Gift }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-current/10 bg-background/40">
      {gift.image_url ? (
        <div className="relative aspect-[4/3]">
          <Image
            src={gift.image_url}
            alt={gift.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col px-4 py-4">
        <h3 className="font-heading text-xl">{gift.name}</h3>
        {gift.description ? (
          <p className="mt-2 text-sm leading-relaxed opacity-75">{gift.description}</p>
        ) : null}
        <p className="mt-3 text-sm opacity-80">
          {gift.price != null ? formatCurrency(Number(gift.price)) : ""}
        </p>
        {gift.checkout_url ? (
          <a
            href={gift.checkout_url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), "mt-4 h-9")}
          >
            Presentear
          </a>
        ) : null}
      </div>
    </article>
  )
}
