import type { Metadata } from "next";
import { HomeSections } from "@/components/HomeSections";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://uikeylabs.com/",
  },
};

export default function HomePage() {
  return <HomeSections />;
}
