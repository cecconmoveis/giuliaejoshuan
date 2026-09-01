import Image from "next/image"
import type { WeddingWithRelations } from "@/types"

export function GallerySection({ wedding }: { wedding: WeddingWithRelations }) {
  const photos = wedding.photos

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Galeria</p>
        <h2 className="font-heading mt-4 text-3xl">Nossos momentos</h2>
        {photos.length === 0 ? (
          <p className="mt-6 text-sm leading-relaxed opacity-80">
            As fotos do casal aparecerão aqui em breve.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {photos.map((photo) => (
              <figure key={photo.id} className="overflow-hidden rounded-2xl">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={photo.url}
                    alt={photo.caption || "Foto do casal"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
                {photo.caption ? (
                  <figcaption className="px-2 py-3 text-xs opacity-70">
                    {photo.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
