import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, watchErrors } from "./helpers";

const order = ["thenexus", "thehunt", "thevault", "thesight"];
const names: Record<string, string> = { thenexus: "TheNexus", thehunt: "TheHunt", thevault: "TheVault", thesight: "TheSight" };

for (const [i, slug] of order.entries()) {
  test(`${names[slug]} page shows the app and links to the next one`, async ({ page }) => {
    const checkErrors = watchErrors(page);
    await page.goto(`/apps/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(names[slug]);
    await expect(page).toHaveTitle(new RegExp(names[slug]));
    await expect(page.getByRole("link", { name: new RegExp(`^Open ${names[slug]}`) })).toHaveAttribute("target", "_blank");
    await expectNoSidewaysScroll(page);

    const next = order[(i + 1) % order.length];
    await page.getByRole("link", { name: new RegExp(names[next]) }).last().click();
    await expect(page).toHaveURL(new RegExp(`/apps/${next}$`));
    checkErrors();
  });
}

test("an unknown address returns 404 with the site's own not-found page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back to the home page" })).toHaveAttribute("href", "/");
});

// With Cache Components the page starts streaming before the slug is checked, so the first visit can be a 200 (accepted risk, docs/SECURITY.md).
test("an unknown app shows the not-found page and isn't indexed", async ({ page }) => {
  await page.goto("/apps/does-not-exist");
  await expect(page.getByRole("link", { name: "Back to the home page" })).toBeVisible();
  await expect(page.getByText(/could not be found/i)).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("search engines get robots.txt, a sitemap of every page, and sharing tags", async ({ page, request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const slug of order) expect(sitemap).toContain(`/apps/${slug}</loc>`);

  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await page.goto("/apps/thevault");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /thevault/);
});
