"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ImagePlus, Trash2 } from "lucide-react"
import type { Photo } from "@/types"
import { createClient } from "@/lib/supabase/client"
import {
  GALLERY_BUCKET,
  GALLERY_MAX_BYTES,
  deleteWeddingMedia,
  uploadWeddingMedia,
  validateImageFile,
} from "@/lib/storage/wedding-media"
import {
  createGalleryPhotoAction,
  deletePhotoAction,
  updatePhotoCaptionAction,
} from "@/app/actions/photos"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EmptyState } from "@/components/shared/empty-state"

const MAX_FILES_PER_UPLOAD = 10

interface GalleryManagerProps {
  weddingId: string
  photos: Photo[]
}

export function GalleryManager({ weddingId, photos }: GalleryManagerProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState(false)

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) {
      return
    }

    const files = Array.from(fileList).slice(0, MAX_FILES_PER_UPLOAD)
    setPending(true)
    const supabase = createClient()
    let uploadedCount = 0

    for (const file of files) {
      const validationError = validateImageFile(file, GALLERY_MAX_BYTES)
      if (validationError) {
        toast.error(`${file.name}: ${validationError}`)
        continue
      }

      try {
        const uploaded = await uploadWeddingMedia(
          supabase,
          GALLERY_BUCKET,
          weddingId,
          file
        )
        const result = await createGalleryPhotoAction({
          weddingId,
          storagePath: uploaded.path,
          url: uploaded.url,
        })
        if ("error" in result) {
          await deleteWeddingMedia(
            supabase,
            GALLERY_BUCKET,
            uploaded.path
          ).catch(() => undefined)
          toast.error(result.error)
        } else {
          uploadedCount += 1
        }
      } catch {
        toast.error(`Não foi possível enviar ${file.name}.`)
      }
    }

    if (uploadedCount > 0) {
      toast.success(
        uploadedCount === 1
          ? "Foto adicionada à galeria."
          : `${uploadedCount} fotos adicionadas à galeria.`
      )
    }
    setPending(false)
    if (inputRef.current) {
      inputRef.current.value = ""
    }
    router.refresh()
  }

  async function handleDelete(photoId: string) {
    setPending(true)
    const result = await deletePhotoAction(photoId)
    if ("error" in result) {
      toast.error(result.error)
    } else {
      toast.success(result.success)
      router.refresh()
    }
    setPending(false)
  }

  async function handleCaption(photoId: string, caption: string) {
    const result = await updatePhotoCaptionAction(photoId, caption)
    if ("error" in result) {
      toast.error(result.error)
      return
    }
    toast.success(result.success)
    router.refresh()
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-2xl">Galeria</h2>
          <p className="text-sm text-muted-foreground">
            Até 10 imagens por vez, no máximo 8 MB cada.
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="sr-only"
          onChange={(event) => void handleFiles(event.target.files)}
        />
        <Button
          type="button"
          className="h-9 px-4"
          disabled={pending}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus className="size-4" />
          {pending ? "Enviando..." : "Adicionar fotos"}
        </Button>
      </div>

      {photos.length === 0 ? (
        <EmptyState
          title="Nenhuma foto ainda"
          description="Envie as primeiras imagens para montar a galeria do site."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <article
              key={photo.id}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.url}
                alt={photo.caption || "Foto da galeria"}
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="space-y-2 p-3">
                <Input
                  defaultValue={photo.caption ?? ""}
                  placeholder="Legenda (opcional)"
                  className="h-9"
                  onBlur={(event) => {
                    const next = event.target.value.trim()
                    const current = photo.caption ?? ""
                    if (next !== current) {
                      void handleCaption(photo.id, next)
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="h-8 w-full"
                  disabled={pending}
                  onClick={() => void handleDelete(photo.id)}
                >
                  <Trash2 className="size-3.5" />
                  Excluir
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
