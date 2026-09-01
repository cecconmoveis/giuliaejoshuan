"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import type { Gift } from "@/types"
import { confirmGiftAction } from "@/app/actions/gifts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function GiftConfirmDialog({ gift }: { gift: Gift }) {
  const [open, setOpen] = useState(false)
  const [guestName, setGuestName] = useState("")
  const [pending, setPending] = useState(false)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setContainer(document.querySelector("main"))
  }, [])

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (nextOpen) {
      setGuestName("")
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    const result = await confirmGiftAction({
      giftId: gift.id,
      guestName,
    })
    if ("error" in result) {
      toast.error(result.error)
    } else {
      toast.success(result.success)
      setOpen(false)
    }
    setPending(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={<Button type="button" variant="outline" className="h-9" />}
      >
        Confirmar presente
      </DialogTrigger>
      <DialogContent
        container={container}
        className="bg-background text-foreground sm:max-w-md"
        showCloseButton
      >
        <DialogHeader>
          <DialogTitle>Confirmar presente</DialogTitle>
          <DialogDescription>
            Informe o nome de quem deu {gift.name}.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-3">
          <Label htmlFor={`gift-confirm-name-${gift.id}`}>Nome</Label>
          <Input
            id={`gift-confirm-name-${gift.id}`}
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            placeholder="Seu nome"
            autoComplete="name"
            maxLength={80}
            required
            className="h-10"
          />
          <Button type="submit" disabled={pending} className="h-10">
            Confirmar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
