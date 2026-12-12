import type { Metadata } from "next";
import { HomeSections } from "@/components/HomeSections";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://uikeylabs.com/",
  },
};

const HOME_FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is UIKEY LABS and what services does it provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UIKEY LABS (UDYAM-MP-08-0052240) is an AI Software and Web Engineering Lab in India that builds high-speed business websites, AI automation workflows (UikeyLeads, DMFlow, UikeyPulse, Uikey Studio), and privacy-first browser utilities.",
      },
    },
    {
      "@type": "Question",
      name: "Is Uikey PDF Suite free and safe for sensitive documents?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Uikey PDF Suite (https://pdf.uikeylabs.com/) is 100% free and privacy-first. All PDF merging, splitting, compressing, and conversion run locally inside your browser with zero server uploads.",
      },
    },
    {
      "@type": "Question",
      name: "What can I do with UIKEY Voice AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UIKEY Voice AI (https://tts.uikeylabs.com/) is a multi-language AI voice studio for generating natural-sounding voiceovers and audio narration across Indian and global languages directly online.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_LD) }}
      />
      <HomeSections />
    </>
  );
}
