import { z } from "zod"

const checkoutUrlSchema = z
  .string()
  .trim()
  .max(2000, "O link deve ter no máximo 2000 caracteres")
  .optional()
  .nullable()
  .transform((value) => (value ? value : null))
  .refine(
    (value) => value === null || /^https?:\/\/.+/i.test(value),
    "Cole um link que comece com http:// ou https://"
  )

export const giftSchema = z.object({
  weddingId: z.string().uuid(),
  name: z
    .string()
    .trim()
    .min(2, "Informe o nome do presente")
    .max(120, "O nome deve ter no máximo 120 caracteres"),
  description: z
    .string()
    .trim()
    .max(500, "A descrição deve ter no máximo 500 caracteres")
    .optional()
    .nullable(),
  price: z.coerce
    .number()
    .positive("Informe um preço maior que zero")
    .max(999999.99, "Preço acima do limite"),
  quantity: z.coerce
    .number()
    .int("A quantidade deve ser um número inteiro")
    .min(1, "Informe pelo menos 1 unidade")
    .max(9999, "Quantidade acima do limite"),
  checkoutUrl: checkoutUrlSchema,
  imageUrl: z.string().url().optional().nullable(),
  isActive: z.boolean().optional(),
})

export const updateGiftSchema = giftSchema.extend({
  giftId: z.string().uuid(),
})

export const pixKeySchema = z.object({
  weddingId: z.string().uuid(),
  pixKey: z
    .string()
    .trim()
    .max(120, "A chave PIX deve ter no máximo 120 caracteres")
    .transform((value) => (value ? value : null)),
})

export const confirmGiftSchema = z.object({
  giftId: z.string().uuid(),
  guestName: z
    .string()
    .trim()
    .min(2, "Informe o nome de quem deu o presente")
    .max(80, "O nome deve ter no máximo 80 caracteres"),
})

export type GiftInput = z.infer<typeof giftSchema>
export type UpdateGiftInput = z.infer<typeof updateGiftSchema>
export type ConfirmGiftInput = z.infer<typeof confirmGiftSchema>
