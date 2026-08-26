export const THEME_SLUGS = ["grace", "black-tie", "garden"] as const

export type ThemeSlug = (typeof THEME_SLUGS)[number]

export interface ThemeVisual {
  slug: ThemeSlug
  label: string
  style: string
  previewClass: string
  accent: string
}

export const themeVisuals: ThemeVisual[] = [
  {
    slug: "grace",
    label: "Grace",
    style: "Romântico · Floral · Elegante",
    previewClass: "bg-[#f6efe6] text-[#4a3b32]",
    accent: "#c4a484",
  },
  {
    slug: "black-tie",
    label: "Black Tie",
    style: "Luxuoso · Minimalista · Sofisticado",
    previewClass: "bg-[#111111] text-[#f3e6c8]",
    accent: "#d4c4a0",
  },
  {
    slug: "garden",
    label: "Garden",
    style: "Natural · Leve · Floral",
    previewClass: "bg-[#eef3ea] text-[#2f3d2c]",
    accent: "#6b8f71",
  },
]
