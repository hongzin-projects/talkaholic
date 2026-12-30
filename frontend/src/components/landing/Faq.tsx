import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is Talkaholic?",
    answer:
      "Talkaholic is a focused chat app for teams, friends, and communities. It organizes conversations into servers and channels so you can talk without the clutter.",
  },
  {
    question: "How do I sign in?",
    answer:
      "Sign-in uses your Google account. There is no separate password to create or remember.",
  },
  {
    question: "Is Talkaholic free?",
    answer:
      "Yes. Talkaholic is free to use and built to stay simple — no hidden tiers or credit card required.",
  },
  {
    question: "Can I self-host it?",
    answer:
      "Yes. Talkaholic is open source and can be self-hosted, so your conversations stay under your own control.",
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-y border-border/40 bg-muted/20"
    >
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-3 text-muted-foreground">
            A few things worth knowing before you jump in.
          </p>
        </div>

        <Accordion className="mt-10">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
