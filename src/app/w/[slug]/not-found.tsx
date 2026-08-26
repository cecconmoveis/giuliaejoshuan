import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function WeddingNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">
        404
      </p>
      <h1 className="font-heading mt-4 text-4xl">Este casamento não foi encontrado</h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        O endereço pode estar incorreto ou o site ainda não foi publicado.
      </p>
      <Link href="/" className={cn(buttonVariants(), "mt-8 h-10 px-5")}>
        Ir para o início
      </Link>
    </main>
  )
}
