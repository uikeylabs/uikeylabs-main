import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthModal, ProjectInquiryModal } from "@/components/Modals";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://uikeylabs.com"),
  title: {
    default: "UIKEY LABS | High-Speed Business Websites & AI Automation Tools",
    template: "%s | UIKEY LABS",
  },
  description:
    "AI Software & Web Engineering Lab building high-speed business websites, privacy-first browser utilities, and AI automation systems in India.",
  alternates: {
    canonical: "https://uikeylabs.com/",
  },
  openGraph: {
    title: "UIKEY LABS | High-Speed Business Websites & AI Automation Tools",
    description:
      "High-speed business websites, privacy-first browser utilities, and AI automation tools engineered by UIKEY LABS.",
    url: "https://uikeylabs.com/",
    siteName: "UIKEY LABS",
    images: [{ url: "/uikeylabs-logo.jpg", width: 512, height: 512 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UIKEY LABS | High-Speed Business Websites & AI Automation Tools",
    description:
      "AI Software & Web Engineering Lab building fast business websites and privacy-first browser utilities.",
    images: ["/uikeylabs-logo.jpg"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/uikeylabs-logo.jpg",
    apple: "/uikeylabs-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('uikey_theme');if(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches){t='dark';}if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://uikeylabs.com/#organization",
                  name: "UIKEY LABS",
                  url: "https://uikeylabs.com/",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://uikeylabs.com/uikeylabs-logo.jpg",
                  },
                  email: "support@uikeylabs.com",
                  telephone: "+91-8770912734",
                  sameAs: [
                    "https://dmflow.uikeylabs.com",
                    "https://leads.uikeylabs.com",
                    "https://pulse.uikeylabs.com",
                    "https://tts.uikeylabs.com",
                    "https://pdf.uikeylabs.com",
                    "https://studio.uikeylabs.com",
                    "https://srt.uikeylabs.com",
                    "https://vault.uikeylabs.com",
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "UIKEY LABS Software & AI Ecosystem",
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "DMFlow",
                          url: "https://dmflow.uikeylabs.com",
                          applicationCategory: "BusinessApplication",
                          description:
                            "Multi-platform AI Direct-Message & Comment Automation for Instagram & Facebook.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "UikeyLeads",
                          url: "https://leads.uikeylabs.com",
                          applicationCategory: "BusinessApplication",
                          description:
                            "B2B & Local Business Lead Generation Engine with Online Booking.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "UikeyPulse",
                          url: "https://pulse.uikeylabs.com",
                          applicationCategory: "DeveloperApplication",
                          description:
                            "Automated Workflows, Webhook Triggers & Cron Job Scheduling.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "Uikey Voice AI",
                          url: "https://tts.uikeylabs.com",
                          applicationCategory: "MultimediaApplication",
                          description:
                            "Multi-Language AI Text-to-Speech & Natural Voice Studio.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "Uikey PDF Suite",
                          url: "https://pdf.uikeylabs.com",
                          applicationCategory: "UtilitiesApplication",
                          description:
                            "Zero-Upload, Browser-Based Privacy-First PDF Editor & Utilities.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "Uikey AI Studio",
                          url: "https://studio.uikeylabs.com",
                          applicationCategory: "MultimediaApplication",
                          description:
                            "AI Creative Media, Image & Visual Production Studio.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "Uikey Sync",
                          url: "https://srt.uikeylabs.com",
                          applicationCategory: "MultimediaApplication",
                          description:
                            "Free AI Song & Audio to Time-Synced SRT / LRC Subtitle Generator.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "SoftwareApplication",
                          name: "Uikey Vault",
                          url: "https://vault.uikeylabs.com",
                          applicationCategory: "UtilitiesApplication",
                          description: "Secure Cloud Storage & Digital Asset Vault.",
                        },
                      },
                    ],
                  },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress:
                      "96, Mehkar, P.H. No. 54, Mehkar, Block: Ghodadongri",
                    addressLocality: "Ghodadongri, Betul",
                    addressRegion: "Madhya Pradesh",
                    postalCode: "460443",
                    addressCountry: "IN",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://uikeylabs.com/#website",
                  name: "UIKEY",
                  alternateName: "UIKEY LABS",
                  url: "https://uikeylabs.com/",
                  publisher: {
                    "@id": "https://uikeylabs.com/#organization",
                  },
                },
                {
                  "@type": "Service",
                  "@id": "https://uikeylabs.com/#service",
                  name: "High-Speed Business Website Engineering & AI Automation",
                  serviceType: "Web Development & AI SaaS",
                  provider: {
                    "@id": "https://uikeylabs.com/#organization",
                  },
                  areaServed: ["IN", "Global"],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
          <ProjectInquiryModal />
          <AuthModal />
        </AppProvider>
      </body>
    </html>
  );
}
