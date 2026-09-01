"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { updateStorySectionAction } from "@/app/actions/weddings"
import type { WeddingSection } from "@/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface StoryFormProps {
  weddingId: string
  story: WeddingSection | null
}

export function StoryForm({ weddingId, story }: StoryFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(formData: FormData) {
    setPending(true)
    setError(null)
    setSuccess(null)

    const result = await updateStorySectionAction(weddingId, formData)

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
        <h2 className="font-heading text-2xl">Nossa história</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Este texto aparece na seção História do site público. Para ocultar a
          seção inteira, use Personalização.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="story_title">Título</Label>
        <Input
          id="story_title"
          name="title"
          required
          minLength={2}
          maxLength={80}
          defaultValue={story?.title ?? "Nossa história"}
          className="h-10"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="story_content">Texto</Label>
        <Textarea
          id="story_content"
          name="content"
          rows={8}
          maxLength={4000}
          defaultValue={story?.content ?? ""}
          placeholder="Conte como vocês se conheceram, o pedido e os momentos que os trouxeram até este dia."
        />
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? <p className="text-sm text-foreground">{success}</p> : null}
      <Button type="submit" className="h-10 w-fit px-6" disabled={pending}>
        {pending ? "Salvando..." : "Salvar história"}
      </Button>
    </form>
  )
}
