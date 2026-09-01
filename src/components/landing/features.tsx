import { CalendarHeart, Gift, Images, MapPin, Palette, Sparkles } from "lucide-react"
import { Container } from "@/components/shared/container"

const features = [
  {
    icon: CalendarHeart,
    title: "Tudo em um só lugar",
    description: "Data, cerimônia, festa, hospedagem e dress code reunidos com clareza.",
  },
  {
    icon: Sparkles,
    title: "História do casal",
    description: "Conte como vocês se conheceram e os momentos que levaram até o grande dia.",
  },
  {
    icon: Gift,
    title: "Lista de presentes",
    description: "Itens com foto, preço e um link para o convidado presentear.",
  },
  {
    icon: Images,
    title: "Galeria de fotos",
    description: "Mostre o ensaio, o pedido e os momentos que contam a história do casal.",
  },
  {
    icon: MapPin,
    title: "Localização",
    description: "Indique cerimônia e recepção com mapa, horário e observações.",
  },
  {
    icon: Palette,
    title: "Temas prontos",
    description: "Escolha um visual elegante e ajuste cores para o site ficar com a cara do casal.",
  },
]

export function Features() {
  return (
    <section id="recursos" className="bg-secondary/50 py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">Recursos</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">
            Feito para o casal e para os convidados
          </h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-2xl bg-background p-7 ring-1 ring-foreground/8">
              <feature.icon className="size-5 text-foreground/70" />
              <h3 className="mt-4 text-base font-medium">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
