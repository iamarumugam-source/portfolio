import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Projects() {
  const screenshots = ["/images/sc1.png", "/images/sc2.png", "/images/sc3.png"]
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-12 text-3xl font-semibold tracking-tight">Projects</h2>

      <div className="space-y-10">
        {/* 🚀 Carenest */}
        <div className="group relative">
          {/* Gradient glow */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-primary/40 via-purple-500/30 to-blue-500/40 opacity-0 blur transition duration-500 group-hover:opacity-100" />

          <Card className="relative rounded-2xl border border-border bg-card/70 shadow-sm backdrop-blur-xl transition-all duration-300 hover:shadow-lg">
            <CardContent className="space-y-6 p-6">
              {/* Header */}
              <div className="flex items-start gap-4">
                <Image
                  src="/images/appicon2.png"
                  alt="Carenest Icon"
                  width={56}
                  height={56}
                  className="rounded-xl"
                />

                <div>
                  <h3 className="text-xl font-medium">Carenest</h3>
                  <p className="text-sm text-muted-foreground">
                    Baby tracking & care management app
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
                {screenshots.map((src, i) => (
                  <div
                    key={i}
                    className="group relative aspect-[9/19] rounded-[28px] border border-border bg-card p-1 shadow-sm transition hover:shadow-md"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[24px]">
                      <Image
                        src={src}
                        alt={`Screenshot ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* 🧠 Description */}
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  Carenest is a mobile-first application designed to help
                  parents track and manage baby care activities such as feeding,
                  sleep, and health logs. The goal was to create a clean,
                  intuitive experience while ensuring performance and
                  reliability.
                </p>

                <p>
                  The application focuses on offline-first data storage,
                  responsive UI, and seamless tracking workflows. It was built
                  with scalability in mind, allowing future expansion into
                  analytics, reminders, and multi-device syncing.
                </p>
              </div>

              {/* ⚙️ Tech */}
              <div className="flex flex-wrap gap-2">
                {["Flutter", "Dart", "Local Storage", "UI/UX"].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* 🔘 Actions */}
              <div className="flex gap-3 pt-2">
                <Button className="rounded-full px-5">View Project</Button>

                {/* <Button
                  variant="outline"
                  className="rounded-full bg-card/60 px-5 backdrop-blur"
                >
                  Source Code
                </Button> */}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
