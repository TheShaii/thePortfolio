// Contact form rules and the email sent to the site owner (no framework code, so it can be unit tested).

export const LIMITS = { name: 100, email: 200, messageMin: 10, message: 5000 };

export type ContactInput = { name: string; email: string; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the trimmed fields, or null when any of them is missing, too long or malformed.
export function parseContact(form: { get(name: string): unknown }): ContactInput | null {
  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const name = text("name").replace(/\s+/g, " ");
  const email = text("email");
  const message = text("message");
  if (!name || name.length > LIMITS.name) return null;
  if (email.length > LIMITS.email || !EMAIL_PATTERN.test(email)) return null;
  if (message.length < LIMITS.messageMin || message.length > LIMITS.message) return null;
  return { name, email, message };
}

// A field real visitors never see; bots that fill every input give themselves away.
export const HONEYPOT_FIELD = "company";

export function isBot(form: { get(name: string): unknown }): boolean {
  const value = form.get(HONEYPOT_FIELD);
  return typeof value === "string" && value.length > 0;
}

// Plain text only, so nothing a visitor types can become HTML in the inbox.
export function buildEmail(input: ContactInput) {
  return {
    subject: `Portfolio message from ${input.name}`,
    text: `${input.message}\n\n— ${input.name} <${input.email}>`,
  };
}
