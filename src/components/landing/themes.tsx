import { Container } from "@/components/shared/container"
import { themeVisuals } from "@/constants/themes"

export function ThemesPreview() {
  return (
    <section id="temas" className="py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">Temas</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">Três direções visuais para começar</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Cada tema pode ser personalizado depois com cores, fontes e seções.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {themeVisuals.map((theme) => (
            <article key={theme.slug} className="overflow-hidden rounded-2xl ring-1 ring-foreground/10">
              <div className={`flex h-56 flex-col items-center justify-center ${theme.previewClass}`}>
                <span className="text-[10px] tracking-[0.3em] uppercase">Casamento</span>
                <span className="font-heading mt-3 text-3xl">Ana & Pedro</span>
                <span className="mt-3 h-px w-16" style={{ backgroundColor: theme.accent }} />
                <span className="mt-3 text-xs tracking-[0.16em] uppercase">12 · 12 · 2026</span>
              </div>
              <div className="bg-card px-6 py-5">
                <h3 className="font-heading text-xl">{theme.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{theme.style}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
