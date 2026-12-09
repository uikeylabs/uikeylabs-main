import type { Metadata } from "next";
import { PricingView } from "@/components/PricingView";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent India (INR ₹) and International (USD $) SaaS subscription plans, credit packs, and web engineering packages by UIKEY LABS.",
  alternates: { canonical: "https://uikeylabs.com/pricing" },
};

export default function PricingPage() {
  return <PricingView />;
}
