import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

test("XSS sanitization strips script tags and control characters", () => {
  const sanitize = (input, maxLength = 500) =>
    typeof input !== "string"
      ? ""
      : input
          .replace(/\0/g, "")
          .replace(/<[^>]*>?/gm, "")
          .replace(/[\u0000-\u001F\u007F]/g, " ")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, maxLength);

  const dirty = '<script>alert("xss")</script>Hello\u0007 World';
  assert.equal(sanitize(dirty), 'alert("xss")Hello World');
});

test("AES-256-GCM encryption roundtrip preserves metadata", () => {
  const key = crypto.createHash("sha256").update("unit-test-secret-key").digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const payload = { phone: "8770912734", tier: "growth" };
  const enc = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  const dec = JSON.parse(Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8"));
  assert.deepEqual(dec, payload);
});

test("Sliding-window rate limiter enforces 5 requests per window", () => {
  const store = new Map();
  const check = (ip, max = 5, windowMs = 60_000) => {
    const now = Date.now();
    const recent = (store.get(ip) ?? []).filter((t) => t > now - windowMs);
    if (recent.length >= max) return false;
    recent.push(now);
    store.set(ip, recent);
    return true;
  };

  for (let i = 0; i < 5; i++) assert.equal(check("1.2.3.4"), true);
  assert.equal(check("1.2.3.4"), false);
  assert.equal(check("5.6.7.8"), true);
});

test("Razorpay HMAC-SHA256 signature verification validates authentic signatures", () => {
  const secret = "rzp_test_secret_123";
  const orderId = "order_Test123";
  const paymentId = "pay_Test456";
  const sig = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");

  const expected = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  assert.equal(
    crypto.timingSafeEqual(Buffer.from(sig, "utf8"), Buffer.from(expected, "utf8")),
    true
  );

  const tampered = crypto.createHmac("sha256", "wrong_secret").update(`${orderId}|${paymentId}`).digest("hex");
  assert.equal(
    crypto.timingSafeEqual(Buffer.from(tampered, "utf8"), Buffer.from(expected, "utf8")),
    false
  );
});
