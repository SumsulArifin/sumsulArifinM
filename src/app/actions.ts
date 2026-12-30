"use server";
import { headers } from "next/headers";
import { contactSchema, rateLimited } from "@/lib/contact";
import { profile } from "@/data/content";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: bots fill the hidden field. Pretend it worked.
  if (form.get("company")) return { status: "success", message: "Thanks, your message was sent." };

  const values = Object.fromEntries(["name", "email", "subject", "message"].map((k) => [k, String(form.get(k) ?? "")]));
  const fail = (message: string): ContactState => ({ status: "error", message, values });

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) return { ...fail("Please fix the highlighted fields."), errors: parsed.error.flatten().fieldErrors };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (rateLimited(ip)) return fail("Too many messages. Please try again in a few minutes.");

  const unavailable = `The form could not send your message. Please email ${profile.email} instead.`;
  const key = process.env.RESEND_API_KEY;
  if (!key) return fail(unavailable);

  const { name, email, subject, message } = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: profile.email,
        reply_to: email,
        subject: `Portfolio: ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return fail(unavailable);
    }
  } catch (e) {
    console.error("Resend request failed", e);
    return fail(unavailable);
  }
  return { status: "success", message: "Thanks, your message was sent." };
}
