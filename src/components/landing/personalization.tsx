import { Container } from "@/components/shared/container"

export function PersonalizationHighlight() {
  return (
    <section className="bg-secondary/50 py-24">
      <Container className="text-center">
        <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">Personalização</p>
        <h2 className="font-heading mx-auto mt-3 max-w-2xl text-3xl sm:text-4xl">
          Cores, fontes e seções sob o controle do casal
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          O editor visual completo chega depois. Agora, a plataforma já separa tema,
          configurações e seções para que a personalização escale sem refatorar o produto.
        </p>
      </Container>
    </section>
  )
}
