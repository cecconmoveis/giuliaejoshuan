import https from "node:https"
import {
  embedFromResolvedMapsUrl,
  extractGoogleMapsInput,
  extractPlaceName,
  isAllowedGoogleMapsHost,
  isShortMapsLink,
} from "@/lib/maps/google-embed"

const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"

function requestRedirect(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const parsed = new URL(url)
    const req = https.request(
      {
        hostname: parsed.hostname,
        path: `${parsed.pathname}${parsed.search}`,
        method: "GET",
        headers: { "user-agent": BROWSER_UA, accept: "text/html" },
      },
      (response) => {
        response.resume()
        const location = response.headers.location
        if (!location) {
          resolve(null)
          return
        }
        resolve(new URL(location, url).toString())
      }
    )

    req.on("error", () => resolve(null))
    req.setTimeout(8000, () => {
      req.destroy()
      resolve(null)
    })
    req.end()
  })
}

async function followMapsRedirect(url: string): Promise<string | null> {
  let current = url

  for (let attempt = 0; attempt < 8; attempt += 1) {
    if (!isShortMapsLink(current) && isAllowedGoogleMapsHost(current)) {
      return current
    }

    const nextUrl = await requestRedirect(current)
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
  if (!isAllowedGoogleMapsHost(normalized)) {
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
