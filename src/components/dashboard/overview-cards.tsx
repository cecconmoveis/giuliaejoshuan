import Link from "next/link"
import { Gift, Globe } from "lucide-react"
import type { DashboardOverview } from "@/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function OverviewCards({ overview }: { overview: DashboardOverview }) {
  const cards = [
    {
      title: "Site",
      value: overview.wedding?.status === "published" ? "Publicado" : "Rascunho",
      icon: Globe,
      href: "/dashboard/site",
    },
    {
      title: "Presentes",
      value:
        overview.giftsCount === 1
          ? "1 item"
          : `${overview.giftsCount} itens`,
      icon: Gift,
      href: "/dashboard/gifts",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((card) => (
        <Link key={card.title} href={card.href}>
          <Card className="h-full transition-colors hover:bg-muted/40">
            <CardHeader>
              <CardDescription className="flex items-center gap-2">
                <card.icon className="size-3.5" />
                {card.title}
              </CardDescription>
              <CardTitle className="text-lg">{card.value}</CardTitle>
            </CardHeader>
            <CardContent />
          </Card>
        </Link>
      ))}
    </div>
  )
}
