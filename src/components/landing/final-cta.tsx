import Link from "next/link"
import { Container } from "@/components/shared/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function FinalCta() {
  return (
    <section className="pb-24">
      <Container>
        <div className="rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground">
          <h2 className="font-heading text-3xl sm:text-5xl">
            O grande dia merece um endereço próprio
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/75">
            Crie o site, escolha o tema e compartilhe com quem vocês amam.
          </p>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: "lg", variant: "secondary" }),
              "mt-8 min-w-44 px-6"
            )}
          >
            Criar meu site
          </Link>
        </div>
      </Container>
    </section>
  )
}
