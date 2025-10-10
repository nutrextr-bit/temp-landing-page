"use client"

import type React from "react"

import { useState } from "react"

export function WaitlistSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [message, setMessage] = useState<string>("")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")
    setMessage("")
    const form = e.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
    }
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
      setMessage("Thanks! You’re on the list. We’ll be in touch soon.")
      form.reset()
    } catch (err) {
      setStatus("error")
      setMessage("Something went wrong. Please try again.")
    }
  }

  return (
    <section id="waitlist" className="container mx-auto px-6 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Be the first to know when Nutrextr launches.</h2>
          <p className="mt-2 text-muted-foreground">
            Early supporters get exclusive first access and free trial samples.
          </p>
        </div>
        <form onSubmit={onSubmit} className="grid gap-3 rounded-xl border p-4 md:p-6 bg-card">
          <div className="grid gap-1">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="phone" className="text-sm font-medium">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 ..."
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>
          <button
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-primary-foreground font-semibold"
          >
            {status === "submitting" ? "Joining..." : "Join the Waitlist"}
          </button>
          {message && (
            <p className={`text-sm ${status === "error" ? "text-destructive-foreground" : "text-muted-foreground"}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
