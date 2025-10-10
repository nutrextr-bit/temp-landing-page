"use client"

export function WhyUs() {
  return (
    <section id="why" className="container mx-auto px-6 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Why Nutrextr?</h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Did you know? Over 50% of Indians suffer from iron deficiency. Pills are hard to stick with. Syrups taste
            unpleasant. We’re changing that.
          </p>
        </div>
        <div className="grid gap-4">
          <div className="rounded-lg border p-4 bg-card">
            <p className="font-semibold">Problem → Solution</p>
            <ol className="mt-2 list-decimal pl-5 text-sm text-muted-foreground">
              <li>Poor adherence to pills and syrups</li>
              <li>Design-driven jelly format enhances habit</li>
              <li>Better taste and convenience → better outcomes</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
