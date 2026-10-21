import { Link } from "@tanstack/react-router"
import { buttonVariants } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center pt-14">
      <div className="flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        {/* Eyebrow badge */}
        <Badge variant="outline" className="mb-6 bg-green-950 text-green-300">
          Real-time. Always.
        </Badge>

        {/* Headline */}
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Real-time conversations, zero friction.
        </h1> 

        {/* Subheadline */}
        <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
          Talkaholic is a fast, open-source chat app powered by WebSockets and
          Google Auth. No sign-up forms, no clutter — just talk.
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/login" search={{ redirect: "/chat" }} className={buttonVariants({ size: "lg", className: "gap-1.5" })}>
            Start chatting — it's free
            <ArrowRight className="size-4" />
          </Link>
          <Link
            to="."
            hash="features"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            See how it works
          </Link>
        </div>
      </div>
    </section>
  )
}
