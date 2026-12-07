import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";
import { applyCors, corsHeaders, handleCorsOptions } from "./_lib/cors.js";

/**
 * Contact form endpoint.
 *
 * The old contact block only opened a mailto: link, which silently fails for
 * anyone without a desktop mail client (most mobile visitors). This accepts a
 * POST, validates it, and emails the team through Resend — the same provider
 * the waitlist already uses.
 *
 * There is no database write here on purpose: a lost contact message is worse
 * than a failed request, so the handler only returns 201 after Resend accepts
 * the send. If it fails, the visitor sees an error and can retry or call.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_LABELS: Record<string, string> = {
  delivery: "Delivery support",
  rider: "Rider onboarding",
  business: "Business or partnerships",
  press: "Press enquiry",
  other: "Something else",
};

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  /** Honeypot. Real people never see it; bots fill it in. */
  website?: string;
}

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function validate(body: unknown): { data?: ContactPayload; error?: string } {
  if (!body || typeof body !== "object") return { error: "Invalid request body" };

  const { name, email, phone, topic, message, website } = body as ContactPayload;

  if (website && String(website).trim()) {
    // Pretend it worked; never tell a bot why it was rejected.
    return { data: undefined, error: undefined };
  }

  if (!name?.trim()) return { error: "Please tell us your name." };
  if (name.trim().length > 120) return { error: "That name is too long." };

  if (!email?.trim() || !EMAIL_RE.test(email.trim())) {
    return { error: "Please enter a valid email address." };
  }
  if (email.trim().length > 254) return { error: "That email is too long." };

  if (!topic || !TOPIC_LABELS[topic]) {
    return { error: "Please choose what your message is about." };
  }

  if (!message?.trim()) return { error: "Please write a short message." };
  if (message.trim().length < 10) {
    return { error: "Please add a little more detail to your message." };
  }
  if (message.trim().length > 5000) {
    return { error: "That message is too long — please keep it under 5,000 characters." };
  }

  if (phone && phone.trim().length > 32) {
    return { error: "That phone number looks too long." };
  }

  return {
    data: {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || undefined,
      topic,
      message: message.trim(),
    },
  };
}

function buildEmailHtml(payload: ContactPayload) {
  const rows = [
    ["Name", payload.name],
    ["Email", payload.email],
    ...(payload.phone ? [["Phone", payload.phone]] : []),
    ["Topic", TOPIC_LABELS[payload.topic]],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;color:#666;border-bottom:1px solid #eee;">${escapeHtml(
          label,
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${escapeHtml(
          String(value),
        )}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:24px;">
      <h2 style="margin:0 0 16px;">New message from the Ridely contact form</h2>
      <table style="border-collapse:collapse;width:100%;max-width:520px;">${rows}</table>
      <h3 style="margin:24px 0 8px;">Message</h3>
      <p style="white-space:pre-wrap;line-height:1.6;margin:0;">${escapeHtml(
        payload.message,
      )}</p>
    </div>
  `;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const headers = corsHeaders(req.headers.origin, "POST, OPTIONS");

  if (req.method === "OPTIONS") return handleCorsOptions(res, headers);
  applyCors(res, headers);

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { data: payload, error: validationError } = validate(req.body);

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    // Honeypot hit: accept without doing anything.
    if (!payload) {
      return res.status(201).json({ success: true });
    }

    const resend = new Resend(getEnv("RESEND_API_KEY"));
    const fromEmail = getEnv("RESEND_FROM_EMAIL");
    const adminEmail = process.env.ADMIN_NOTIFY_EMAIL ?? "Ridely.inc@gmail.com";

    const { error: sendError } = await resend.emails.send({
      from: fromEmail,
      to: [adminEmail],
      replyTo: payload.email,
      subject: `Ridely contact — ${TOPIC_LABELS[payload.topic]} from ${payload.name}`,
      html: buildEmailHtml(payload),
    });

    if (sendError) {
      console.error("Resend contact email error:", sendError);
      return res
        .status(502)
        .json({ error: "We couldn't send that just now. Please call or try again." });
    }

    return res.status(201).json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return res
      .status(500)
      .json({ error: "Something went wrong. Please call +234 916 503 2925." });
  }
}
