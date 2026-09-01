import { z } from "zod"
import {
  extractGoogleMapsInput,
  isAllowedGoogleMapsHost,
} from "@/lib/maps/google-embed"

const mapsUrlSchema = z
  .string()
  .trim()
  .transform((value) => extractGoogleMapsInput(value))
  .refine(
    (value) => value === "" || isAllowedGoogleMapsHost(value),
    "Cole um link do Google Maps (Compartilhar ou Incorporar mapa)"
  )
  .optional()

export const createWeddingSchema = z.object({
  partner_one_name: z.string().min(2, "Informe o nome do primeiro noivo(a)"),
  partner_two_name: z.string().min(2, "Informe o nome do segundo noivo(a)"),
  slug: z
    .string()
    .min(3, "O endereço deve ter pelo menos 3 caracteres")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use apenas letras minúsculas, números e hífens"
    ),
  wedding_date: z.string().optional(),
  ceremony_location: z.string().optional(),
  party_location: z.string().optional(),
  maps_url: mapsUrlSchema,
  description: z.string().optional(),
})

export const updateWeddingSchema = createWeddingSchema.partial().extend({
  ceremony_time: z.string().optional(),
  cover_image: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
})

export const storySectionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Informe um título")
    .max(80, "O título deve ter no máximo 80 caracteres"),
  content: z
    .string()
    .trim()
    .max(4000, "A história deve ter no máximo 4000 caracteres"),
})

export const weddingSettingsSchema = z.object({
  theme_id: z.string().uuid().optional().nullable(),
  primary_color: z.string().optional().nullable(),
  secondary_color: z.string().optional().nullable(),
  font_family: z.string().optional().nullable(),
  show_countdown: z.boolean().optional(),
  show_gallery: z.boolean().optional(),
  show_story: z.boolean().optional(),
  show_gifts: z.boolean().optional(),
  show_map: z.boolean().optional(),
  show_music: z.boolean().optional(),
})

const kickerSchema = z
  .string()
  .trim()
  .max(80, "O rótulo deve ter no máximo 80 caracteres")
  .transform((value) => (value ? value : null))

const headingSchema = z
  .string()
  .trim()
  .max(120, "O título deve ter no máximo 120 caracteres")
  .transform((value) => (value ? value : null))

export const siteCopySchema = z.object({
  hero_kicker: kickerSchema,
  welcome_kicker: kickerSchema,
  welcome_title: headingSchema,
  ceremony_kicker: kickerSchema,
  ceremony_title: headingSchema,
  party_kicker: kickerSchema,
  party_title: headingSchema,
})

export type CreateWeddingInput = z.infer<typeof createWeddingSchema>
export type UpdateWeddingInput = z.infer<typeof updateWeddingSchema>
export type StorySectionInput = z.infer<typeof storySectionSchema>
export type WeddingSettingsInput = z.infer<typeof weddingSettingsSchema>
export type SiteCopyInput = z.infer<typeof siteCopySchema>
