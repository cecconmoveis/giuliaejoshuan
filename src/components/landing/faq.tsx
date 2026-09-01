import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Container } from "@/components/shared/container"

const faqs = [
  {
    question: "Preciso saber programar?",
    answer: "Não. O casal cria e publica o site pelo dashboard, sem código.",
  },
  {
    question: "Quem visita o site precisa criar conta?",
    answer: "Não. O site público é aberto. Conta é apenas para o casal administrar.",
  },
  {
    question: "Posso ter um endereço personalizado?",
    answer: "Nesta versão o endereço é /w/seu-slug. Domínio próprio entra em uma fase seguinte.",
  },
  {
    question: "Há lista de presentes com pagamento?",
    answer:
      "Sim. Cada presente pode ter um link de pagamento. O convidado abre esse link e conclui o presente fora do site.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="py-24">
      <Container className="max-w-3xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">FAQ</p>
          <h2 className="font-heading mt-3 text-3xl sm:text-4xl">Perguntas frequentes</h2>
        </div>
        <Accordion className="mt-10">
          {faqs.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger className="text-base">{item.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}
