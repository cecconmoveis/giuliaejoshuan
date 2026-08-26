import Link from "next/link"
import { APP_NAME } from "@/constants/site"
import { Container } from "@/components/shared/container"
import { Logo } from "@/components/shared/logo"

export function LandingFooter() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            {APP_NAME} é uma plataforma para casais criarem o site do casamento com elegância e clareza.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-muted-foreground">
          <Link href="/login" className="hover:text-foreground">
            Entrar
          </Link>
          <Link href="/register" className="hover:text-foreground">
            Criar conta
          </Link>
          <a href="#faq" className="hover:text-foreground">
            FAQ
          </a>
        </div>
      </Container>
    </footer>
  )
}
