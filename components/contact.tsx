"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FiMail, FiMapPin } from "react-icons/fi"
import { FaLinkedin, FaGithub } from "react-icons/fa"

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-12 text-3xl font-semibold tracking-tight">Contact</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {/* 📬 Contact Info */}
        <Card className="rounded-2xl border border-border bg-card/70 shadow-sm backdrop-blur-xl">
          <CardContent className="space-y-5 p-6">
            {/* Email */}
            <a
              href="mailto:ping@sixface.dev"
              className="group flex items-center gap-4"
            >
              <div className="rounded-lg bg-primary/10 p-2 text-primary transition group-hover:bg-primary/20">
                <FiMail size={18} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-sm font-medium transition group-hover:text-primary">
                  ping@sixface.dev
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/arumugam-marimuthu/"
              target="_blank"
              className="group flex items-center gap-4"
            >
              <div className="rounded-lg bg-primary/10 p-2 text-primary transition group-hover:bg-primary/20">
                <FaLinkedin size={18} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">LinkedIn</p>
                <p className="text-sm transition group-hover:text-primary">
                  linkedin.com/in/arumugam-marimuthu
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/iamarumugam-source"
              target="_blank"
              className="group flex items-center gap-4"
            >
              <div className="rounded-lg bg-primary/10 p-2 text-primary transition group-hover:bg-primary/20">
                <FaGithub size={18} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">GitHub</p>
                <p className="text-sm transition group-hover:text-primary">
                  github.com/iamarumugam-source
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-2 text-primary">
                <FiMapPin size={18} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-sm">Bengaluru, India</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 🚀 CTA Card */}
        <Card className="rounded-2xl border border-border bg-linear-to-br from-primary/10 via-purple-500/10 to-blue-500/10 shadow-sm backdrop-blur-xl">
          <CardContent className="flex flex-col justify-between p-6">
            <div className="space-y-3">
              <h3 className="text-xl font-medium">
                Let’s build something impactful
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground">
                I focus on backend systems, developer tooling, and scalable
                platforms. If you're working on something interesting, feel free
                to reach out.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-6">
              <Button
                className="rounded-full px-5"
                onClick={() =>
                  (window.location.href = "mailto:ping@sixface.dev")
                }
              >
                <FiMail className="mr-2 h-4 w-4" />
                Email Me
              </Button>

              <Button
                variant="outline"
                className="rounded-full bg-card/60 px-5 backdrop-blur"
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/arumugam-marimuthu/",
                    "_blank"
                  )
                }
              >
                <FaLinkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
