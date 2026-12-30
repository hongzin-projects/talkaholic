import { Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-muted/30 px-6 py-14 text-center sm:px-12">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to start talking?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Bring your team or community to Talkaholic and keep every
          conversation close at hand.
        </p>
        <Link
          to="/login"
          search={{ redirect: "/chat" }}
          className={buttonVariants({ size: "lg", className: "mt-8 gap-1.5" })}
        >
          Get started free
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}
