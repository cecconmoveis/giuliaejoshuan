import type { WeddingWithRelations } from "@/types"
import { formatCurrency } from "@/lib/format"

export function GiftsSection({ wedding }: { wedding: WeddingWithRelations }) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Presentes</p>
        <h2 className="font-heading mt-4 text-3xl">Lista de presentes</h2>
        {wedding.gifts.length === 0 ? (
          <p className="mt-6 text-sm leading-relaxed opacity-80">
            A lista será publicada em breve. Pagamentos e cotas entram em uma fase seguinte.
          </p>
        ) : (
          <ul className="mt-8 space-y-3 text-left">
            {wedding.gifts.map((gift) => (
              <li
                key={gift.id}
                className="flex items-center justify-between rounded-2xl border border-current/10 px-4 py-4"
              >
                <span>{gift.name}</span>
                <span className="text-sm opacity-70">
                  {gift.price ? formatCurrency(Number(gift.price)) : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
