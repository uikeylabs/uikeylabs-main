/**
 * Privacy-friendly, cookie-free conversion event tracker.
 * Sends anonymized event names without storing PII or browser cookies.
 */
export function trackEvent(event: string, label?: string): void {
  if (typeof window === "undefined") return;
  const payload = JSON.stringify({
    event,
    path: window.location.pathname,
    label: label || "",
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
    } else {
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}
