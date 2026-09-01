const ALLOWED_HOSTS = new Set([
  "google.com",
  "www.google.com",
  "maps.google.com",
  "maps.app.goo.gl",
  "goo.gl",
  "google.com.br",
  "www.google.com.br",
])

const SHORT_HOSTS = new Set(["maps.app.goo.gl", "goo.gl"])

export function extractGoogleMapsInput(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) {
    return ""
  }

  if (trimmed.includes("<iframe")) {
    const match = trimmed.match(/src=["']([^"']+)["']/i)
    if (match?.[1]) {
      return match[1].trim()
    }
  }

  return trimmed
}

export function isAllowedGoogleMapsHost(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== "https:") {
      return false
    }

    const host = parsed.hostname.toLowerCase()
    if (SHORT_HOSTS.has(host) || host === "maps.google.com") {
      return true
    }

    if (!ALLOWED_HOSTS.has(host) && !host.endsWith(".google.com")) {
      return false
    }

    return parsed.pathname.startsWith("/maps")
  } catch {
    return false
  }
}

export function isShortMapsLink(url: string): boolean {
  try {
    return SHORT_HOSTS.has(new URL(url).hostname.toLowerCase())
  } catch {
    return false
  }
}

export function extractPlaceName(url: string): string | null {
  try {
    const placeMatch = new URL(url).pathname.match(/\/place\/([^/]+)/)
    if (!placeMatch?.[1] || placeMatch[1].startsWith("@")) {
      return null
    }
    return decodeURIComponent(placeMatch[1].replace(/\+/g, " ")).replace(/,/g, ", ")
  } catch {
    return null
  }
}

export function extractCoordinates(url: string): { lat: string; lng: string } | null {
  const placeCoords = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)
  if (placeCoords) {
    return { lat: placeCoords[1], lng: placeCoords[2] }
  }

  const atCoords = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
  if (atCoords) {
    return { lat: atCoords[1], lng: atCoords[2] }
  }

  return null
}

function extractCustomMapId(url: string): string | null {
  try {
    const parsed = new URL(url)
    const mid = parsed.searchParams.get("mid")
    if (mid) {
      return mid
    }
    const pathMatch = parsed.pathname.match(
      /\/maps\/d\/(?:embed|viewer|edit)\/([a-zA-Z0-9_-]+)/
    )
    return pathMatch?.[1] ?? null
  } catch {
    return null
  }
}

export function embedFromResolvedMapsUrl(url: string): string | null {
  if (!isAllowedGoogleMapsHost(url) || isShortMapsLink(url)) {
    return null
  }

  if (url.includes("/maps/embed")) {
    return url
  }

  const customMapId = extractCustomMapId(url)
  if (customMapId) {
    return `https://www.google.com/maps/d/embed?mid=${encodeURIComponent(customMapId)}`
  }

  const coords = extractCoordinates(url)
  if (coords) {
    return mapsEmbedFromQuery(`${coords.lat},${coords.lng}`)
  }

  const placeName = extractPlaceName(url)
  if (placeName) {
    return mapsEmbedFromQuery(placeName)
  }

  try {
    const parsed = new URL(url)
    const query =
      parsed.searchParams.get("q") ||
      parsed.searchParams.get("query") ||
      parsed.searchParams.get("destination")
    if (query && !isShortMapsLink(query)) {
      return mapsEmbedFromQuery(query)
    }
  } catch {
    return null
  }

  return null
}

export function mapsEmbedFromQuery(query: string): string {
  const pbQuery = encodeURIComponent(query.trim())
    .replace(/%20/g, "+")
    .replace(/%2C/gi, ",")

  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${pbQuery}!6i17!3m1!1spt-BR!5m1!1spt-BR`
}
