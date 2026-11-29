import { NextResponse } from "next/server";

const hits = new Map<string, number[]>(); // simple in-memory rate limit (per instance)

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 3) return NextResponse.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const { name, email, subject, message, website } = b;
  if (website) return NextResponse.json({ ok: true }); // honeypot
  if (!name?.trim() || !subject?.trim() || !message?.trim() || !/^\S+@\S+\.\S+$/.test(email ?? "") || message.length > 4000)
    return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ error: "Contact service is not configured yet." }, { status: 503 });

  const map: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => map[c]);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev", to: [to], reply_to: email,
      subject: `[Portfolio] ${subject.slice(0, 120)}`,
      html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });
  if (!r.ok) return NextResponse.json({ error: "Could not send message. Please try again later." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
