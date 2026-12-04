"use server";

import { headers } from "next/headers";
import { person } from "@/content/site";
import { buildEmail, isBot, parseContact } from "@/lib/contact";

type Values = { name: string; email: string; message: string };
// On anything but success the typed values come back, because React clears the form after every submit.
export type ContactState = { status: "idle" | "sent" | "invalid" | "tooMany" | "failed"; values?: Values };

function typedValues(form: FormData): Values {
  const text = (key: string) => String(form.get(key) ?? "");
  return { name: text("name"), email: text("email"), message: text("message") };
}

const RESEND_URL = "https://api.resend.com/emails";
// Resend's free plan, without a domain of your own, may only send from this address to the account owner.
const FROM = "Portfolio <onboarding@resend.dev>";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

// Per server instance only; Resend's own daily cap (100 on the free plan) is the hard limit behind it.
const recentSends = new Map<string, number[]>();

function allowSend(visitor: string): boolean {
  const now = Date.now();
  const recent = (recentSends.get(visitor) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return false;
  recentSends.set(visitor, [...recent, now]);
  return true;
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Pretend success to bots so they don't retry.
  if (isBot(form)) return { status: "sent" };
  const input = parseContact(form);
  if (!input) return { status: "invalid", values: typedValues(form) };

  const visitor = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowSend(visitor)) return { status: "tooMany", values: input };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return { status: "failed", values: input };
  }

  const { subject, text } = buildEmail(input);
  const response = await fetch(RESEND_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [person.email], reply_to: input.email, subject, text }),
  }).catch(() => null);

  if (!response?.ok) {
    console.error("Contact form: Resend answered", response?.status ?? "no response");
    return { status: "failed", values: input };
  }
  return { status: "sent" };
}
