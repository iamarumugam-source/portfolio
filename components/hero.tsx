import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-28">
      {/* 🌈 Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />

        <div className="absolute top-[-100px] left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-primary/20 via-blue-400/20 to-purple-400/20 opacity-60 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl space-y-8 text-center">
        {/* 👋 Subtle badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Available for opportunities
        </div>

        {/* 🧠 Main heading */}
        <h1 className="text-5xl leading-tight font-semibold tracking-tight md:text-6xl">
          Building reliable systems
          <br />
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            at scale.
          </span>
        </h1>

        {/* 📝 Subtitle */}
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Senior Developer Support Engineer at Okta with experience in debugging
          complex cloud systems, building internal tools, and improving
          developer workflows.
        </p>

        {/* 🔘 CTA buttons */}
        <div className="flex justify-center gap-4 pt-4">
          <Button className="rounded-full px-6 shadow-sm transition hover:shadow-md">
            View Experience
          </Button>

          <Button
            variant="outline"
            className="rounded-full border-border bg-card/60 px-6 backdrop-blur transition hover:bg-accent"
          >
            Contact Me
          </Button>
        </div>

        {/* 🧊 Glass stats card */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { label: "Experience", value: "6+ Years" },
            { label: "Companies", value: "Okta • Atlassian • Zoho" },
            { label: "Focus", value: "Cloud • DevOps • Tooling" },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card/60 p-5 text-left shadow-sm backdrop-blur transition hover:shadow-md"
            >
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-lg font-medium">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
