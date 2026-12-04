import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The visitor's address comes from the request headers; each test sets its own so the rate limit doesn't leak between tests.
let visitorIp = "203.0.113.1";
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": `${visitorIp}, 10.0.0.1` }) }));

const { sendContact } = await import("@/app/actions/contact");
const { person } = await import("@/content/site");

const idle = { status: "idle" } as const;
const validForm = () => {
  const data = new FormData();
  data.set("name", "Ada Lovelace");
  data.set("email", "ada@example.com");
  data.set("message", "Let's build something together.");
  return data;
};

let nextIp = 1;
beforeEach(() => {
  visitorIp = `203.0.113.${nextIp++}`;
  vi.stubEnv("RESEND_API_KEY", "re_test_key");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sendContact", () => {
  it("sends a plain-text email to the owner with Reply-To set to the visitor", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    expect(await sendContact(idle, validForm())).toEqual({ status: "sent" });
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer re_test_key");
    expect(JSON.parse(init.body)).toEqual({
      from: "Portfolio <onboarding@resend.dev>",
      to: [person.email],
      reply_to: "ada@example.com",
      subject: "Portfolio message from Ada Lovelace",
      text: "Let's build something together.\n\n— Ada Lovelace <ada@example.com>",
    });
  });

  it("returns invalid with the typed values, without sending", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const data = validForm();
    data.set("email", "not-an-email");

    expect(await sendContact(idle, data)).toEqual({
      status: "invalid",
      values: { name: "Ada Lovelace", email: "not-an-email", message: "Let's build something together." },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("pretends success to bots and sends nothing", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const data = validForm();
    data.set("company", "Spam Co");

    expect(await sendContact(idle, data)).toEqual({ status: "sent" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails safely when the API key is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await sendContact(idle, validForm());
    expect(result.status).toBe("failed");
    expect(result.values?.message).toBe("Let's build something together.");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails when Resend refuses or can't be reached", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 422 })));
    expect((await sendContact(idle, validForm())).status).toBe("failed");

    visitorIp = "198.51.100.7";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));
    expect((await sendContact(idle, validForm())).status).toBe("failed");
  });

  it("allows three sends per visitor in ten minutes, then asks them to wait", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
    for (let i = 0; i < 3; i++) expect((await sendContact(idle, validForm())).status).toBe("sent");
    expect((await sendContact(idle, validForm())).status).toBe("tooMany");

    visitorIp = "198.51.100.99";
    expect((await sendContact(idle, validForm())).status).toBe("sent");
  });

  it("lets the visitor send again after the ten-minute window", async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
      for (let i = 0; i < 3; i++) await sendContact(idle, validForm());
      expect((await sendContact(idle, validForm())).status).toBe("tooMany");
      vi.advanceTimersByTime(10 * 60 * 1000 + 1);
      expect((await sendContact(idle, validForm())).status).toBe("sent");
    } finally {
      vi.useRealTimers();
    }
  });
});
