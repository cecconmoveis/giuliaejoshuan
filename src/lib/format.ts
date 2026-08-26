import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return "Data a definir"
  }

  try {
    return format(parseISO(value), "d 'de' MMMM 'de' yyyy", { locale: ptBR })
  } catch {
    return value
  }
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function coupleDisplayName(
  partnerOne: string,
  partnerTwo: string
): string {
  return `${partnerOne} & ${partnerTwo}`
}
