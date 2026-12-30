import { Link } from "@tanstack/react-router"
import { ArrowRight, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 h-72 w-160 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Badge variant="outline" className="mb-6 gap-1.5">
          <Sparkles className="size-3" />
          Real-time conversations
        </Badge>

        <h1 className="max-w-3xl text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl md:text-6xl">
          Real-time chat, minus the noise.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Talkaholic keeps your people in sync with focused servers and
          channels. Sign in with Google and start talking in seconds.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/login"
            search={{ redirect: "/chat" }}
            className={buttonVariants({ size: "lg", className: "gap-1.5" })}
          >
            Start chatting
            <ArrowRight className="size-4" />
          </Link>
          <Link
            to="."
            hash="features"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Explore features
          </Link>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Free to use · Google sign-in · Works on any device
        </p>
      </div>
    </section>
  )
}
