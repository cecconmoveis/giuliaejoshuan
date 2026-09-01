"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Trash2 } from "lucide-react"
import type { GiftConfirmation } from "@/types"
import { deleteGiftContributionAction } from "@/app/actions/gifts"
import { formatDate } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function GiftConfirmationsList({
  weddingId,
  confirmations,
}: {
  weddingId: string
  confirmations: GiftConfirmation[]
}) {
  const router = useRouter()
  const [pendingId, setPendingId] = useState<string | null>(null)

  async function handleDelete(contributionId: string) {
    setPendingId(contributionId)
    const result = await deleteGiftContributionAction(weddingId, contributionId)
    if ("error" in result) {
      toast.error(result.error)
    } else {
      toast.success(result.success)
      router.refresh()
    }
    setPendingId(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Confirmações</CardTitle>
        <CardDescription>
          Nomes de quem confirmou um presente no site.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {confirmations.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhuma confirmação ainda.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {confirmations.map((confirmation) => (
              <li
                key={confirmation.id}
                className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="font-medium">{confirmation.guest_name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {confirmation.gift_name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(confirmation.created_at)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  disabled={pendingId === confirmation.id}
                  onClick={() => handleDelete(confirmation.id)}
                  aria-label={`Remover confirmação de ${confirmation.guest_name}`}
                >
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
