import { z } from "zod"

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
  description: z.string().optional(),
})

export const updateWeddingSchema = createWeddingSchema.partial().extend({
  ceremony_time: z.string().optional(),
  cover_image: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
})

export const weddingSettingsSchema = z.object({
  theme_id: z.string().uuid().optional().nullable(),
  primary_color: z.string().optional().nullable(),
  secondary_color: z.string().optional().nullable(),
  font_family: z.string().optional().nullable(),
  show_countdown: z.boolean().optional(),
  show_gallery: z.boolean().optional(),
  show_story: z.boolean().optional(),
  show_rsvp: z.boolean().optional(),
  show_gifts: z.boolean().optional(),
  show_messages: z.boolean().optional(),
  show_map: z.boolean().optional(),
  show_music: z.boolean().optional(),
})

export type CreateWeddingInput = z.infer<typeof createWeddingSchema>
export type UpdateWeddingInput = z.infer<typeof updateWeddingSchema>
export type WeddingSettingsInput = z.infer<typeof weddingSettingsSchema>
