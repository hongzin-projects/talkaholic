import { Link } from "@tanstack/react-router"
import { Menu, MessageCircle } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
]

export function Navbar() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <Sheet>
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <MessageCircle className="size-5" />
            Talkaholic
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <Link to="/login" search={{ redirect: "/chat" }} className={buttonVariants({ size: "sm" })}>
              Get Started
            </Link>
          </nav>

          {/* Mobile trigger */}
          <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="sm:hidden"><Menu className="size-5" /></Button>} />
        </div>

        {/* Mobile sheet content */}
        <SheetContent side="top">
          <SheetHeader className="border-b border-border/40">
            <SheetTitle className="flex items-center gap-2">
              <MessageCircle className="size-4 text-primary" />
              <span className="text-sm font-semibold">Talkaholic</span>
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-2 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <SheetFooter className="border-t border-border/40 p-4">
            <Link
              to="/login"
              search={{ redirect: "/chat" }}
              className={buttonVariants({ size: "sm", className: "w-full" })}
            >
              Get Started
            </Link>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </header>
  )
}
