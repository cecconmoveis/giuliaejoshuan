import type { WeddingWithRelations } from "@/types"
import { resolveSiteCopy } from "@/constants/site-copy"

export function WelcomeSection({ wedding }: { wedding: WeddingWithRelations }) {
  const copy = resolveSiteCopy(wedding.settings)

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">
          {copy.welcomeKicker}
        </p>
        <h2 className="font-heading mt-4 text-3xl sm:text-4xl">
          {copy.welcomeTitle}
        </h2>
        <p className="mt-6 text-base leading-relaxed opacity-80">
          {wedding.description ||
            "Este espaço reúne as informações do nosso casamento. Em breve, história, fotos e detalhes do grande dia estarão aqui."}
        </p>
      </div>
    </section>
  )
}
