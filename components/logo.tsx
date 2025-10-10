"use client"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-baseline gap-1 select-none", className)} aria-label="Nutrextr logo">
      <span className="font-serif italic text-accent text-2xl md:text-3xl leading-none">Nutr</span>
      <span className="font-sans font-extrabold text-foreground text-2xl md:text-3xl leading-none tracking-tight">
        EXTR
      </span>
    </div>
  )
}
