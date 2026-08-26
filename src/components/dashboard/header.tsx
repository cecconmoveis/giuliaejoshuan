import Link from "next/link"
import { ExternalLink } from "lucide-react"
import type { Profile, Wedding } from "@/types"
import { coupleDisplayName } from "@/lib/format"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserMenu } from "@/components/dashboard/user-menu"
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DashboardHeaderProps {
  wedding: Wedding | null
  profile: Profile | null
}

export function DashboardHeader({ wedding, profile }: DashboardHeaderProps) {
  const coupleName = wedding
    ? coupleDisplayName(wedding.partner_one_name, wedding.partner_two_name)
    : "Novo casamento"

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-8">
      <div className="flex items-center gap-3">
        <MobileSidebar />
        <div>
          <p className="text-sm font-medium">{coupleName}</p>
          <div className="mt-0.5">
            {wedding ? (
              <StatusBadge status={wedding.status} />
            ) : (
              <span className="text-xs text-muted-foreground">Sem site ainda</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {wedding ? (
          <Link
            href={`/w/${wedding.slug}`}
            target="_blank"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden sm:inline-flex")}
          >
            Visualizar site
            <ExternalLink className="size-3.5" />
          </Link>
        ) : null}
        <UserMenu profile={profile} />
      </div>
    </header>
  )
}
