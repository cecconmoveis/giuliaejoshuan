"use client"

import type { WeddingWithRelations } from "@/types"
import { useCountdown } from "@/hooks/use-countdown"

export function CountdownSection({ wedding }: { wedding: WeddingWithRelations }) {
  const parts = useCountdown(wedding.wedding_date)

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">
          Contagem regressiva
        </p>
        {!parts ? (
          <p className="mt-6 text-sm opacity-70">A data será anunciada em breve.</p>
        ) : parts.isPast ? (
          <p className="font-heading mt-6 text-3xl">O grande dia chegou</p>
        ) : (
          <div
            className="mt-8 grid grid-cols-4 gap-3"
            style={{ visibility: parts.ready ? "visible" : "hidden" }}
          >
            {[
              ["Dias", parts.days],
              ["Horas", parts.hours],
              ["Min", parts.minutes],
              ["Seg", parts.seconds],
            ].map(([label, value]) => (
              <div key={String(label)} className="rounded-2xl border border-current/10 px-2 py-5">
                <div
                  className="font-heading text-3xl sm:text-4xl"
                  suppressHydrationWarning
                >
                  {value}
                </div>
                <div className="mt-1 text-[10px] tracking-[0.2em] uppercase opacity-60">
                  {label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
