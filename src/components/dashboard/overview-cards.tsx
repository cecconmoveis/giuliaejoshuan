import Link from "next/link"
import { Gift, Heart, Mail, Globe, Users } from "lucide-react"
import type { DashboardOverview } from "@/types"
import { formatCurrency } from "@/lib/format"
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
      title: "Convidados",
      value: `${overview.guestsCount} convidados`,
      icon: Users,
      href: "/dashboard/guests",
    },
    {
      title: "Confirmações",
      value: `${overview.confirmedCount} confirmados`,
      icon: Heart,
      href: "/dashboard/rsvp",
    },
    {
      title: "Presentes",
      value: formatCurrency(overview.giftsTotal),
      icon: Gift,
      href: "/dashboard/gifts",
    },
    {
      title: "Mensagens",
      value: `${overview.messagesCount} mensagens`,
      icon: Mail,
      href: "/dashboard/messages",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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
