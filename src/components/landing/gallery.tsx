import { Container } from "@/components/shared/container"

export function GalleryHighlight() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">Galeria</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">Um espaço para as fotos do casal</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Upload, ordenação e legendas entram nas próximas fases. A estrutura de storage já está pronta.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {["Ensaio", "Pedido", "Família", "Save the date"].map((label, index) => (
            <div
              key={label}
              className="flex aspect-[3/4] items-end rounded-2xl bg-secondary p-4"
              style={{ opacity: 1 - index * 0.08 }}
            >
              <span className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
