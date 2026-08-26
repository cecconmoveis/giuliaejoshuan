export function RsvpSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-md text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">RSVP</p>
        <h2 className="font-heading mt-4 text-3xl">Confirme sua presença</h2>
        <p className="mt-4 text-sm leading-relaxed opacity-80">
          O formulário completo de confirmação entra na próxima fase. A estrutura de convidados e RSVP já está pronta.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-current/15 px-4 py-3 text-sm">
            Confirmar
          </div>
          <div className="rounded-xl border border-current/15 px-4 py-3 text-sm">
            Recusar
          </div>
        </div>
      </div>
    </section>
  )
}
