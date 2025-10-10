"use client"

import Image from "next/image"

export function Hero() {
  return (
    <section id="top" className="container mx-auto px-6 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance">
            Nutrextr — Iron Made Simple, Delicious & Effective.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We’re developing a new way to fight iron deficiency through nutraceutical jellies. Tasty. Portable.
            Science-backed.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="#waitlist"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-primary-foreground font-semibold"
            >
              Join the Waitlist
            </a>
            <a href="#research" className="inline-flex items-center justify-center rounded-md border px-5 py-3">
              Be Part of Our Research
            </a>
          </div>
        </div>
        <div className="relative">
          {/* Right-side visual similar to reference layout */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border bg-card">
            <Image
              src="/concept-art-of-iron-jelly-sachets-on-clean-backgro.jpg"
              alt="Concept render of Nutrextr iron jelly sachets"
              width={800}
              height={600}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
