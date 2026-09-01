"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ImagePlus, Trash2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {
  COVER_BUCKET,
  COVER_MAX_BYTES,
  deleteWeddingMedia,
  uploadWeddingMedia,
  validateImageFile,
} from "@/lib/storage/wedding-media"
import { removeCoverAction, setCoverImageAction } from "@/app/actions/photos"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface CoverManagerProps {
  weddingId: string
  coverImage: string | null
}

export function CoverManager({ weddingId, coverImage }: CoverManagerProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState(false)

  async function handleFile(file: File | undefined) {
    if (!file) {
      return
    }

    const validationError = validateImageFile(file, COVER_MAX_BYTES)
    if (validationError) {
      toast.error(validationError)
      return
    }

    setPending(true)
    try {
      const supabase = createClient()
      const uploaded = await uploadWeddingMedia(
        supabase,
        COVER_BUCKET,
        weddingId,
        file
      )
      const result = await setCoverImageAction(weddingId, uploaded.url)
      if ("error" in result) {
        await deleteWeddingMedia(supabase, COVER_BUCKET, uploaded.path).catch(
          () => undefined
        )
        toast.error(result.error)
        return
      }
      toast.success(result.success)
      router.refresh()
    } catch {
      toast.error("Não foi possível enviar a foto de capa.")
    } finally {
      setPending(false)
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  async function handleRemove() {
    setPending(true)
    const result = await removeCoverAction(weddingId)
    if ("error" in result) {
      toast.error(result.error)
    } else {
      toast.success(result.success)
      router.refresh()
    }
    setPending(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Foto de capa</CardTitle>
        <CardDescription>
          Aparece no topo do site público e no compartilhamento.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pb-6">
        <div className="overflow-hidden rounded-xl bg-muted">
          {coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverImage}
              alt="Capa do casamento"
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center text-sm text-muted-foreground">
              Nenhuma capa cadastrada
            </div>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="h-9 px-4"
            disabled={pending}
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus className="size-4" />
            {coverImage ? "Trocar capa" : "Enviar capa"}
          </Button>
          {coverImage ? (
            <Button
              type="button"
              variant="outline"
              className="h-9 px-4"
              disabled={pending}
              onClick={() => void handleRemove()}
            >
              <Trash2 className="size-4" />
              Remover
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  )
}
