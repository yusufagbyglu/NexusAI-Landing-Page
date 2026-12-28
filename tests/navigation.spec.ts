import { expect, test, type Page } from "@playwright/test";

const sections = [
  { link: "Features", heading: "Answer common questions without the wait" },
  { link: "Pricing", heading: "Pricing" },
  { link: "FAQ", heading: "Frequently Asked Questions" },
];

// The header is sticky, so a heading can be on screen but hidden behind it.
async function expectHeadingBelowHeader(page: Page, name: string) {
  const heading = page.getByRole("heading", { name, exact: true });
  await expect(heading).toBeInViewport();

  const header = await page.getByRole("banner").boundingBox();
  const box = await heading.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("every in-page link points to an existing section", async ({ page }) => {
  const links = page.locator('a[href^="#"]');
  const hrefs = await links.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute("href")!),
  );

  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of new Set(hrefs)) {
    await expect(page.locator(href), `target of ${href}`).toHaveCount(1);
  }
});

for (const { link, heading } of sections) {
  test(`header link opens the ${link} section`, async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("link", { name: link }).click();
    await expectHeadingBelowHeader(page, heading);
  });
}

test.describe("on a phone", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const { link, heading } of sections) {
    test(`menu closes and opens the ${link} section`, async ({ page }) => {
      await page.getByRole("button", { name: "Open menu" }).click();

      const nav = page.getByRole("navigation", { name: "Main" });
      await nav.getByRole("link", { name: link }).click();

      await expect(nav).toBeHidden();
      await expectHeadingBelowHeader(page, heading);
    });
  }
});
