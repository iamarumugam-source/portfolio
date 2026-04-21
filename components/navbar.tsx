import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      {/* 🌈 Gradient glow */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="h-full w-full max-w-5xl rounded-2xl bg-gradient-to-r from-primary/20 via-purple-500/20 to-blue-500/20 opacity-60 blur-xl" />
      </div>

      {/* 🧊 Glass container */}
      <div className="w-full max-w-5xl rounded-2xl border border-border bg-background/70 shadow-sm backdrop-blur-xl">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-500 text-sm font-semibold text-white">
              A
            </div>
            <span className="text-sm font-medium tracking-tight transition group-hover:text-primary">
              Arumugam
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            {[
              { label: "Experience", href: "#experience" },
              { label: "Projects", href: "#projects" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                className="rounded-full px-4 text-sm text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
              >
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}

            {/* CTA */}
            <a href="mailto:ping@sixface.dev">
              <Button className="ml-2 rounded-full px-5 text-sm">
                Hire Me
              </Button>
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
