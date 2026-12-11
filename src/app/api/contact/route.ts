import { NextResponse } from "next/server";

/**
 * CONTACT FORM BACKEND (integration point)
 * ----------------------------------------------------------------------------
 * Set CONTACT_WEBHOOK_URL in your environment (Vercel → Settings → Environment
 * Variables, or .env.local) to any endpoint that accepts a JSON POST:
 * Formspree, Make, Zapier, n8n, a Slack/Discord webhook proxy, or your own API.
 *
 * Without it, this route answers 503 "not_configured" and the form tells the
 * visitor honestly that the message was NOT sent, offering an email fallback.
 * To send email directly (Resend, SendGrid, etc.), replace the forward() call.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = { name?: unknown; email?: unknown; projectType?: unknown; message?: unknown; website?: unknown };

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "invalid", message: "Invalid request." }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data = {
    name: str(body.name),
    email: str(body.email),
    projectType: str(body.projectType),
    message: str(body.message),
  };

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (str(body.website)) return NextResponse.json({ ok: true });

  if (data.name.length < 2 || !EMAIL_RE.test(data.email) || !data.projectType || data.message.length < 20 || data.message.length > 5000) {
    return NextResponse.json({ error: "invalid", message: "Please check the form fields and try again." }, { status: 422 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json({ error: "delivery_failed", message: "The message could not be delivered right now." }, { status: 502 });
  }
}
