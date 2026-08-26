import type { WeddingWithRelations } from "@/types"

export function StorySection({ wedding }: { wedding: WeddingWithRelations }) {
  const story = wedding.sections.find((section) => section.section_type === "story")

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">História</p>
        <h2 className="font-heading mt-4 text-3xl sm:text-4xl">
          {story?.title || "A nossa história"}
        </h2>
        <p className="mt-6 text-base leading-relaxed opacity-80">
          {story?.content ||
            "Aqui o casal poderá contar como se conheceram, o pedido e os momentos que os trouxeram até este dia."}
        </p>
      </div>
    </section>
  )
}
