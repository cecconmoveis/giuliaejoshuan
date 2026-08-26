"use client"

import { useState } from "react"
import { selectThemeAction } from "@/app/actions/weddings"
import type { Theme } from "@/types"
import { themeVisuals } from "@/constants/themes"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ThemePickerProps {
  weddingId: string
  themes: Theme[]
  selectedThemeId: string | null
}

export function ThemePicker({
  weddingId,
  themes,
  selectedThemeId,
}: ThemePickerProps) {
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function applyTheme(themeId: string) {
    setPendingId(themeId)
    setMessage(null)
    const result = await selectThemeAction(weddingId, themeId)
    setMessage("error" in result ? result.error : result.success)
    setPendingId(null)
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        {themes.map((theme) => {
          const visual = themeVisuals.find((item) => item.slug === theme.slug)
          const selected = theme.id === selectedThemeId

          return (
            <article
              key={theme.id}
              className={cn(
                "overflow-hidden rounded-2xl ring-1 ring-foreground/10",
                selected && "ring-2 ring-foreground"
              )}
            >
              <div
                className={`flex h-44 flex-col items-center justify-center ${visual?.previewClass ?? "bg-secondary"}`}
              >
                <span className="font-heading text-3xl">{theme.name}</span>
                <span className="mt-2 text-xs tracking-[0.16em] uppercase">
                  {visual?.style}
                </span>
              </div>
              <div className="space-y-3 p-5">
                <p className="text-sm text-muted-foreground">{theme.description}</p>
                <Button
                  className="h-9 w-full"
                  variant={selected ? "secondary" : "default"}
                  disabled={pendingId === theme.id}
                  onClick={() => void applyTheme(theme.id)}
                >
                  {selected ? "Tema atual" : pendingId === theme.id ? "Aplicando..." : "Usar tema"}
                </Button>
              </div>
            </article>
          )
        })}
      </div>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
    </div>
  )
}
