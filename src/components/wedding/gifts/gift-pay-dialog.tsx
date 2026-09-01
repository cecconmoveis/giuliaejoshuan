"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import { ArrowLeft, Copy } from "lucide-react"
import type { Gift } from "@/types"
import { formatCurrency } from "@/lib/format"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type Step = "choose" | "pix"

export function GiftPayDialog({
  gift,
  pixKey,
}: {
  gift: Gift
  pixKey: string | null
}) {
  const key = pixKey?.trim() || null
  const hasPix = Boolean(key)
  const hasCard = Boolean(gift.checkout_url)

  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<Step>("choose")
  const [copied, setCopied] = useState(false)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setContainer(document.querySelector("main"))
  }, [])

  if (!hasPix && !hasCard) {
    return null
  }

  const priceLabel =
    gift.price != null ? formatCurrency(Number(gift.price)) : null

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (nextOpen) {
      setStep("choose")
      setCopied(false)
    }
  }

  function openCard() {
    if (!gift.checkout_url) {
      return
    }
    window.open(gift.checkout_url, "_blank", "noopener,noreferrer")
  }

  async function copyKey() {
    if (!key) {
      return
    }
    try {
      await navigator.clipboard.writeText(key)
      setCopied(true)
      toast.success("Chave copiada")
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Não foi possível copiar a chave.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={<Button type="button" variant="outline" className="h-9" />}
      >
        Presentear
      </DialogTrigger>
      <DialogContent
        container={container}
        className="bg-background text-foreground sm:max-w-md"
        showCloseButton
      >
        {step === "choose" ? (
          <>
            <DialogHeader>
              <DialogTitle>Como deseja presentear?</DialogTitle>
              <DialogDescription>
                {gift.name}
                {priceLabel ? ` · ${priceLabel}` : ""}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              {hasPix ? (
                <Button
                  type="button"
                  variant="outline"
                  className="h-10"
                  onClick={() => setStep("pix")}
                >
                  PIX
                </Button>
              ) : null}
              {hasCard ? (
                <Button
                  type="button"
                  className="h-10"
                  onClick={openCard}
                >
                  Cartão de crédito
                </Button>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Pagar com PIX</DialogTitle>
              <DialogDescription>
                Transfira {priceLabel ?? "o valor do presente"} usando a chave abaixo.
              </DialogDescription>
            </DialogHeader>
            <div className="rounded-xl border border-current/10 px-4 py-3">
              <p className="text-[11px] tracking-[0.18em] uppercase opacity-60">
                Chave PIX
              </p>
              <p className="mt-2 break-all font-medium">{key}</p>
            </div>
            <Button type="button" className="h-10" onClick={copyKey}>
              <Copy className="size-4" />
              {copied ? "Chave copiada" : "Copiar chave"}
            </Button>
            <ol className="list-decimal space-y-2 pl-4 text-sm leading-relaxed opacity-80">
              <li>Copie a chave PIX.</li>
              <li>Abra o app do seu banco e inicie um PIX.</li>
              <li>Cole a chave e informe {priceLabel ?? "o valor do presente"}.</li>
              <li>Confirme o pagamento.</li>
            </ol>
            <Button
              type="button"
              variant="ghost"
              className="h-9 justify-start px-0"
              onClick={() => setStep("choose")}
            >
              <ArrowLeft className="size-4" />
              Voltar
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
