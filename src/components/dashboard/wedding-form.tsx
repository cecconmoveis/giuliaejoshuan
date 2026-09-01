"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { coupleSlug } from "@/lib/slug"
import { createWeddingAction, updateWeddingAction } from "@/app/actions/weddings"
import type { Wedding } from "@/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface WeddingFormProps {
  wedding?: Wedding | null
}

export function WeddingForm({ wedding }: WeddingFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [slug, setSlug] = useState(wedding?.slug ?? "")

  function handleNameBlur(form: HTMLFormElement) {
    if (wedding) {
      return
    }
    const partnerOne = String(new FormData(form).get("partner_one_name") ?? "")
    const partnerTwo = String(new FormData(form).get("partner_two_name") ?? "")
    if (partnerOne && partnerTwo && !slug) {
      setSlug(coupleSlug(partnerOne, partnerTwo))
    }
  }

  async function handleSubmit(formData: FormData) {
    setPending(true)
    setError(null)
    setSuccess(null)

    const result = wedding
      ? await updateWeddingAction(wedding.id, formData)
      : await createWeddingAction(formData)

    if ("error" in result) {
      setError(result.error)
      setPending(false)
      return
    }

    setSuccess(result.success)
    setPending(false)
    router.refresh()
  }

  return (
    <form
      action={handleSubmit}
      onBlur={(event) => handleNameBlur(event.currentTarget)}
      className="grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="partner_one_name">Nome 1</Label>
          <Input
            id="partner_one_name"
            name="partner_one_name"
            defaultValue={wedding?.partner_one_name ?? ""}
            required
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="partner_two_name">Nome 2</Label>
          <Input
            id="partner_two_name"
            name="partner_two_name"
            defaultValue={wedding?.partner_two_name ?? ""}
            required
            className="h-10"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="slug">Endereço público</Label>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap">/w/</span>
          <Input
            id="slug"
            name="slug"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            required
            className="h-10"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="wedding_date">Data do casamento</Label>
          <Input
            id="wedding_date"
            name="wedding_date"
            type="date"
            defaultValue={wedding?.wedding_date ?? ""}
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ceremony_time">Horário da cerimônia</Label>
          <Input
            id="ceremony_time"
            name="ceremony_time"
            type="time"
            defaultValue={wedding?.ceremony_time ?? ""}
            className="h-10"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="ceremony_location">Local da cerimônia</Label>
        <Input
          id="ceremony_location"
          name="ceremony_location"
          defaultValue={wedding?.ceremony_location ?? ""}
          className="h-10"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="party_location">Local da festa</Label>
        <Input
          id="party_location"
          name="party_location"
          defaultValue={wedding?.party_location ?? ""}
          className="h-10"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="maps_url">Link do Google Maps</Label>
        <Input
          id="maps_url"
          name="maps_url"
          type="text"
          inputMode="url"
          placeholder="https://maps.app.goo.gl/..."
          defaultValue={wedding?.maps_url ?? ""}
          className="h-10"
        />
        <p className="text-xs text-muted-foreground">
          Abra o local no Google Maps, toque em Compartilhar e cole o link.
          Também vale o endereço do iframe em Incorporar mapa.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Mensagem de boas-vindas</Label>
        <Textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={wedding?.description ?? ""}
        />
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? <p className="text-sm text-foreground">{success}</p> : null}
      <Button type="submit" className="h-10 w-fit px-6" disabled={pending}>
        {pending ? "Salvando..." : wedding ? "Salvar alterações" : "Criar casamento"}
      </Button>
    </form>
  )
}
