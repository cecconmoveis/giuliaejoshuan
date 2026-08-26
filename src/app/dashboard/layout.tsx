import { DashboardNav } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { getDashboardContext } from "@/lib/auth/dashboard"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { profile, wedding } = await getDashboardContext()

  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[16.5rem_1fr]">
      <aside className="hidden border-r border-sidebar-border bg-sidebar md:block">
        <DashboardNav />
      </aside>
      <div className="flex min-h-screen flex-col">
        <DashboardHeader wedding={wedding} profile={profile} />
        <div className="flex-1 px-4 py-8 md:px-8">{children}</div>
      </div>
    </div>
  )
}
