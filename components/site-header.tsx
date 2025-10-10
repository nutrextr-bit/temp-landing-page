"use client"

import Link from "next/link"
import { Logo } from "./logo"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="#top" className="flex items-center gap-2">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#mission" className="hover:text-foreground text-muted-foreground">
            Mission
          </a>
          <a href="#why" className="hover:text-foreground text-muted-foreground">
            Why Us
          </a>
          <a href="#research" className="hover:text-foreground text-muted-foreground">
            Get Involved
          </a>
          <a href="#news" className="hover:text-foreground text-muted-foreground">
            News
          </a>
          <a href="#about" className="hover:text-foreground text-muted-foreground">
            About
          </a>
          <a href="#waitlist" className="hover:text-foreground text-muted-foreground">
            Donate
          </a>
        </nav>
      </div>
    </header>
  )
}
