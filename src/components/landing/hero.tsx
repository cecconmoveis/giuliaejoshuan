import Link from "next/link"
import { Container } from "@/components/shared/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.93_0.03_80)_0%,transparent_55%)]" />
      <Container className="relative flex min-h-[88vh] flex-col items-center justify-center py-24 text-center">
        <p className="mb-6 text-xs tracking-[0.28em] text-muted-foreground uppercase">
          Plataforma para casais
        </p>
        <h1 className="font-heading max-w-4xl text-4xl leading-[1.1] text-foreground sm:text-6xl md:text-7xl">
          Crie o site do seu casamento em poucos minutos
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Centralize convite, confirmação de presença, lista de presentes, fotos
          e todas as informações do grande dia em um único endereço elegante
          para os seus convidados.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Link href="/register" className={cn(buttonVariants({ size: "lg" }), "min-w-44 px-6")}>
            Criar meu site
          </Link>
          <a href="#temas" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "min-w-44 px-6")}>
            Ver exemplos
          </a>
        </div>
      </Container>
    </section>
  )
}
