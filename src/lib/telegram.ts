/**
 * Server-only Telegram Bot notification helper.
 * Uses TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID from server environment variables.
 */
export async function sendTelegramAlert(text: string): Promise<{ sent: boolean; error?: string }> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    return { sent: false, error: "TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured" };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      return { sent: false, error: `Telegram API ${res.status}: ${errBody.slice(0, 120)}` };
    }

    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : "Network error" };
  }
}

export function buildTodayOffersMessage(): string {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return [
    `<b>UIKEY LABS — Today's Best Offers (${today})</b>`,
    ``,
    `1. <b>Starter</b>: ₹4,999 (Reg. ₹9,999) | $149 USD`,
    `   • 1-Page Site + WhatsApp Funnel • 50% Advance: ₹2,499 / $75`,
    `2. <b>Growth (Recommended)</b>: ₹9,999 (Reg. ₹19,999) | $299 USD`,
    `   • 5-Page Custom Site + Google Map Setup • 50% Advance: ₹4,999 / $150`,
    `3. <b>Pro + Local SEO</b>: ₹14,999 (Reg. ₹29,999) | $499 USD`,
    `   • 5–8 Pages + JSON-LD Local SEO + 3-Mo Reports • 50% Advance: ₹7,499 / $250`,
    ``,
    `<b>Quick Links:</b>`,
    `• Pricing: https://uikeylabs.com/pricing`,
    `• Checkout: https://uikeylabs.com/payment`,
    `• Quote PDF: https://uikeylabs.com/quote`,
    `• Admin Inbox: https://uikeylabs.com/admin`,
  ].join("\n");
}
