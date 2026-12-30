import {
  Globe,
  Hash,
  LogIn,
  MessagesSquare,
  Shield,
  Users,
} from "lucide-react"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Users,
    title: "Servers for every group",
    description:
      "Create a space for your team, friends, or community and keep every conversation in one place.",
  },
  {
    icon: Hash,
    title: "Channels that stay focused",
    description:
      "Split discussion into text or voice channels so each topic has a home and nothing gets lost.",
  },
  {
    icon: LogIn,
    title: "One-click Google sign-in",
    description:
      "Sign in with your Google account. No passwords to remember and no sign-up forms.",
  },
  {
    icon: Shield,
    title: "Roles and members",
    description:
      "Owners, moderators, and members keep your server organized, with optional nicknames per server.",
  },
  {
    icon: MessagesSquare,
    title: "Conversations that stay put",
    description:
      "Messages live inside their channel, so you can pick up right where you left off.",
  },
  {
    icon: Globe,
    title: "Open and self-hostable",
    description:
      "Run Talkaholic yourself and keep your conversations under your own control.",
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-y border-border/40 bg-muted/20"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to talk
          </h2>
          <p className="mt-3 text-muted-foreground">
            Simple building blocks for real-time conversations — without the
            clutter.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="transition-colors hover:ring-foreground/20"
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
