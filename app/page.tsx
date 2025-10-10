import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/sections/hero"
import { WhyUs } from "@/components/sections/why-us"
import { About } from "@/components/sections/about"
import { ProductTeaser } from "@/components/sections/product-teaser"
import { Research } from "@/components/sections/research"
import { WaitlistSection } from "@/components/sections/waitlist-form"
import { Founder } from "@/components/sections/founder"
import { FAQ } from "@/components/sections/faq"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <WhyUs />
      <About />
      <ProductTeaser />
      <Research />
      <WaitlistSection />
      <Founder />
      <FAQ />
      <footer className="border-t">
        <div className="container mx-auto px-6 py-10 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-lg mb-2">Contact</h3>
            <p className="text-sm text-muted-foreground">Email: hello@nutrextr.com</p>
            <form className="mt-4 grid gap-2">
              <label htmlFor="contactMessage" className="sr-only">
                Message
              </label>
              <textarea
                id="contactMessage"
                name="message"
                rows={3}
                placeholder="Your message..."
                className="w-full rounded-md border bg-background p-2 text-sm"
              />
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-primary-foreground text-sm font-medium"
              >
                Send
              </button>
            </form>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Social</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="underline underline-offset-4 hover:text-foreground"
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  className="underline underline-offset-4 hover:text-foreground"
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="underline underline-offset-4 hover:text-foreground">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="underline underline-offset-4 hover:text-foreground">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t py-4">
          <p className="container mx-auto px-6 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Nutrextr. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
