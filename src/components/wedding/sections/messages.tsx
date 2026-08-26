import type { WeddingWithRelations } from "@/types"

export function MessagesSection({ wedding }: { wedding: WeddingWithRelations }) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase opacity-70">Recados</p>
        <h2 className="font-heading mt-4 text-3xl">Mural de mensagens</h2>
        {wedding.messages.length === 0 ? (
          <p className="mt-6 text-sm leading-relaxed opacity-80">
            As mensagens dos convidados aparecerão aqui após a moderação do casal.
          </p>
        ) : (
          <ul className="mt-8 space-y-4 text-left">
            {wedding.messages.map((message) => (
              <li key={message.id} className="rounded-2xl border border-current/10 px-5 py-4">
                <p className="text-sm leading-relaxed">{message.message}</p>
                <p className="mt-2 text-xs tracking-[0.14em] uppercase opacity-60">
                  {message.guest_name}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
