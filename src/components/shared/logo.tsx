import Link from "next/link"
import { APP_NAME } from "@/constants/site"

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={className}>
      <span className="font-heading text-xl tracking-[0.18em] text-foreground uppercase">
        {APP_NAME}
      </span>
    </Link>
  )
}
