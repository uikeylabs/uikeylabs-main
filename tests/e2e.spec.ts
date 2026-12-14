import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "desktop-1280", width: 1280, height: 800 },
];

for (const vp of VIEWPORTS) {
  test.describe(`UIKEY LABS E2E (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test("Homepage renders cleanly with zero console errors and no horizontal overflow", async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });

      await page.goto("/");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("footer")).toContainText("UDYAM-MP-08-0052240");
      await expect(page.locator("footer")).toContainText("support@uikeylabs.com");
      await expect(page.locator('a[href*=".uikeylabs.com"]')).toHaveCount(0);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(overflow).toBe(false);
      expect(consoleErrors).toEqual([]);
    });

    test("Pricing page toggles INR/USD and shows Website Packages", async ({
      page,
    }) => {
      await page.goto("/pricing");
      await expect(page.locator("main")).toContainText("₹4,999");
      await expect(page.locator("main")).toContainText("₹9,999");
      await expect(page.locator("main")).toContainText("₹14,999");

      await page.getByRole("button", { name: /International \(USD \$\)/i }).click();
      await expect(page.locator("main")).toContainText("$149 USD");
      await expect(page.locator("main")).toContainText("$299 USD");
    });

    test("Compliance pages (/contact, /terms, /privacy, /refund-policy) load without login", async ({
      page,
    }) => {
      for (const route of ["/contact", "/terms", "/privacy", "/refund-policy"]) {
        const res = await page.goto(route);
        expect(res?.status()).toBe(200);
        await expect(page.locator("main")).toContainText("UIKEY LABS");
      }
    });

    test("Payment page defaults to INR Razorpay and toggles to USD PayPal cleanly", async ({
      page,
    }) => {
      await page.goto("/payment?tier=growth");
      const rzpBtn = page.getByRole("button", { name: /Pay ₹4,999 via Razorpay/i });
      await expect(rzpBtn).toBeVisible();
      await expect(rzpBtn).toBeDisabled();

      await page.getByRole("button", { name: /International \(USD \$\) • PayPal/i }).click();
      await expect(page.locator("main")).toContainText("$150 USD");
    });
  });
}
