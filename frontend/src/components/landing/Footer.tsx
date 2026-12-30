import { Link } from "@tanstack/react-router"
import { ExternalLink, MessageCircle } from "lucide-react"

const footerLinks = ["About", "Privacy", "Terms"]

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-semibold"
            >
              <MessageCircle className="size-4" />
              Talkaholic
            </Link>
            <p className="text-xs text-muted-foreground">
              Real-time chat. Simple by design.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {footerLinks.map((label) => (
              <Link
                key={label}
                to="/coming-soon"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/coming-soon"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Source code"
            >
              <ExternalLink className="size-4" />
            </Link>
          </div>
        </div>

        <div className="mt-6 border-t border-border/40 pt-4 text-center text-xs text-muted-foreground sm:text-left">
          © {new Date().getFullYear()} Talkaholic.
        </div>
      </div>
    </footer>
  )
}
