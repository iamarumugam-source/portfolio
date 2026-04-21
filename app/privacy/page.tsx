import Navbar from "@/components/navbar"

export const metadata = {
  title: "Privacy Policy - Carenest",
  description: "Privacy Policy for Carenest App",
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-3xl px-6 pt-28 pb-16">
        {/* Title */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: April 2026
          </p>
        </div>

        {/* Glass container */}
        <div className="group relative">
          {/* Glow */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-primary/20 via-purple-500/20 to-blue-500/20 opacity-30 blur-xl" />

          {/* Content */}
          <div className="relative space-y-8 rounded-2xl border border-border bg-card/70 p-8 text-sm leading-relaxed text-muted-foreground shadow-sm backdrop-blur-xl">
            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Introduction
              </h2>
              <p>
                Carenest is a baby tracking application designed to help users
                manage and monitor baby care activities such as feeding, sleep,
                and health logs.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Data Collection
              </h2>
              <p>
                Carenest does not collect, store, or share any personal data on
                external servers.
              </p>
              <p>
                All data entered into the application is stored locally on your
                device and remains fully under your control.
              </p>
              <p>
                This app does not use analytics, tracking tools, or third-party
                services.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Data Usage
              </h2>
              <p>
                The data you enter is used solely for providing app
                functionality, such as tracking activities and displaying logs.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Data Sharing
              </h2>
              <p>Carenest does not share any user data with third parties.</p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Data Security
              </h2>
              <p>
                Since all data is stored locally on your device, its security
                depends on your device’s security measures.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Children’s Privacy
              </h2>
              <p>
                Carenest does not knowingly collect personal information from
                children or users.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Changes to This Policy
              </h2>
              <p>
                This Privacy Policy may be updated from time to time. Any
                changes will be reflected on this page.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-base font-medium text-foreground">
                Contact
              </h2>
              <p>If you have any questions, contact:</p>
              <p className="text-primary">arumugam.nord@gmail.com</p>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}
