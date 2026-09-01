import { Container } from "@/components/shared/container"

export function GiftsHighlight() {
  return (
    <section className="bg-secondary/50 py-24">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <div className="order-2 rounded-2xl bg-background p-8 ring-1 ring-foreground/8 md:order-1">
          <div className="flex items-center justify-between text-sm">
            <span>Lua de mel</span>
            <span className="text-muted-foreground">R$ 200</span>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-2/3 rounded-full bg-primary/80" />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Estrutura pronta para contribuições.</p>
        </div>
        <div className="order-1 md:order-2">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">Lista de presentes</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">Presentes com a mesma elegância do site</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Monte a lista com foto, preço e um link de pagamento. O convidado
            escolhe o presente no site e conclui fora, no checkout que vocês escolherem.
          </p>
        </div>
      </Container>
    </section>
  )
}
