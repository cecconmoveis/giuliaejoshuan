"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { updatePixKeyAction } from "@/app/actions/gifts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function PixKeyForm({
  weddingId,
  value,
}: {
  weddingId: string
  value: string | null
}) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [pixKey, setPixKey] = useState(value ?? "")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    const result = await updatePixKeyAction(weddingId, pixKey)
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
        <CardTitle>Chave PIX</CardTitle>
        <CardDescription>
          Uma chave para todos os presentes. CPF, e-mail, telefone ou chave aleatória.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-3">
          <Label htmlFor="pix-key">Chave</Label>
          <Input
            id="pix-key"
            value={pixKey}
            onChange={(event) => setPixKey(event.target.value)}
            placeholder="000.000.000-00"
            maxLength={120}
            className="h-10"
          />
          <Button type="submit" disabled={pending} className="h-9 w-fit px-4">
            Salvar chave PIX
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
