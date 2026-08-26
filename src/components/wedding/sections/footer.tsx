import type { WeddingWithRelations } from "@/types"
import { coupleDisplayName } from "@/lib/format"

export function WeddingFooter({ wedding }: { wedding: WeddingWithRelations }) {
  return (
    <footer className="px-6 py-16 text-center">
      <p className="font-heading text-2xl">
        {coupleDisplayName(wedding.partner_one_name, wedding.partner_two_name)}
      </p>
      <p className="mt-3 text-xs tracking-[0.22em] uppercase opacity-60">
        Feito com carinho
      </p>
    </footer>
  )
}
