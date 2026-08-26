import type { WeddingWithRelations } from "@/types"

export function LocationSection({ wedding }: { wedding: WeddingWithRelations }) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Localização</p>
        <h2 className="font-heading mt-4 text-3xl">Como chegar</h2>
        <p className="mt-6 text-sm leading-relaxed opacity-80">
          {wedding.ceremony_location ||
            "O mapa interativo será conectado nas próximas fases. O endereço da cerimônia e da festa já pode ser cadastrado no dashboard."}
        </p>
        <div className="mt-8 h-48 rounded-2xl border border-current/10 bg-black/5" />
      </div>
    </section>
  )
}
