import {
  MessageCircle,
  LogIn,
  Monitor,
  Lock,
  Send,
  Globe,
} from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Send,
    title: "Real-time messaging",
    description:
      "Powered by WebSockets with sub-100ms latency. Messages appear instantly — no polling, no delays.",
  },
  {
    icon: LogIn,
    title: "One-click sign-in",
    description:
      "Sign in with your Google account. No passwords to remember, no forms to fill out.",
  },
  {
    icon: Monitor,
    title: "Works everywhere",
    description:
      "Fully responsive design that works on desktop, tablet, and mobile. Chat on the go.",
  },
  {
    icon: Lock,
    title: "Privacy first",
    description:
      "Open-source and self-hostable. Your data stays under your control, end-to-end encrypted.",
  },
  {
    icon: Globe,
    title: "Always free",
    description:
      "No hidden tiers, no credit card required. Talkaholic is and always will be free to use.",
  },
  {
    icon: MessageCircle,
    title: "Unlimited conversations",
    description:
      "Create as many channels and direct messages as you want. No limits on messages or history.",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to stay in sync
          </h2>
          <p className="mt-3 text-muted-foreground">
            Built for speed, designed for simplicity — Talkaholic gives you
            real-time conversations without the overhead.
          </p>
        </div>

        {/* Features grid */}
        <div className="mt-12 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="transition-colors hover:ring-foreground/30"
            >
              <CardHeader>
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </div>
                <CardTitle className="mt-4">{feature.title}</CardTitle>
                <CardDescription className="mt-1.5 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
