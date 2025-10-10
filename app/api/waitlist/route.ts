import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { name, email, phone } = await request.json()
  // Basic validation
  if (!name || !email) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 })
  }
  // In a real app, persist to DB or email service. For now, log for review.
  console.log("[v0] Waitlist submission:", { name, email, phone })
  return NextResponse.json({ ok: true })
}
