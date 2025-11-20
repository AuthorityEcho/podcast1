export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      {/* Top bar */}
      <header className="border-b border-foreground/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-tight">
            Authority Echo AI Twin System
          </div>
          <nav className="hidden gap-4 text-sm text-foreground/70 sm:flex">
  <a href="#how-it-works" className="hover:text-foreground">
    How it works
  </a>
  <a href="#benefits" className="hover:text-foreground">
    Benefits
  </a>
  <a href="#faq" className="hover:text-foreground">
    FAQ
  </a>
  <a href="#cta" className="hover:text-foreground">
    Get started
  </a>
</nav>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-foreground/10">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center">
          <div className="flex-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">
              Done-for-you AI podcast engine
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Authority without
              <span className="block text-foreground/70">recording a single episode.</span>
            </h1>
            <p className="mb-6 max-w-xl text-base text-foreground/70 sm:text-lg">
              A done-for-you, AI-powered podcast system that builds authority, reach,
              and trust for US-based coaches, consultants, and small agencies—without
              recording a single episode.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
  href="https://calendly.com/tcrea/aipodcast"
  className="rounded-lg bg-foreground px-6 py-2.5 text-sm font-medium text-background shadow hover:bg-foreground/90"
>
  Book a strategy call
</a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-foreground/80 hover:text-foreground"
              >
                See how it works →
              </a>
            </div>
            <p className="mt-4 text-xs text-foreground/60">
              Built specifically for US-based coaches, consultants, and small agencies.
            </p>
          </div>

          <div className="flex-1 rounded-2xl border border-foreground/10 bg-background/40 p-6 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold tracking-tight">
              What you get every month
            </h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>• AI-hosted podcast episodes tailored to your voice and offers</li>
              <li>• Show notes and social clips for authority and reach</li>
              <li>• Consistent publishing on the channels your audience uses</li>
              <li>• Strategy guidance so episodes move listeners to take action</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="border-b border-foreground/10">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="mb-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Built for busy experts, not content creators.
          </h2>
          <p className="mb-8 max-w-2xl text-sm text-foreground/70 sm:text-base">
            You don&apos;t need another channel to manage. You need a system that quietly
            builds trust, authority, and inbound demand while you focus on clients.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-foreground/10 bg-background/40 p-5">
              <h3 className="mb-2 text-sm font-semibold">Zero recording time</h3>
              <p className="text-xs text-foreground/70 sm:text-sm">
                We build an AI twin of your voice and thinking so episodes can be
                created without you blocking off time to record.
              </p>
            </div>
            <div className="rounded-xl border border-foreground/10 bg-background/40 p-5">
              <h3 className="mb-2 text-sm font-semibold">Authority-building content</h3>
              <p className="text-xs text-foreground/70 sm:text-sm">
                Episodes and clips position you as the go-to authority in your niche,
                not just another generic &quot;content creator.&quot;
              </p>
            </div>
            <div className="rounded-xl border border-foreground/10 bg-background/40 p-5">
              <h3 className="mb-2 text-sm font-semibold">Designed for conversion</h3>
              <p className="text-xs text-foreground/70 sm:text-sm">
                Strategy, topics, and calls-to-action are aligned to your offers so
                episodes don&apos;t just sound good—they drive conversations.
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* FAQ */}
      <section id="faq" className="border-b border-foreground/10">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
            Frequently asked questions
          </h2>

          <div className="space-y-5 text-sm text-foreground/80 sm:text-base">
            <div>
              <h3 className="mb-1 text-sm font-semibold">
                Is this really my voice, or will it sound obviously AI?
              </h3>
              <p className="text-foreground/70">
                We build an AI twin from making a clone of your voice from a recording
                and layering in information from your existing content, website, and positioning.
                The goal is to capture your stories, language, and point of view so episodes 
                feel like you, even when you didn&apos;t sit down to record.
              </p>
            </div>

            <div>
              <h3 className="mb-1 text-sm font-semibold">
                How much of my time does this actually take?
              </h3>
              <p className="text-foreground/70">
                Up front, we&apos;ll do a short onboarding and strategy call.
                After that, your involvement is light: quick approvals and an
                occasional check-in. The system is designed so you don&apos;t
                have to constantly be &quot;on content mode.&quot;
              </p>
            </div>

            <div>
              <h3 className="mb-1 text-sm font-semibold">
                Who is this a good fit for?
              </h3>
              <p className="text-foreground/70">
                US-based coaches, consultants, and small agencies who already
                get clients and want to increase authority, reach, and inbound
                demand without becoming full-time creators.
              </p>
            </div>

            <div>
              <h3 className="mb-1 text-sm font-semibold">
                What if I already have a podcast or content?
              </h3>
              <p className="text-foreground/70">
                Great—that gives us more raw material. We can repurpose
                and extend what&apos;s working while keeping the system
                lightweight for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="border-b border-foreground/10 bg-background/60">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="mb-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Want an authority-building podcast you don&apos;t have to record?
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-sm text-foreground/70 sm:text-base">
            If you&apos;re a US-based coach, consultant, or small agency owner,
            book a short call and we&apos;ll map out whether the AI Twin System
            makes sense for your business.
          </p>
          <a
  href="https://calendly.com/tcrea/aipodcast"
  className="inline-flex items-center justify-center rounded-lg bg-foreground px-8 py-2.5 text-sm font-medium text-background shadow hover:bg-foreground/90"
>
  Book a strategy call
</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-foreground/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-foreground/60 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Authority Echo AI Twin System. All rights reserved.
          </span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
