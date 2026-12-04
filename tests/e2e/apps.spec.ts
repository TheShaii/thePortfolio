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

test("an unknown app shows the not-found page and isn't indexed", async ({ page }) => {
  await page.goto("/apps/does-not-exist");
  await expect(page.getByText(/could not be found/i)).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
