import type { Database } from "@/types/database"

export type Profile = Database["public"]["Tables"]["profiles"]["Row"]
export type Wedding = Database["public"]["Tables"]["weddings"]["Row"]
export type WeddingInsert = Database["public"]["Tables"]["weddings"]["Insert"]
export type WeddingUpdate = Database["public"]["Tables"]["weddings"]["Update"]
export type WeddingSettings = Database["public"]["Tables"]["wedding_settings"]["Row"]
export type WeddingSettingsUpdate =
  Database["public"]["Tables"]["wedding_settings"]["Update"]
export type Theme = Database["public"]["Tables"]["themes"]["Row"]
export type Photo = Database["public"]["Tables"]["photos"]["Row"]
export type Gift = Database["public"]["Tables"]["gifts"]["Row"]
export type GiftContribution =
  Database["public"]["Tables"]["gift_contributions"]["Row"]

export type GiftConfirmation = {
  id: string
  guest_name: string
  gift_id: string
  gift_name: string
  created_at: string
}

export type WeddingSection =
  Database["public"]["Tables"]["wedding_sections"]["Row"]

export type {
  WeddingStatus,
  ContributionStatus,
  SectionType,
  Json,
} from "@/types/database"

export interface WeddingWithRelations extends Wedding {
  settings: WeddingSettings | null
  theme: Theme | null
  sections: WeddingSection[]
  photos: Photo[]
  gifts: Gift[]
}

export interface DashboardOverview {
  wedding: Wedding | null
  settings: WeddingSettings | null
  theme: Theme | null
  giftsCount: number
}

export interface ChecklistItem {
  id: string
  label: string
  done: boolean
  href: string
}
