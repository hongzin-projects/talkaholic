import { Link } from "@tanstack/react-router"
import { ExternalLink, MessageCircle } from "lucide-react"

const footerLinks = [
  { label: "About", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
] 

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo & tagline */}
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-semibold"
            >
              <MessageCircle className="size-4" />
              Talkaholic
            </Link>
            <p className="text-xs text-muted-foreground">
              Real-time chat. Always free. Open source.
            </p>
          </div>

          {/* Links & social */}
          <div className="flex items-center gap-6">
            {footerLinks.map((link) =>
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            )}
            <a
              href="#"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Source code"
            >
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-border/40 pt-4 text-center text-xs text-muted-foreground sm:text-left">
          © {new Date().getFullYear()} Talkaholic.
        </div>
      </div>
    </footer>
  )
}
