import { expect, test } from "@playwright/test";

test("annual billing shows the lower price", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("19€")).toBeVisible();

  await page.getByRole("switch").click();

  await expect(page.getByText("15€")).toBeVisible();
  await expect(page.getByText("19€")).toBeHidden();
});
