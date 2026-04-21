import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-28">
      {/* 🌈 Background system */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* base */}
        <div className="absolute inset-0 bg-background" />

        {/* Google gradient glow (top) */}
        <div className="absolute top-[-120px] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/25 via-green-400/20 to-yellow-400/25 opacity-70 blur-3xl" />

        {/* secondary glow (bottom right) */}
        <div className="absolute right-0 bottom-0 h-[400px] w-[400px] translate-x-1/3 translate-y-1/3 rounded-full bg-red-400/20 blur-3xl" />

        {/* subtle grid overlay (premium feel) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="mx-auto max-w-5xl space-y-10 text-center">
        {/* 🔥 Status badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted-foreground shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          Open to backend & platform roles
        </div>

        {/* 🧠 Headline */}
        <h1 className="text-5xl leading-[1.05] font-semibold tracking-tight md:text-6xl">
          Building scalable systems
          <br />
          <span className="bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 bg-clip-text text-transparent">
            that power real-world products.
          </span>
        </h1>

        {/* 📝 Subtext */}
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Backend-focused engineer specializing in cloud platforms, developer
          tooling, and large-scale system design. Currently working on identity
          and infrastructure challenges at Okta.
        </p>

        {/* 🔘 Actions */}
        <div className="flex justify-center gap-4 pt-2">
          <Link href="#projects">
            <Button className="rounded-full px-6 shadow-md transition hover:shadow-lg">
              View Projects
            </Button>
          </Link>

          <Link href="#contact">
            <Button
              variant="outline"
              className="rounded-full bg-card/60 px-6 backdrop-blur hover:bg-accent"
            >
              Contact Me
            </Button>
          </Link>
        </div>

        {/* 🧊 Floating stats */}
        <div className="relative mt-20">
          {/* glow behind */}
          <div className="pointer-events-none absolute inset-0 -z-10 flex justify-center">
            <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-blue-500/20 via-green-400/20 to-yellow-400/20 opacity-60 blur-2xl" />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { label: "Experience", value: "6+ Years" },
              { label: "Companies", value: "Okta • Atlassian • Zoho" },
              { label: "Focus", value: "Backend • DevOps • Tooling" },
            ].map((item, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-border bg-card/70 p-5 text-left shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-lg font-medium transition group-hover:text-primary">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
