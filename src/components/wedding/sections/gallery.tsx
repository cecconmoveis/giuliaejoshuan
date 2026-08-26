import type { WeddingWithRelations } from "@/types"

export function GallerySection({ wedding }: { wedding: WeddingWithRelations }) {
  const photos = wedding.photos

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Galeria</p>
        <h2 className="font-heading mt-4 text-3xl">Nossos momentos</h2>
        {photos.length === 0 ? (
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="aspect-[3/4] rounded-2xl bg-black/5" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {photos.map((photo) => (
              <figure key={photo.id} className="overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.caption || "Foto do casal"}
                  className="aspect-[3/4] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
