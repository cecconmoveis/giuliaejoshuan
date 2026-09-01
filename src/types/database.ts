export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type WeddingStatus = "draft" | "published"
export type GuestStatus = "pending" | "confirmed" | "declined"
export type RsvpResponse = "confirmed" | "declined" | "pending"
export type ContributionStatus = "pending" | "completed" | "cancelled"
export type SectionType =
  | "hero"
  | "story"
  | "countdown"
  | "gallery"
  | "ceremony"
  | "party"
  | "map"
  | "rsvp"
  | "gifts"
  | "messages"
  | "accommodation"
  | "dress_code"
  | "custom"

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name?: string
          email: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      weddings: {
        Row: {
          id: string
          owner_id: string
          partner_one_name: string
          partner_two_name: string
          slug: string
          wedding_date: string | null
          ceremony_time: string | null
          ceremony_location: string | null
          party_location: string | null
          maps_url: string | null
          description: string | null
          cover_image: string | null
          status: WeddingStatus
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          partner_one_name: string
          partner_two_name: string
          slug: string
          wedding_date?: string | null
          ceremony_time?: string | null
          ceremony_location?: string | null
          party_location?: string | null
          maps_url?: string | null
          description?: string | null
          cover_image?: string | null
          status?: WeddingStatus
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          partner_one_name?: string
          partner_two_name?: string
          slug?: string
          wedding_date?: string | null
          ceremony_time?: string | null
          ceremony_location?: string | null
          party_location?: string | null
          maps_url?: string | null
          description?: string | null
          cover_image?: string | null
          status?: WeddingStatus
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      wedding_settings: {
        Row: {
          id: string
          wedding_id: string
          theme_id: string | null
          primary_color: string | null
          secondary_color: string | null
          font_family: string | null
          show_countdown: boolean
          show_gallery: boolean
          show_story: boolean
          show_rsvp: boolean
          show_gifts: boolean
          show_messages: boolean
          show_map: boolean
          show_music: boolean
          pix_key: string | null
          hero_kicker: string | null
          welcome_kicker: string | null
          welcome_title: string | null
          ceremony_kicker: string | null
          ceremony_title: string | null
          party_kicker: string | null
          party_title: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          theme_id?: string | null
          primary_color?: string | null
          secondary_color?: string | null
          font_family?: string | null
          show_countdown?: boolean
          show_gallery?: boolean
          show_story?: boolean
          show_rsvp?: boolean
          show_gifts?: boolean
          show_messages?: boolean
          show_map?: boolean
          show_music?: boolean
          pix_key?: string | null
          hero_kicker?: string | null
          welcome_kicker?: string | null
          welcome_title?: string | null
          ceremony_kicker?: string | null
          ceremony_title?: string | null
          party_kicker?: string | null
          party_title?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          theme_id?: string | null
          primary_color?: string | null
          secondary_color?: string | null
          font_family?: string | null
          show_countdown?: boolean
          show_gallery?: boolean
          show_story?: boolean
          show_rsvp?: boolean
          show_gifts?: boolean
          show_messages?: boolean
          show_map?: boolean
          show_music?: boolean
          pix_key?: string | null
          hero_kicker?: string | null
          welcome_kicker?: string | null
          welcome_title?: string | null
          ceremony_kicker?: string | null
          ceremony_title?: string | null
          party_kicker?: string | null
          party_title?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      themes: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          thumbnail_url: string | null
          preview_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          thumbnail_url?: string | null
          preview_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          thumbnail_url?: string | null
          preview_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      guests: {
        Row: {
          id: string
          wedding_id: string
          name: string
          email: string | null
          phone: string | null
          group_name: string | null
          status: GuestStatus
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          name: string
          email?: string | null
          phone?: string | null
          group_name?: string | null
          status?: GuestStatus
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          group_name?: string | null
          status?: GuestStatus
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      rsvp: {
        Row: {
          id: string
          wedding_id: string
          guest_id: string | null
          response: RsvpResponse
          message: string | null
          responded_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          guest_id?: string | null
          response?: RsvpResponse
          message?: string | null
          responded_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          guest_id?: string | null
          response?: RsvpResponse
          message?: string | null
          responded_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      photos: {
        Row: {
          id: string
          wedding_id: string
          storage_path: string
          url: string
          caption: string | null
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          storage_path: string
          url: string
          caption?: string | null
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          storage_path?: string
          url?: string
          caption?: string | null
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      gifts: {
        Row: {
          id: string
          wedding_id: string
          name: string
          description: string | null
          image_url: string | null
          checkout_url: string | null
          price: number | null
          quantity: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          name: string
          description?: string | null
          image_url?: string | null
          checkout_url?: string | null
          price?: number | null
          quantity?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          name?: string
          description?: string | null
          image_url?: string | null
          checkout_url?: string | null
          price?: number | null
          quantity?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      gift_contributions: {
        Row: {
          id: string
          gift_id: string
          guest_name: string
          guest_email: string | null
          amount: number
          status: ContributionStatus
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          gift_id: string
          guest_name: string
          guest_email?: string | null
          amount: number
          status?: ContributionStatus
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          gift_id?: string
          guest_name?: string
          guest_email?: string | null
          amount?: number
          status?: ContributionStatus
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_contributions_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "gifts"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          id: string
          wedding_id: string
          guest_name: string
          message: string
          is_approved: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          guest_name: string
          message: string
          is_approved?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          guest_name?: string
          message?: string
          is_approved?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      wedding_sections: {
        Row: {
          id: string
          wedding_id: string
          section_type: SectionType
          title: string | null
          content: string | null
          is_visible: boolean
          sort_order: number
          settings: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          wedding_id: string
          section_type: SectionType
          title?: string | null
          content?: string | null
          is_visible?: boolean
          sort_order?: number
          settings?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          wedding_id?: string
          section_type?: SectionType
          title?: string | null
          content?: string | null
          is_visible?: boolean
          sort_order?: number
          settings?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      is_wedding_owner: {
        Args: { p_wedding_id: string }
        Returns: boolean
      }
      can_view_wedding: {
        Args: { p_wedding_id: string }
        Returns: boolean
      }
      is_published_wedding: {
        Args: { p_wedding_id: string }
        Returns: boolean
      }
    }
    Enums: {
      wedding_status: WeddingStatus
      guest_status: GuestStatus
      rsvp_response: RsvpResponse
      contribution_status: ContributionStatus
    }
    CompositeTypes: Record<string, never>
  }
}
