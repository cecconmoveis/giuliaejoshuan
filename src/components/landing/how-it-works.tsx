import { Container } from "@/components/shared/container"

const steps = [
  {
    step: "01",
    title: "Crie sua conta",
    description: "Cadastre-se em segundos e comece o site do casal.",
  },
  {
    step: "02",
    title: "Personalize",
    description: "Escolha um tema, adicione nomes, data, locais e a história de vocês.",
  },
  {
    step: "03",
    title: "Compartilhe",
    description: "Publique um endereço exclusivo e envie para os convidados.",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">
            Como funciona
          </p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">Três passos até o convite perfeito</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-border/80 bg-card p-8 shadow-sm"
            >
              <span className="font-heading text-sm tracking-[0.2em] text-muted-foreground">
                {item.step}
              </span>
              <h3 className="font-heading mt-4 text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
