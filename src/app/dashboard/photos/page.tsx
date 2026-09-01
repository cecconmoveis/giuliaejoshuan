import { getDashboardContext } from "@/lib/auth/dashboard"
import { listPhotos } from "@/services/photos"
import { CoverManager } from "@/components/dashboard/photos/cover-manager"
import { GalleryManager } from "@/components/dashboard/photos/gallery-manager"
import { EmptyState } from "@/components/shared/empty-state"

export default async function PhotosPage() {
  const { supabase, wedding } = await getDashboardContext()

  if (!wedding) {
    return (
      <EmptyState
        title="Crie o casamento primeiro"
        description="A galeria fica disponível depois de criar o site do casal."
      />
    )
  }

  const photos = await listPhotos(supabase, wedding.id)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl">Fotos</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {photos.length} {photos.length === 1 ? "foto" : "fotos"} na galeria.
        </p>
      </div>
      <CoverManager weddingId={wedding.id} coverImage={wedding.cover_image} />
      <GalleryManager weddingId={wedding.id} photos={photos} />
    </div>
  )
}
