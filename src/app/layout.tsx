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
