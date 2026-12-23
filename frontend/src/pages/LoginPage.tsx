import { Link } from "@tanstack/react-router"
import { MessageCircle, LogIn } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { getLoginUrl } from "@/lib/auth"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"

export function LoginPage({ redirect }: { redirect: string }) {
  const loginUrl = getLoginUrl(redirect)

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-sm">
        {/* Header Section */}
        <CardHeader className="flex flex-col items-center gap-6 p-4">
          <MessageCircle className="size-12 text-primary" />
          <CardTitle className="text-xl">Talkaholic</CardTitle>
          <CardDescription>Sign in to start chatting</CardDescription>
        </CardHeader>

        {/* Content Section */}
        <CardContent className="space-y-4">
          <hr className="border-border/40" />
          <a
            href={loginUrl}
            className={buttonVariants({
              size: "lg",
              className: "w-full gap-2",
            })}
          >
            <LogIn className="size-4" />
            Sign in with Google
          </a>
        </CardContent>

        {/* Footer Section */}
        <CardFooter className="justify-center">
          <Link
            to="/"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to home
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}