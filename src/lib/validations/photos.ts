import { z } from "zod"

export const photoCaptionSchema = z
  .string()
  .trim()
  .max(160, "A legenda deve ter no máximo 160 caracteres")
  .optional()

export const createPhotoRecordSchema = z.object({
  weddingId: z.string().uuid(),
  storagePath: z.string().min(1),
  url: z.string().url(),
  caption: photoCaptionSchema,
  sortOrder: z.number().int().min(0).optional(),
})

export const updatePhotoCaptionSchema = z.object({
  photoId: z.string().uuid(),
  caption: z.string().trim().max(160).nullable(),
})
