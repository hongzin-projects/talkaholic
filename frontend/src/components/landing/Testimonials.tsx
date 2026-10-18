import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "We switched our team of 12 to Talkaholic and haven't looked back. It's fast, simple, and the Google auth means no onboarding friction.",
    name: "Sarah Chen",
    role: "Engineering Lead, Oasis",
    initials: "SC",
    color: "bg-blue-500/20 text-blue-600",
  },
  {
    quote:
      "Finally, a chat app that's both powerful and free. The real-time performance is incredible — messages appear before I finish typing.",
    name: "Marcus Rivera",
    role: "Open-source contributor",
    initials: "MR",
    color: "bg-green-500/20 text-green-600",
  },
  {
    quote:
      "I love how minimal it is. No bloated features, no distracting UI — just conversations that feel instant. Exactly what I needed.",
    name: "Priya Patel",
    role: "Product Designer, Lumen",
    initials: "PP",
    color: "bg-purple-500/20 text-purple-600",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by teams and individuals
          </h2>
          <p className="mt-3 text-muted-foreground">
            Here's what people are saying about Talkaholic.
          </p>
        </div>

        <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardContent className="flex-1">
                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                  “{t.quote}”
                </blockquote>
              </CardContent>
              <CardFooter className="gap-3">
                <div
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full text-xs font-semibold",
                    t.color,
                  )}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t.role}
                  </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
