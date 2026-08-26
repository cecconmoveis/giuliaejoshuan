import Link from "next/link"
import { Check } from "lucide-react"
import type { ChecklistItem } from "@/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function SiteChecklist({ items }: { items: ChecklistItem[] }) {
  const doneCount = items.filter((item) => item.done).length

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complete seu site</CardTitle>
        <CardDescription>
          {doneCount} de {items.length} etapas concluídas
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 pb-6">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
          >
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-full border",
                item.done
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border"
              )}
            >
              {item.done ? <Check className="size-3" /> : null}
            </span>
            <span className={cn("text-sm", item.done && "text-muted-foreground")}>
              {item.label}
            </span>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
