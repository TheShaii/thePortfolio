import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

async function scan(page: import("@playwright/test").Page, include?: string) {
  const builder = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]);
  const results = await (include ? builder.include(include) : builder).analyze();
  return results.violations.map((v) => `${v.impact} · ${v.id}: ${v.help} (${v.nodes.length}) → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
}

test("home page has no accessibility violations", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(1500); // let the entrance animations finish
  expect(await scan(page)).toEqual([]);
});

test("an app page has no accessibility violations", async ({ page }) => {
  await page.goto("/apps/thevault");
  await page.waitForTimeout(800);
  expect(await scan(page)).toEqual([]);
});

test("the open contact pop-up has no accessibility violations", async ({ page }) => {
  await page.goto("/#contact");
  await page.locator("#contact a[aria-haspopup]").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await scan(page, "dialog")).toEqual([]);
});
