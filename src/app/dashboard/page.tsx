import Link from "next/link"
import { getDashboardContext } from "@/lib/auth/dashboard"
import { buildChecklist, getDashboardOverview } from "@/services/weddings"
import { OverviewCards } from "@/components/dashboard/overview-cards"
import { SiteChecklist } from "@/components/dashboard/checklist"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default async function DashboardPage() {
  const { supabase, wedding } = await getDashboardContext()
  const overview = await getDashboardOverview(supabase, wedding)
  const checklist = buildChecklist(
    overview.wedding,
    overview.settings,
    overview.guestsCount
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-3xl">Visão geral</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Acompanhe o andamento do site do casamento.
          </p>
        </div>
        {!wedding ? (
          <Link href="/dashboard/site" className={cn(buttonVariants(), "h-9 px-4")}>
            Criar meu casamento
          </Link>
        ) : null}
      </div>
      <OverviewCards overview={overview} />
      <SiteChecklist items={checklist} />
    </div>
  )
}
