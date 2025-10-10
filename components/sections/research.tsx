"use client"

export function Research() {
  return (
    <section id="research" className="container mx-auto px-6 py-12 md:py-16">
      <div className="rounded-xl border p-6 md:p-8 bg-secondary">
        <h2 className="text-2xl md:text-3xl font-bold">Help Us Shape the Future of Nutrition.</h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          We’re conducting surveys and interviews to design the perfect iron-enhancing jelly. Your feedback can make a
          difference.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://forms.gle/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-primary-foreground font-semibold"
          >
            Take the Survey
          </a>
          <a
            href="https://cal.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md border px-5 py-3"
          >
            Book a Quick Interview
          </a>
        </div>
      </div>
    </section>
  )
}
