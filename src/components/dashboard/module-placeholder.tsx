import { EmptyState } from "@/components/shared/empty-state"

export function ModulePlaceholder({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return <EmptyState title={title} description={description} />
}
