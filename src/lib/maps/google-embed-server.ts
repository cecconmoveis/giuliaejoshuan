import https from "node:https"
import {
  embedFromResolvedMapsUrl,
  extractGoogleMapsInput,
  extractPlaceName,
  isAllowedGoogleMapsHost,
  isShortMapsLink,
} from "@/lib/maps/google-embed"

// Chrome UA receives a JS app (200) with no Location. Crawler UAs still get 302.
const CRAWLER_UA = "curl/8.4.0"

type MapsHttpResult = {
  location: string | null
  body: string
}

function isConsentHost(url: string): boolean {
  try {
    return new URL(url).hostname.toLowerCase().includes("consent.google")
  } catch {
    return false
  }
}

function extractConsentContinue(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (!parsed.hostname.toLowerCase().includes("consent.google")) {
      return null
    }
    return parsed.searchParams.get("continue")
  } catch {
    return null
  }
}

function extractMapsUrlFromHtml(html: string): string | null {
  const match = html.match(
    /https:\/\/(?:www\.)?google\.[a-z.]+\/maps\/(?:place|search|dir)\/[^"'\\\s<>]+/i
  )
  return match?.[0]?.replace(/&amp;/g, "&") ?? null
}

function requestMapsUrl(url: string): Promise<MapsHttpResult> {
  return new Promise((resolve) => {
    const parsed = new URL(url)
    const req = https.request(
      {
        hostname: parsed.hostname,
        path: `${parsed.pathname}${parsed.search}`,
        method: "GET",
        headers: {
          "user-agent": CRAWLER_UA,
          accept: "text/html,*/*",
          "accept-language": "pt-BR,pt;q=0.9",
        },
      },
      (response) => {
        const chunks: Buffer[] = []
        response.on("data", (chunk: Buffer) => {
          if (chunks.reduce((sum, part) => sum + part.length, 0) < 64_000) {
            chunks.push(chunk)
          }
        })
        response.on("end", () => {
          const location = response.headers.location
          resolve({
            location: location ? new URL(location, url).toString() : null,
            body: Buffer.concat(chunks).toString("utf8"),
          })
        })
      }
    )

    req.on("error", () => resolve({ location: null, body: "" }))
    req.setTimeout(8000, () => {
      req.destroy()
      resolve({ location: null, body: "" })
    })
    req.end()
  })
}

async function followMapsRedirect(url: string): Promise<string | null> {
  let current = url

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const consentContinue = extractConsentContinue(current)
    if (consentContinue) {
      current = consentContinue
      continue
    }

    if (!isShortMapsLink(current) && isAllowedGoogleMapsHost(current)) {
      return current
    }

    if (
      !isShortMapsLink(current) &&
      !isConsentHost(current) &&
      !isAllowedGoogleMapsHost(current)
    ) {
      return null
    }

    const result = await requestMapsUrl(current)
    const nextUrl = result.location ?? extractMapsUrlFromHtml(result.body)
    if (!nextUrl) {
      return null
    }
    current = nextUrl
  }

  if (!isShortMapsLink(current) && isAllowedGoogleMapsHost(current)) {
    return current
  }

  return null
}

export type GoogleMapsEmbed = {
  embedUrl: string
  placeName: string | null
  canonicalUrl: string
}

export async function canonicalizeGoogleMapsUrl(
  url: string
): Promise<string | null> {
  const normalized = extractGoogleMapsInput(url)
  if (!isAllowedGoogleMapsHost(normalized) && !isShortMapsLink(normalized)) {
    return null
  }

  if (!isShortMapsLink(normalized)) {
    return normalized
  }

  return followMapsRedirect(normalized)
}

export async function resolveGoogleMapsEmbed(
  url: string | null | undefined
): Promise<GoogleMapsEmbed | null> {
  if (!url) {
    return null
  }

  const canonical = await canonicalizeGoogleMapsUrl(url)
  if (!canonical) {
    return null
  }

  const embedUrl = embedFromResolvedMapsUrl(canonical)
  if (!embedUrl) {
    return null
  }

  return {
    embedUrl,
    placeName: extractPlaceName(canonical),
    canonicalUrl: canonical,
  }
}
