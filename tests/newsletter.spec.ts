import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("a valid address opens the email preview", async ({ page }) => {
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByRole("button", { name: "Subscribe" }).click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog
      .frameLocator('iframe[title="Welcome email preview"]')
      .getByText("Hi test@example.com"),
  ).toBeVisible();
});

test("the preview manages keyboard focus", async ({ page }) => {
  const email = page.getByLabel("Email", { exact: true });
  await email.fill("test@example.com");
  await email.press("Enter");

  const dialog = page.getByRole("dialog");
  await expect(
    dialog.getByRole("button", { name: "Close preview" }),
  ).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(email).toBeFocused();
});

test("the server rejects an invalid address", async ({ page }) => {
  // Browsers accept an address without a top-level domain; our schema does not.
  await page.getByLabel("Email", { exact: true }).fill("test@example");
  await page.getByRole("button", { name: "Subscribe" }).click();

  await expect(
    page.getByText("Please enter a valid email address."),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
});
