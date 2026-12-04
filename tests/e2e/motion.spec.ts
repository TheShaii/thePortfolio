import { expect, test } from "@playwright/test";

test("with reduced motion the hero and timeline don't pin and the hand stands still", async ({ page }, info) => {
  test.skip(info.project.name !== "reduced-motion", "Reduced-motion project only.");
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 400));
  const hero = page.locator("section", { has: page.locator("[data-zoom-title]") });
  await expect(hero).not.toHaveCSS("position", "fixed");

  const track = page.locator("#resume ol");
  await expect(track).toHaveCSS("display", "grid");

  const animations = await page.evaluate(() =>
    document.getAnimations().filter((a) => "animationName" in a && /tap-/.test((a as CSSAnimation).animationName)).length,
  );
  expect(animations).toBe(0);
});

test("on desktop the hero pins under the header from the first scroll", async ({ page, isMobile }, info) => {
  test.skip(isMobile || info.project.name === "reduced-motion", "Desktop motion only.");
  await page.goto("/");
  await page.waitForFunction(() => document.fonts.status === "loaded");
  const headerHeight = await page.locator("header").evaluate((h) => (h as HTMLElement).offsetHeight);
  await page.mouse.wheel(0, 40);
  const hero = page.locator("section", { has: page.locator("[data-zoom-title]") });
  await expect.poll(async () => hero.evaluate((s) => getComputedStyle(s).position)).toBe("fixed");
  expect(Math.round((await hero.boundingBox())!.y)).toBe(headerHeight);
});
