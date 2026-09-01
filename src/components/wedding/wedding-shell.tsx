import type { ReactNode } from "react"
import type { WeddingWithRelations } from "@/types"
import { cn } from "@/lib/utils"

const themeClass: Record<string, string> = {
  grace: "theme-grace",
  "black-tie": "theme-black-tie",
  garden: "theme-garden",
}

export function weddingThemeClass(wedding: WeddingWithRelations) {
  const slug = wedding.theme?.slug ?? "grace"
  return themeClass[slug] ?? themeClass.grace
}

export function WeddingShell({
  wedding,
  children,
  className,
}: {
  wedding: WeddingWithRelations
  children: ReactNode
  className?: string
}) {
  return (
    <main
      className={cn(
        "min-h-screen bg-background text-foreground",
        weddingThemeClass(wedding),
        className
      )}
    >
      {children}
    </main>
  )
}
