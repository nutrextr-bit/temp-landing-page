"use client"

export function ProductTeaser() {
  return (
    <section id="product" className="container mx-auto px-6 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Iron that fits your lifestyle.</h2>
          <ul className="mt-4 space-y-2 text-pretty">
            <li>• Delicious jelly format</li>
            <li>• Gentle on stomach, easy to digest</li>
            <li>• Portable & mess-free</li>
            <li>• Backed by nutritional science</li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Disclaimer: Currently in prototype stage. Launching soon.
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <div className="h-48 rounded-md bg-muted grid place-items-center text-muted-foreground text-sm">
            {"Prototype visualization area"}
          </div>
        </div>
      </div>
    </section>
  )
}
