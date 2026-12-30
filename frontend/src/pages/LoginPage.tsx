import { Link } from "@tanstack/react-router"
import { ArrowLeft, LogIn, MessageCircle } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getLoginUrl } from "@/lib/auth"

export function LoginPage({ redirect }: { redirect: string }) {
  const loginUrl = getLoginUrl(redirect)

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
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>Sign in to continue to Talkaholic</CardDescription>
        </CardHeader>

        <CardContent>
          <a
            href={loginUrl}
            className={buttonVariants({ size: "lg", className: "w-full gap-2" })}
          >
            <LogIn className="size-4" />
            Continue with Google
          </a>
        </CardContent>

        <CardFooter className="justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back to home
          </Link>
        </CardFooter>
      </Card>
    </main>
  )
}
