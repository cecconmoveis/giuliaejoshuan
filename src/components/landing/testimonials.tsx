import { Container } from "@/components/shared/container"

const testimonials = [
  {
    quote: "Conseguimos centralizar convite, fotos e presentes sem parecer um formulário genérico.",
    name: "Marina & Thiago",
  },
  {
    quote: "O site ficou elegante no celular, que é exatamente como os convidados acessam.",
    name: "Luísa & Rafael",
  },
  {
    quote: "A estrutura do dashboard já deixa claro o que falta para publicar.",
    name: "Helena & André",
  },
]

export function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">Depoimentos</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">O que casais vão sentir</h2>
          <p className="mt-3 text-sm text-muted-foreground">Textos provisórios para validar a seção.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-2xl border border-border bg-card p-7">
              <p className="text-sm leading-relaxed text-foreground/90">“{item.quote}”</p>
              <footer className="mt-5 text-xs tracking-[0.16em] text-muted-foreground uppercase">
                {item.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  )
}
