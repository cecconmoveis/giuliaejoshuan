"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ImagePlus, Pencil, Trash2 } from "lucide-react"
import type { Gift } from "@/types"
import { createGiftAction, deleteGiftAction, updateGiftAction } from "@/app/actions/gifts"
import { createClient } from "@/lib/supabase/client"
import {
  GALLERY_BUCKET,
  GALLERY_MAX_BYTES,
  deleteWeddingMedia,
  storagePathFromPublicUrl,
  uploadWeddingMedia,
  validateImageFile,
} from "@/lib/storage/wedding-media"
import { formatCurrency } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/shared/empty-state"

interface GiftsManagerProps {
  weddingId: string
  gifts: Gift[]
}

const emptyForm = {
  name: "",
  description: "",
  price: "",
  quantity: "1",
  checkoutUrl: "",
  isActive: true,
}

export function GiftsManager({ weddingId, gifts }: GiftsManagerProps) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const editingGift = useMemo(
    () => gifts.find((gift) => gift.id === editingId) ?? null,
    [gifts, editingId]
  )

  useEffect(() => {
    if (!editingGift) {
      return
    }
    setForm({
      name: editingGift.name,
      description: editingGift.description ?? "",
      price: editingGift.price != null ? String(editingGift.price) : "",
      quantity: String(editingGift.quantity),
      checkoutUrl: editingGift.checkout_url ?? "",
      isActive: editingGift.is_active,
    })
    setPreview(editingGift.image_url)
    setImageFile(null)
  }, [editingGift])

  function resetForm() {
    setEditingId(null)
    setForm(emptyForm)
    setImageFile(null)
    setPreview(null)
  }

  async function uploadImageIfNeeded(currentUrl: string | null) {
    if (!imageFile) {
      return currentUrl
    }

    const validationError = validateImageFile(imageFile, GALLERY_MAX_BYTES)
    if (validationError) {
      throw new Error(validationError)
    }

    const supabase = createClient()
    const uploaded = await uploadWeddingMedia(
      supabase,
      GALLERY_BUCKET,
      weddingId,
      imageFile,
      "gifts"
    )
    return uploaded.url
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)

    try {
      const imageUrl = await uploadImageIfNeeded(editingGift?.image_url ?? null)
      const payload = {
        weddingId,
        name: form.name,
        description: form.description || null,
        price: Number(form.price.replace(",", ".")),
        quantity: Number(form.quantity),
        checkoutUrl: form.checkoutUrl.trim() || null,
        imageUrl,
        isActive: form.isActive,
      }

      const result = editingId
        ? await updateGiftAction({ ...payload, giftId: editingId })
        : await createGiftAction(payload)

      if ("error" in result) {
        if (imageFile && imageUrl && imageUrl !== editingGift?.image_url) {
          const supabase = createClient()
          const path = storagePathFromPublicUrl(imageUrl, GALLERY_BUCKET)
          if (path) {
            await deleteWeddingMedia(supabase, GALLERY_BUCKET, path).catch(
              () => undefined
            )
          }
        }
        toast.error(result.error)
        return
      }

      toast.success(result.success)
      resetForm()
      router.refresh()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Não foi possível salvar o presente."
      )
    } finally {
      setPending(false)
    }
  }

  async function handleDelete(giftId: string) {
    setPending(true)
    const result = await deleteGiftAction(weddingId, giftId)
    if ("error" in result) {
      toast.error(result.error)
    } else {
      toast.success(result.success)
      if (editingId === giftId) {
        resetForm()
      }
      router.refresh()
    }
    setPending(false)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Editar presente" : "Novo presente"}</CardTitle>
          <CardDescription>
            Nome, preço e o link para o pagamento. A foto é opcional.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="gift-name">Nome</Label>
              <Input
                id="gift-name"
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
                required
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gift-description">Descrição</Label>
              <Textarea
                id="gift-description"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="gift-price">Preço (R$)</Label>
                <Input
                  id="gift-price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.price}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, price: event.target.value }))
                  }
                  required
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gift-quantity">Quantidade</Label>
                <Input
                  id="gift-quantity"
                  type="number"
                  min="1"
                  step="1"
                  value={form.quantity}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      quantity: event.target.value,
                    }))
                  }
                  required
                  className="h-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="gift-checkout-url">Link de pagamento</Label>
              <Input
                id="gift-checkout-url"
                type="url"
                inputMode="url"
                placeholder="https://"
                value={form.checkoutUrl}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    checkoutUrl: event.target.value,
                  }))
                }
                className="h-10"
              />
              <p className="text-xs text-muted-foreground">
                O convidado abre este link em uma nova aba para pagar.
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    isActive: event.target.checked,
                  }))
                }
                className="size-4 accent-primary"
              />
              Visível no site
            </label>
            <div className="space-y-2">
              <Label htmlFor="gift-image">Foto</Label>
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt=""
                  className="h-28 w-full rounded-xl object-cover"
                />
              ) : null}
              <Input
                id="gift-image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null
                  setImageFile(file)
                  setPreview(file ? URL.createObjectURL(file) : editingGift?.image_url ?? null)
                }}
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={pending} className="h-9 px-4">
                {editingId ? "Salvar alterações" : "Adicionar presente"}
              </Button>
              {editingId ? (
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending}
                  onClick={resetForm}
                  className="h-9 px-4"
                >
                  Cancelar
                </Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {gifts.length === 0 ? (
          <EmptyState
            title="Nenhum presente ainda"
            description="Cadastre itens com foto, preço e o link para o pagamento. Os convidados abrem esse link no site."
          />
        ) : (
          gifts.map((gift) => (
            <Card key={gift.id} size="sm">
              <CardContent className="flex gap-4 py-4">
                {gift.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={gift.image_url}
                    alt=""
                    className="size-20 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <ImagePlus className="size-5" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{gift.name}</p>
                    <Badge variant={gift.is_active ? "secondary" : "outline"}>
                      {gift.is_active ? "Ativo" : "Oculto"}
                    </Badge>
                    {gift.checkout_url ? (
                      <Badge variant="outline">Com link</Badge>
                    ) : (
                      <Badge variant="outline">Sem link</Badge>
                    )}
                  </div>
                  {gift.description ? (
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {gift.description}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm text-muted-foreground">
                    {gift.price != null ? formatCurrency(Number(gift.price)) : "Sem preço"}
                    {" · "}
                    {gift.quantity} {gift.quantity === 1 ? "unidade" : "unidades"}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={pending}
                    onClick={() => setEditingId(gift.id)}
                    aria-label="Editar presente"
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={pending}
                    onClick={() => handleDelete(gift.id)}
                    aria-label="Excluir presente"
                  >
                    <Trash2 />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
