"use client"

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container mx-auto px-6 py-12 md:py-16">
      <h2 id="about-title" className="text-3xl md:text-4xl font-bold text-balance">
        About Nutrextr
      </h2>
      <p className="mt-4 text-pretty text-muted-foreground max-w-3xl">
        At Nutrextr, we believe nutrition should be simple, effective, and enjoyable. Our goal is to transform iron
        supplementation into a convenient daily ritual.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">Positioning: Innovation + health science + accessibility.</p>
    </section>
  )
}
