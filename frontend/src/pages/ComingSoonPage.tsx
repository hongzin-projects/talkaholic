import { Link } from "@tanstack/react-router"
import { ArrowLeft, MessageCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"

export function ComingSoonPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-sm">
        {/* Header Section */}
        <CardHeader className="flex flex-col items-center gap-6 p-4 text-center"> 
          <MessageCircle className="size-12 text-primary" />
          <Badge variant="outline">Coming soon</Badge>
          <CardTitle className="text-xl">Something new is on the way</CardTitle>
          <CardDescription>
            We're putting the finishing touches on Talkaholic. Check back soon
            — real-time conversations are almost here.
          </CardDescription>
        </CardHeader>

        {/* Footer Section */}
        <CardFooter className="justify-center">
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
    </div>
  )
}
