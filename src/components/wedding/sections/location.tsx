import type { WeddingWithRelations } from "@/types"
import { mapsEmbedFromQuery } from "@/lib/maps/google-embed"
import { resolveGoogleMapsEmbed } from "@/lib/maps/google-embed-server"

export async function LocationSection({
  wedding,
}: {
  wedding: WeddingWithRelations
}) {
  const maps = await resolveGoogleMapsEmbed(wedding.maps_url)
  const fallbackQuery = wedding.ceremony_location || wedding.party_location || null
  const embedUrl = maps?.embedUrl ?? (fallbackQuery ? mapsEmbedFromQuery(fallbackQuery) : null)
  const addresses = [
    wedding.ceremony_location,
    wedding.party_location,
    maps?.placeName,
  ].filter(
    (value, index, list): value is string =>
      Boolean(value) && list.indexOf(value) === index
  )

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Localização</p>
        <h2 className="font-heading mt-4 text-3xl">Como chegar</h2>
        {addresses.length > 0 ? (
          <div className="mt-6 space-y-1 text-sm leading-relaxed opacity-80">
            {addresses.map((address) => (
              <p key={address}>{address}</p>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm leading-relaxed opacity-80">
            O endereço será confirmado em breve.
          </p>
        )}
        {embedUrl ? (
          <div className="mt-8 overflow-hidden rounded-2xl border border-current/10">
            <iframe
              src={embedUrl}
              title={maps?.placeName || "Mapa de como chegar"}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="mt-8 h-48 rounded-2xl border border-current/10 bg-black/5" />
        )}
        {wedding.maps_url ? (
          <p className="mt-4 text-xs opacity-70">
            <a
              href={wedding.maps_url}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Abrir no Google Maps
            </a>
          </p>
        ) : null}
      </div>
    </section>
  )
}
