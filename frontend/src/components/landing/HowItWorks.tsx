import { Hash, LogIn, Users } from "lucide-react"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const steps = [
  {
    step: "01",
    icon: LogIn,
    title: "Sign in with Google",
    description:
      "Use your Google account to get in — no new password to create or remember.",
  },
  {
    step: "02",
    icon: Users,
    title: "Join or create a server",
    description:
      "Set up a space for your team, friends, or community and invite your people.",
  },
  {
    step: "03",
    icon: Hash,
    title: "Pick a channel and talk",
    description:
      "Jump into a text or voice channel and start the conversation.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From zero to chatting in three steps
          </h2>
          <p className="mt-3 text-muted-foreground">
            No setup marathons. Sign in, find your space, and start the
            conversation.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.step}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <step.icon className="size-5" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {step.step}
                    </span>
                  </div>
                  <CardTitle className="mt-4">{step.title}</CardTitle>
                  <CardDescription className="mt-1.5 leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
