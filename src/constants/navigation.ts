import {
  Gift,
  ImageIcon,
  LayoutDashboard,
  Palette,
  Settings,
  SlidersHorizontal,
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
  { title: "Fotos", href: "/dashboard/photos", icon: ImageIcon },
  { title: "Lista de presentes", href: "/dashboard/gifts", icon: Gift },
  { title: "Configurações", href: "/dashboard/settings", icon: Settings },
]
