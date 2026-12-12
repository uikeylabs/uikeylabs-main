import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Official support & compliance desk for UIKEY LABS (UDYAM-MP-08-0052240). Reach us at support@uikeylabs.com or +91 8770912734.",
  alternates: {
    canonical: "https://uikeylabs.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
