import { getDashboardContext } from "@/lib/auth/dashboard"
import { listPhotos } from "@/services/photos"
import { ModulePlaceholder } from "@/components/dashboard/module-placeholder"

export default async function PhotosPage() {
  const { supabase, wedding } = await getDashboardContext()
  const photos = wedding ? await listPhotos(supabase, wedding.id) : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Fotos</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {photos.length} fotos. O bucket wedding-photos já está preparado.
        </p>
      </div>
      <ModulePlaceholder
        title="Galeria em construção"
        description="O upload avançado será implementado depois. Storage, tabela photos e políticas de acesso já existem."
      />
    </div>
  )
}
