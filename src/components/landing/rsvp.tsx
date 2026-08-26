import { Container } from "@/components/shared/container"

export function RsvpHighlight() {
  return (
    <section className="py-24">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">RSVP</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">Confirmação de presença sem atrito</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Os convidados respondem pelo celular, em segundos. O casal acompanha
            confirmações, restrições alimentares e recusas em um único painel.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <p className="text-sm text-muted-foreground">Você confirma presença?</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-primary px-4 py-3 text-center text-sm text-primary-foreground">
              Sim, estarei lá
            </div>
            <div className="rounded-xl border border-border px-4 py-3 text-center text-sm">
              Infelizmente não
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
