"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      let current = ""
      navItems.forEach((item) => {
        const section = document.querySelector(item.href)
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = item.href
          }
        }
      })

      setActive(current)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      {/* 🌈 Ambient glow (Google colors) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="h-full w-full bg-gradient-to-r from-blue-500/20 via-green-400/20 to-yellow-400/20 opacity-40 blur-2xl" />
      </div>

      <div className="w-full px-4 md:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl border border-border/60 bg-background/60 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all ${
            scrolled ? "px-4 py-2" : "px-6 py-3"
          }`}
        >
          {/* 🧠 Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-400 text-sm font-semibold text-white shadow-md">
                A
              </div>
              <div className="absolute inset-0 rounded-xl bg-blue-400/30 opacity-0 blur-md transition group-hover:opacity-100" />
            </div>

            <span className="text-sm font-medium tracking-tight text-foreground/90 transition group-hover:text-primary">
              Arumugam
            </span>
          </Link>

          {/* 🧭 Desktop Nav */}
          <nav className="relative hidden items-center gap-1 rounded-full bg-muted/40 p-1 backdrop-blur md:flex">
            {navItems.map((item) => {
              const isActive = active === item.href

              return (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`relative z-10 inline-flex items-center rounded-full px-4 py-1.5 text-sm transition ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {item.label}

                    {/* ✨ Animated active background */}
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-primary/10 transition-all duration-300" />
                    )}
                  </span>
                </Link>
              )
            })}
          </nav>

          {/* 🚀 CTA */}
          <div className="hidden md:block">
            <a href="mailto:ping@sixface.dev">
              <Button className="rounded-full px-5 text-sm shadow-md transition hover:shadow-lg">
                Hire Me
              </Button>
            </a>
          </div>

          {/* 📱 Mobile (Sheet) */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="rounded-lg p-2 hover:bg-accent md:hidden">
                <Menu size={20} />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[280px]">
              <div className="mt-8 flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <span className="block rounded-lg px-4 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-primary">
                      {item.label}
                    </span>
                  </Link>
                ))}

                <a href="mailto:ping@sixface.dev">
                  <Button className="mt-4 w-full rounded-full">Hire Me</Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
