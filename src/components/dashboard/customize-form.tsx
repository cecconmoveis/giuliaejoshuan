"use client"

import { useState } from "react"
import { updateSettingsAction } from "@/app/actions/weddings"
import type { WeddingSettings } from "@/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const toggles = [
  { name: "show_countdown", label: "Contagem regressiva" },
  { name: "show_story", label: "História do casal" },
  { name: "show_map", label: "Mapa e localização" },
  { name: "show_gallery", label: "Galeria" },
  { name: "show_rsvp", label: "RSVP" },
  { name: "show_gifts", label: "Lista de presentes" },
  { name: "show_messages", label: "Mural de recados" },
  { name: "show_music", label: "Música" },
] as const

export function CustomizeForm({
  weddingId,
  settings,
}: {
  weddingId: string
  settings: WeddingSettings
}) {
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setPending(true)
    setMessage(null)
    const result = await updateSettingsAction(weddingId, formData)
    setMessage("error" in result ? result.error : result.success)
    setPending(false)
  }

  return (
    <form action={handleSubmit} className="grid max-w-xl gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="primary_color">Cor primária</Label>
          <Input
            id="primary_color"
            name="primary_color"
            defaultValue={settings.primary_color ?? ""}
            placeholder="#2C2A28"
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="secondary_color">Cor secundária</Label>
          <Input
            id="secondary_color"
            name="secondary_color"
            defaultValue={settings.secondary_color ?? ""}
            placeholder="#E8DFD3"
            className="h-10"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="font_family">Família tipográfica</Label>
        <Input
          id="font_family"
          name="font_family"
          defaultValue={settings.font_family ?? ""}
          placeholder="Cormorant Garamond"
          className="h-10"
        />
      </div>
      <div className="grid gap-3">
        <p className="text-sm font-medium">Seções visíveis</p>
        {toggles.map((item) => (
          <label key={item.name} className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              name={item.name}
              defaultChecked={settings[item.name]}
              className="size-4 accent-primary"
            />
            {item.label}
          </label>
        ))}
      </div>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      <Button type="submit" className="h-10 w-fit px-6" disabled={pending}>
        {pending ? "Salvando..." : "Salvar personalização"}
      </Button>
    </form>
  )
}
