"use client"

import { useState } from "react"
import { publishWeddingAction } from "@/app/actions/weddings"
import type { Wedding } from "@/types"
import { Button } from "@/components/ui/button"

export function PublishControls({ wedding }: { wedding: Wedding }) {
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const nextStatus = wedding.status === "published" ? "draft" : "published"

  async function toggle() {
    setPending(true)
    setMessage(null)
    const result = await publishWeddingAction(wedding.id, nextStatus)
    setMessage("error" in result ? result.error : result.success)
    setPending(false)
  }

  return (
    <div className="space-y-3">
      <Button onClick={() => void toggle()} className="h-10 px-6" disabled={pending}>
        {pending
          ? "Atualizando..."
          : nextStatus === "published"
            ? "Publicar site"
            : "Voltar para rascunho"}
      </Button>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
    </div>
  )
}
