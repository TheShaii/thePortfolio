import { describe, expect, it } from "vitest";
import { apps } from "@/content/apps";
import { cvFile, socials } from "@/content/site";

describe("apps content", () => {
  it("lists the four live apps in display order", () => {
    expect(apps.map((a) => a.slug)).toEqual(["thenexus", "thehunt", "thevault", "thesight"]);
  });

  it("gives every app a unique slug, an https link and the text the cards need", () => {
    expect(new Set(apps.map((a) => a.slug)).size).toBe(apps.length);
    for (const app of apps) {
      expect(app.slug, app.name).toMatch(/^[a-z0-9-]+$/);
      expect(new URL(app.url).protocol, app.name).toBe("https:");
      for (const text of [app.name, app.line, app.summary, app.kind, app.prompt]) expect(text.trim(), app.name).not.toBe("");
      expect(app.tech.length, app.name).toBeGreaterThan(0);
      expect(app.image, app.name).toBeTruthy();
    }
  });
});

describe("site links", () => {
  it("links to the profiles over https", () => {
    for (const s of socials) expect(new URL(s.href).protocol, s.label).toBe("https:");
  });

  it("serves the CV from public/ under the download name", () => {
    expect(cvFile.href).toBe(`/${cvFile.downloadName}`);
  });
});
