import { Card, CardContent } from "@/components/ui/card"

const experiences = [
  {
    role: "Senior Developer Support Engineer",
    company: "Okta",
    period: "Jun 2025 — Present",
    highlights: [
      "Contributed to public SDKs (JavaScript, Python, Go), improving reliability for developer platforms",
      "Built internal debugging systems and MCP server to automate investigation workflows",
      "Designed infrastructure solutions using Terraform across cloud environments",
      "Led root-cause analysis for distributed systems involving APIs and authentication flows",
    ],
    stack: ["TypeScript", "Go", "Terraform", "Distributed Systems"],
  },
  {
    role: "Enterprise Support Engineer (Frontend + Platform)",
    company: "Atlassian",
    period: "Apr 2021 — Jun 2025",
    highlights: [
      "Contributed to migration of Slack app services from legacy systems to modern platform architecture",
      "Worked on Atlassian Analytics frontend (React), fixing bugs and improving accessibility compliance (a11y)",
      "Resolved accessibility issues across UI components, improving usability and standards compliance",
      "Built internal tools (DNS analyzer, KB injector) reducing manual workload by 30%",
      "Developed browser extension improving support response efficiency by 40%",
      "Created debugging utilities (log reader, DB analyzer) significantly reducing issue resolution time",
    ],
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "Accessibility",
      "Platform Migration",
    ],
  },
  {
    role: "Technical Engineer",
    company: "Zoho",
    period: "Sep 2019 — Apr 2021",
    highlights: [
      "Built automation scripts and tools for debugging enterprise systems",
      "Worked with APIs and backend systems to resolve large-scale issues",
    ],
    stack: ["Python", "JavaScript", "APIs"],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-12 text-3xl font-semibold tracking-tight">
        Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <div key={i} className="group relative">
            {/* 🌈 Gradient border glow */}
            <div className="absolute -inset-px rounded-2xl bg-linear-to-r from-primary/40 via-purple-500/30 to-blue-500/40 opacity-0 blur transition duration-500 group-hover:opacity-100" />

            <Card className="relative rounded-2xl border border-border bg-card/70 shadow-sm backdrop-blur-xl transition-all duration-300 hover:shadow-lg">
              <CardContent className="space-y-4 p-6">
                {/* Title */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-xl font-medium">
                    {exp.role}{" "}
                    <span className="text-primary">· {exp.company}</span>
                  </h3>

                  <span className="text-sm text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {exp.highlights.map((point, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-0.5 text-primary">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  )
}
