import { Link } from "@tanstack/react-router"
import { ArrowLeft, MessageCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function ComingSoonPage() {
  return (
    <main className="relative isolate flex min-h-svh items-center justify-center overflow-hidden px-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 h-72 w-160 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader className="justify-items-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MessageCircle className="size-6" />
          </div>
          <Badge variant="outline">Coming soon</Badge>
          <CardTitle className="text-xl">Something new is on the way</CardTitle>
          <CardDescription className="leading-relaxed">
            We're putting the finishing touches on this page. Check back soon.
          </CardDescription>
        </CardHeader>

        <CardFooter>
          <Link
            to="/"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "w-full gap-2",
            })}
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
        </CardFooter>
      </Card>
    </main>
  )
}
