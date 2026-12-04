import { expect, test } from "@playwright/test";

// None of these submit a valid form, so nothing is sent to Resend.
const heading = "Good things start here.";

test.beforeEach(async ({ page }) => {
  await page.goto("/#contact");
});

test("the heading is a mailto link that opens the pop-up instead", async ({ page }) => {
  const trigger = page.locator("#contact").getByRole("link", { name: new RegExp(heading.replace(".", "\\.")) });
  await expect(trigger).toHaveAttribute("href", /^mailto:/);
  await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");

  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Let's connect." });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel("Name")).toBeFocused();
  await expect(dialog.getByLabel("Message")).toHaveAttribute("placeholder", "Got something to talk about?");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await trigger.click();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
});

test("the browser blocks an empty form before it is sent", async ({ page }) => {
  await page.locator("#contact a[aria-haspopup]").click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Send message" }).click();
  await expect(dialog.getByLabel("Name")).toHaveJSProperty("validity.valueMissing", true);
  await expect(dialog.locator("[aria-live]")).toHaveText("");
});

test("the server rejects bad input and keeps what was typed", async ({ page }) => {
  await page.locator("#contact a[aria-haspopup]").click();
  const dialog = page.getByRole("dialog");
  await dialog.locator("form").evaluate((f: HTMLFormElement) => (f.noValidate = true));
  await dialog.getByLabel("Name").fill("Ada");
  await dialog.getByLabel("Email").fill("not-an-email");
  await dialog.getByLabel("Message").fill("Too short");
  await dialog.getByRole("button", { name: "Send message" }).click();

  await expect(dialog.locator("[aria-live]")).toContainText("valid email");
  await expect(dialog.getByLabel("Name")).toHaveValue("Ada");
  await expect(dialog.getByLabel("Email")).toHaveValue("not-an-email");
  await expect(dialog.getByLabel("Message")).toHaveValue("Too short");
});

test("a bot that fills the hidden field gets a fake thank-you", async ({ page }) => {
  await page.locator("#contact a[aria-haspopup]").click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill("Bot");
  await dialog.getByLabel("Email").fill("bot@example.com");
  await dialog.getByLabel("Message").fill("Buy cheap followers now!");
  await dialog.locator('input[name="company"]').evaluate((el: HTMLInputElement) => (el.value = "Spam Co"));
  await dialog.getByRole("button", { name: "Send message" }).click();

  await expect(dialog.locator("[aria-live]")).toContainText("on its way");
  await expect(dialog.getByLabel("Name")).toHaveValue("");
});

test("the hint shows on hover, or all the time on touch screens", async ({ page, isMobile }) => {
  const hint = page.locator("#contact").getByText("Send me a message");
  if (isMobile) {
    await expect(hint).toHaveCSS("opacity", "1");
    return;
  }
  await expect(hint).toHaveCSS("opacity", "0");
  await page.locator("#contact a[aria-haspopup]").hover();
  await expect(hint).toHaveCSS("opacity", "1");
});
