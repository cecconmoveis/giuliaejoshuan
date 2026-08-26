import {
  Gift,
  Heart,
  ImageIcon,
  LayoutDashboard,
  Mail,
  Palette,
  Settings,
  SlidersHorizontal,
  Users,
  Globe,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
}

export const dashboardNav: NavItem[] = [
  { title: "Visão geral", href: "/dashboard", icon: LayoutDashboard },
  { title: "Meu site", href: "/dashboard/site", icon: Globe },
  { title: "Personalização", href: "/dashboard/customize", icon: SlidersHorizontal },
  { title: "Temas", href: "/dashboard/theme", icon: Palette },
  { title: "Convidados", href: "/dashboard/guests", icon: Users },
  { title: "Confirmações", href: "/dashboard/rsvp", icon: Heart },
  { title: "Fotos", href: "/dashboard/photos", icon: ImageIcon },
  { title: "Lista de presentes", href: "/dashboard/gifts", icon: Gift },
  { title: "Mural de recados", href: "/dashboard/messages", icon: Mail },
  { title: "Configurações", href: "/dashboard/settings", icon: Settings },
]
