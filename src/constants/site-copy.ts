export const DEFAULT_SITE_COPY = {
  heroKicker: "Nosso casamento",
  welcomeKicker: "Boas-vindas",
  welcomeTitle: "É uma alegria ter vocês com a gente",
  ceremonyKicker: "Cerimônia",
  ceremonyTitle: "O início do nosso sim",
  partyKicker: "Festa",
  partyTitle: "A celebração",
} as const

export function resolveSiteCopy(settings: {
  hero_kicker?: string | null
  welcome_kicker?: string | null
  welcome_title?: string | null
  ceremony_kicker?: string | null
  ceremony_title?: string | null
  party_kicker?: string | null
  party_title?: string | null
} | null) {
  return {
    heroKicker: settings?.hero_kicker?.trim() || DEFAULT_SITE_COPY.heroKicker,
    welcomeKicker:
      settings?.welcome_kicker?.trim() || DEFAULT_SITE_COPY.welcomeKicker,
    welcomeTitle:
      settings?.welcome_title?.trim() || DEFAULT_SITE_COPY.welcomeTitle,
    ceremonyKicker:
      settings?.ceremony_kicker?.trim() || DEFAULT_SITE_COPY.ceremonyKicker,
    ceremonyTitle:
      settings?.ceremony_title?.trim() || DEFAULT_SITE_COPY.ceremonyTitle,
    partyKicker: settings?.party_kicker?.trim() || DEFAULT_SITE_COPY.partyKicker,
    partyTitle: settings?.party_title?.trim() || DEFAULT_SITE_COPY.partyTitle,
  }
}
