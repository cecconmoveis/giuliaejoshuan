"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { updateSiteCopyAction } from "@/app/actions/weddings"
import { DEFAULT_SITE_COPY } from "@/constants/site-copy"
import type { WeddingSettings } from "@/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface SiteCopyFormProps {
  weddingId: string
  settings: WeddingSettings | null
}

export function SiteCopyForm({ weddingId, settings }: SiteCopyFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(formData: FormData) {
    setPending(true)
    setError(null)
    setSuccess(null)

    const result = await updateSiteCopyAction(weddingId, formData)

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
    <form action={handleSubmit} className="grid gap-5 border-t border-border pt-8">
      <div>
        <h2 className="font-heading text-2xl">Textos do site</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Rótulos e títulos das seções iniciais. Os campos já vêm com o texto padrão.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="hero_kicker">Capa</Label>
        <Input
          id="hero_kicker"
          name="hero_kicker"
          maxLength={80}
          defaultValue={settings?.hero_kicker?.trim() || DEFAULT_SITE_COPY.heroKicker}
          className="h-10"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="welcome_kicker">Boas-vindas (rótulo)</Label>
          <Input
            id="welcome_kicker"
            name="welcome_kicker"
            maxLength={80}
            defaultValue={
              settings?.welcome_kicker?.trim() || DEFAULT_SITE_COPY.welcomeKicker
            }
            className="h-10"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="welcome_title">Boas-vindas (título)</Label>
          <Input
            id="welcome_title"
            name="welcome_title"
            maxLength={120}
            defaultValue={
              settings?.welcome_title?.trim() || DEFAULT_SITE_COPY.welcomeTitle
            }
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ceremony_kicker">Cerimônia (rótulo)</Label>
          <Input
            id="ceremony_kicker"
            name="ceremony_kicker"
            maxLength={80}
            defaultValue={
              settings?.ceremony_kicker?.trim() || DEFAULT_SITE_COPY.ceremonyKicker
            }
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ceremony_title">Cerimônia (título)</Label>
          <Input
            id="ceremony_title"
            name="ceremony_title"
            maxLength={120}
            defaultValue={
              settings?.ceremony_title?.trim() || DEFAULT_SITE_COPY.ceremonyTitle
            }
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="party_kicker">Festa (rótulo)</Label>
          <Input
            id="party_kicker"
            name="party_kicker"
            maxLength={80}
            defaultValue={
              settings?.party_kicker?.trim() || DEFAULT_SITE_COPY.partyKicker
            }
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="party_title">Festa (título)</Label>
          <Input
            id="party_title"
            name="party_title"
            maxLength={120}
            defaultValue={
              settings?.party_title?.trim() || DEFAULT_SITE_COPY.partyTitle
            }
            className="h-10"
          />
        </div>
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? <p className="text-sm text-foreground">{success}</p> : null}
      <Button type="submit" className="h-10 w-fit px-6" disabled={pending}>
        {pending ? "Salvando..." : "Salvar textos"}
      </Button>
    </form>
  )
}
