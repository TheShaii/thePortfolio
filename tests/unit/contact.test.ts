import { describe, expect, it } from "vitest";
import { HONEYPOT_FIELD, LIMITS, buildEmail, isBot, parseContact } from "@/lib/contact";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};
const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "Let's build something together." };

describe("parseContact", () => {
  it("accepts a normal message and trims it", () => {
    expect(parseContact(form({ name: "  Ada   Lovelace ", email: " ada@example.com ", message: "  Hello there, friend.  " }))).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Hello there, friend.",
    });
  });

  it("rejects missing or blank fields", () => {
    expect(parseContact(form({}))).toBeNull();
    expect(parseContact(form({ ...valid, name: "   " }))).toBeNull();
    expect(parseContact(form({ ...valid, email: "" }))).toBeNull();
    expect(parseContact(form({ ...valid, message: "" }))).toBeNull();
  });

  it("rejects malformed emails", () => {
    for (const email of ["ada", "ada@", "@example.com", "ada@example", "ada @example.com", "ada@exa mple.com"]) {
      expect(parseContact(form({ ...valid, email })), email).toBeNull();
    }
  });

  it("enforces the length limits", () => {
    expect(parseContact(form({ ...valid, name: "a".repeat(LIMITS.name) }))).not.toBeNull();
    expect(parseContact(form({ ...valid, name: "a".repeat(LIMITS.name + 1) }))).toBeNull();
    expect(parseContact(form({ ...valid, message: "a".repeat(LIMITS.messageMin - 1) }))).toBeNull();
    expect(parseContact(form({ ...valid, message: "a".repeat(LIMITS.messageMin) }))).not.toBeNull();
    expect(parseContact(form({ ...valid, message: "a".repeat(LIMITS.message + 1) }))).toBeNull();
    expect(parseContact(form({ ...valid, email: `${"a".repeat(LIMITS.email)}@example.com` }))).toBeNull();
  });

  it("ignores non-text values such as uploaded files", () => {
    const data = form(valid);
    data.set("name", new Blob(["x"]));
    expect(parseContact(data)).toBeNull();
  });
});

describe("isBot", () => {
  it("flags a filled honeypot only", () => {
    expect(isBot(form(valid))).toBe(false);
    expect(isBot(form({ ...valid, [HONEYPOT_FIELD]: "" }))).toBe(false);
    expect(isBot(form({ ...valid, [HONEYPOT_FIELD]: "Acme Inc" }))).toBe(true);
  });
});

describe("buildEmail", () => {
  it("puts the visitor's name in the subject and their details under the message", () => {
    const email = buildEmail(valid);
    expect(email.subject).toBe("Portfolio message from Ada Lovelace");
    expect(email.text).toBe("Let's build something together.\n\n— Ada Lovelace <ada@example.com>");
  });

  it("keeps markup as plain text", () => {
    expect(buildEmail({ ...valid, message: "<script>alert(1)</script>" }).text).toContain("<script>alert(1)</script>");
  });
});
