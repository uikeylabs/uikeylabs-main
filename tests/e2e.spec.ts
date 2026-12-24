import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "phone-375", width: 375, height: 812, isMobile: true },
  { name: "laptop-1024", width: 1024, height: 768, isMobile: false },
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false },
];

for (const vp of VIEWPORTS) {
  test.describe(`UIKEY LABS E2E (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile });

    test("Homepage renders cleanly with About Us, tool screenshots, zero console errors, and no horizontal overflow", async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });

      await page.goto("/");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("#about")).toBeVisible();
      await expect(page.locator("#quick-enquiry")).toBeVisible();
      await expect(page.getByRole("link", { name: /Chat on WhatsApp/i })).toBeVisible();
      await expect(page.locator('img[src="/tool-merchant-qr.png"]')).toBeVisible();
      await expect(page.locator('img[src="/tool-quote.png"]')).toBeVisible();
      await expect(page.locator("footer")).toContainText("UDYAM-MP-08-0052240");
      await expect(page.locator("footer")).toContainText("support@uikeylabs.com");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(overflow).toBe(false);
      expect(consoleErrors).toEqual([]);
    });

    test("Language dropdown switches EN/HI/AR with RTL Arabic and persists choice", async ({
      page,
    }) => {
      await page.goto("/");
      const select = page.getByLabel("Select Language");
      await select.selectOption("ar");
      await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      await expect(page.locator("html")).toHaveAttribute("lang", "ar");

      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

      await page.getByLabel("Select Language").selectOption("en");
      await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    });

    test("Pricing page shows separate Pay now 50% and Balance 50% in INR & USD", async ({
      page,
    }) => {
      await page.goto("/pricing");
      await expect(page.locator("main")).toContainText("₹4,999");
      await expect(page.locator("main")).toContainText("₹9,999");
      await expect(page.locator("main")).toContainText("₹14,999");
      await expect(page.locator("main")).toContainText("Pay now (50% booking advance)");
      await expect(page.locator("main")).toContainText("Balance 50% (on website delivery)");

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

    test("Shop UPI QR Maker, Quotation PDF Tool, and Payment checkout links work", async ({
      page,
    }) => {
      await page.goto("/merchant-qr");
      await page.getByPlaceholder("e.g., Sharma Medical Store").fill("Apex Clinic");
      await page.getByPlaceholder("e.g., yourshop@okaxis or 98xxxxxxxx@ybl").fill("apex@ybl");
      await expect(page.locator('img[alt="Merchant UPI QR Code"]')).toBeVisible();

      await page.goto("/quote");
      await expect(page.locator('img[alt="Official Quotation UPI QR"]')).toBeVisible();
      await page.getByRole("button", { name: /Global \(USD \$\)/i }).click();
      await expect(page.locator('img[alt="PayPal Checkout QR"]')).toBeVisible();

      await page.goto("/payment?tier=growth&currency=inr");
      const rzpBtn = page.getByRole("button", { name: /Pay ₹4,999 via Razorpay/i });
      await expect(rzpBtn).toBeVisible();
      await expect(rzpBtn).toBeDisabled();
    });

    test("Currency isolation: India shows only ₹, International shows only $ + PayPal, and preference persists", async ({
      page,
    }) => {
      await page.goto("/");
      // Default India (INR): ₹ visible, $ not in demo cards, pricing cards, or quick enquiry
      const currencySelect = page.getByLabel("Select Currency");
      await expect(currencySelect).toHaveValue("inr");
      await expect(page.locator("#demos article").first()).toContainText("₹9,999");
      await expect(page.locator("#demos article").first()).not.toContainText("$");
      await expect(page.locator("#pricing article").first()).toContainText("₹4,999");
      await expect(page.locator("#pricing article").first()).not.toContainText("$");
      await expect(page.locator("#quick-enquiry")).toContainText("₹9,999");
      await expect(page.locator("#quick-enquiry")).not.toContainText("$");

      // Switch to International (USD)
      await currencySelect.selectOption("usd");
      await expect(page.locator("#demos article").first()).toContainText("$299 USD");
      await expect(page.locator("#demos article").first()).not.toContainText("₹");
      await expect(page.locator("#pricing article").first()).toContainText("$149 USD");
      await expect(page.locator("#pricing article").first()).not.toContainText("₹");
      await expect(page.locator("#quick-enquiry")).toContainText("$299 USD");
      await expect(page.locator("#quick-enquiry")).not.toContainText("₹");

      // Preference persists across /quote and /payment
      await page.goto("/quote");
      const quoteCard = page.locator("main section").nth(1);
      await expect(quoteCard).toContainText("$299 USD");
      await expect(quoteCard).toContainText("PayPal Checkout");
      await expect(quoteCard).not.toContainText("₹");

      await page.goto("/payment?tier=growth");
      await expect(page.locator("main")).toContainText("$150 USD");
      await expect(page.locator("main")).toContainText("PayPal");
      await expect(page.locator("main")).not.toContainText("Direct UPI QR");

      // Switch back to India (INR)
      await page.getByRole("button", { name: /India \(INR ₹\)/i }).click();
      await expect(page.locator("main")).toContainText("₹4,999");
      await expect(page.locator("main")).toContainText("Direct UPI QR");
    });

    test("Demos have Sample demo badge, WhatsApp booking, and no copied K-12 text on law/salon/wedding", async ({
      page,
    }) => {
      for (const demoPath of ["/demos/law.html", "/demos/salon.html", "/demos/wedding.html"]) {
        await page.goto(demoPath);
        await expect(page.locator("body")).toContainText("Sample demo");
        await expect(page.locator("body")).toContainText("Aisi website chahiye?");
        await expect(page.locator("body")).not.toContainText("K–12");
      }
    });
  });
}
