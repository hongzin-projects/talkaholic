import { Link } from "@tanstack/react-router"
import { Menu, MessageCircle } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "Features", hash: "features" },
  { label: "How it works", hash: "how-it-works" },
  { label: "FAQ", hash: "faq" },
]

export function Navbar() {
  return (
    <header className="[view-transition-name:site-header] fixed top-0 right-0 left-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <Sheet>
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <MessageCircle className="size-5" />
            Talkaholic
          </Link>

          <nav className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.hash}
                to="."
                hash={link.hash}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              search={{ redirect: "/chat" }}
              className={buttonVariants({ size: "sm" })}
            >
              Get started
            </Link>
          </nav>

          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="sm:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="size-5" />
              </Button>
            }
          />
        </div>

        <SheetContent side="top">
          <SheetHeader className="border-b border-border/40">
            <SheetTitle className="flex items-center gap-2">
              <MessageCircle className="size-4 text-primary" />
              <span className="text-sm font-semibold">Talkaholic</span>
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-2 px-4 py-4">
            {navLinks.map((link) => (
              <SheetClose
                key={link.hash}
                render={<Link to="." hash={link.hash} />}
                className="rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </SheetClose>
            ))}
          </nav>

          <SheetFooter className="border-t border-border/40 p-4">
            <SheetClose
              render={
                <Link to="/login" search={{ redirect: "/chat" }} />
              }
              className={buttonVariants({ size: "sm", className: "w-full" })}
            >
              Get started
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </header>
  )
}
