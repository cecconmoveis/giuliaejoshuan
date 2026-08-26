export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function coupleSlug(partnerOne: string, partnerTwo: string): string {
  const first = slugify(partnerOne) || "noivo"
  const second = slugify(partnerTwo) || "noiva"
  return `${first}-e-${second}`
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}
