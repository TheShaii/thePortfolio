import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, watchErrors } from "./helpers";

test("home page loads every section without errors or sideways scroll", async ({ page }) => {
  const checkErrors = watchErrors(page);
  await page.goto("/");
  await expect(page).toHaveTitle(/Shaira Andrea Santos/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Builder by passion.");
  for (const id of ["resume", "about", "apps", "contact"]) await expect(page.locator(`#${id}`)).toBeAttached();

  // Scroll through so the pinned hero and timeline run, then check the width at the bottom too.
  for (let y = 0; y <= 6; y++) {
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(100);
  }
  await expectNoSidewaysScroll(page);
  checkErrors();
});

test("the header stays at the top while scrolling", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect.poll(async () => (await page.locator("header").boundingBox())?.y).toBe(0);
  await expect(page.locator("header").getByRole("link", { name: "Shaira Andrea Santos" })).toBeVisible();
});

test("nav links jump to their sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "Phones use the burger menu (tested below).");
  await page.goto("/");
  for (const [label, id] of [["About", "about"], ["Apps", "apps"], ["Resume", "resume"], ["Contact", "contact"]]) {
    await page.locator("header nav").getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test("both Download CV buttons save the PDF under its name", async ({ page, request }) => {
  await page.goto("/");
  const links = page.getByRole("link", { name: "Download CV" });
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("href", "/ShairaAndreaSantos_CV.pdf");
    await expect(link).toHaveAttribute("download", "ShairaAndreaSantos_CV.pdf");
  }
  const pdf = await request.get("/ShairaAndreaSantos_CV.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toBe("application/pdf");
});

test("each app row opens the live app in a new tab and links to its page", async ({ page }) => {
  await page.goto("/#apps");
  const section = page.locator("#apps");
  for (const name of ["TheNexus", "TheHunt", "TheVault", "TheSight"]) {
    const open = section.getByRole("link", { name: new RegExp(`^Open ${name}`) });
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", /noopener/);
    await expect(open).toHaveAttribute("href", /^https:\/\//);
  }
  await section.getByRole("link", { name: /How it works/ }).first().click();
  await expect(page).toHaveURL(/\/apps\/thenexus$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("TheNexus");
});

test("footer links to GitHub and LinkedIn in a new tab", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("#contact");
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/TheShaii");
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/in\//);
  for (const link of await footer.locator("a[target=_blank]").all()) await expect(link).toHaveAttribute("rel", "noopener noreferrer");
});

test("on phones the burger menu opens the nav, jumps to a section and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The burger menu is for phones only.");
  await page.goto("/");
  const burger = page.getByRole("button", { name: "Open menu" });
  await expect(burger).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#mobile-menu")).toBeHidden();

  await burger.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  const menu = page.locator("#mobile-menu");
  await expect(menu.getByRole("link")).toHaveText(["Apps", "About", "Resume", "Contact"]);

  await menu.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(menu).toBeHidden();
  await expect(page.locator("#about")).toBeInViewport();

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});

test("the burger menu is hidden on larger screens", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop and laptop only.");
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
});
