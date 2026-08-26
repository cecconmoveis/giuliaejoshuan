import { Badge } from "@/components/ui/badge"
import type { WeddingStatus } from "@/types"

export function StatusBadge({ status }: { status: WeddingStatus }) {
  if (status === "published") {
    return <Badge>Publicado</Badge>
  }

  return <Badge variant="secondary">Rascunho</Badge>
}
