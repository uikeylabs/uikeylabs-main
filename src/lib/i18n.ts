export type SupportedLang = "en" | "hi" | "ar";

export const LANGUAGE_LABELS: Record<SupportedLang, string> = {
  en: "English (EN)",
  hi: "हिन्दी (HI)",
  ar: "العربية (AR)",
};

export interface SiteTranslations {
  navDemos: string;
  navTools: string;
  navPricing: string;
  navPortal: string;
  navSignIn: string;
  navStartProject: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroExploreDemos: string;
  heroViewPackages: string;
  trust1: string;
  trust2: string;
  trust3: string;
  demosHeading: string;
  demosSubheading: string;
  pricingHeading: string;
  pricingSubheading: string;
  payNowLabel: string;
  balanceLabel: string;
  deliveryLabel: string;
  aboutHeading: string;
  aboutSubheading: string;
  toolsHeading: string;
  toolsSubheading: string;
}

export const TRANSLATIONS: Record<SupportedLang, SiteTranslations> = {
  en: {
    navDemos: "Websites & Demos",
    navTools: "Free Tools",
    navPricing: "Pricing",
    navPortal: "Portal",
    navSignIn: "Sign In",
    navStartProject: "Start a Project",
    heroBadge: "AI Software & Web Engineering Lab • India",
    heroTitle: "High-Speed Business Websites & Privacy-First Browser Tools.",
    heroSubtitle:
      "UIKEY LABS builds fast mobile-first business websites with WhatsApp booking funnels and zero-upload browser utilities.",
    heroExploreDemos: "Explore Live Demos",
    heroViewPackages: "View Website Packages",
    trust1: "Mobile-First Speed",
    trust2: "Privacy-First Browser Tools",
    trust3: "50% Booking Advance",
    demosHeading: "9 Industry Website Demos",
    demosSubheading:
      "Sample demos with fictional data to preview responsive layouts and WhatsApp lead funnels.",
    pricingHeading: "Transparent Website Packages",
    pricingSubheading:
      "Clear total price with 50% booking advance now and 50% balance on website delivery.",
    payNowLabel: "Pay now (50% booking advance)",
    balanceLabel: "Balance 50% (on website delivery)",
    deliveryLabel: "Delivery timeline",
    aboutHeading: "About UIKEY LABS",
    aboutSubheading:
      "Registered Sole Proprietorship (UDYAM-MP-08-0052240) in Betul, Madhya Pradesh, India. We engineer fast business websites and free, privacy-first browser utilities.",
    toolsHeading: "Real Browser Tools Built by UIKEY LABS",
    toolsSubheading:
      "Live screenshots of our working utilities — try them free directly in your browser with zero server uploads.",
  },
  hi: {
    navDemos: "वेबसाइट और डेमो",
    navTools: "फ्री टूल्स",
    navPricing: "प्राइसिंग",
    navPortal: "पोर्टल",
    navSignIn: "साइन इन",
    navStartProject: "प्रोजेक्ट शुरू करें",
    heroBadge: "AI सॉफ्टवेयर और वेब इंजीनियरिंग लैब • भारत",
    heroTitle: "तेज़ बिज़नेस वेबसाइट्स और प्राइवेसी-फर्स्ट ब्राउज़र टूल्स।",
    heroSubtitle:
      "UIKEY LABS मोबाइल-फर्स्ट बिज़नेस वेबसाइट्स, WhatsApp बुकिंग फ़नल और बिना सर्वर अपलोड वाले फ्री ब्राउज़र टूल्स बनाता है।",
    heroExploreDemos: "लाइव डेमो देखें",
    heroViewPackages: "वेबसाइट पैकेज देखें",
    trust1: "तेज़ मोबाइल लोड",
    trust2: "प्राइवेसी-फर्स्ट टूल्स",
    trust3: "50% बुकिंग एडवांस",
    demosHeading: "9 इंडस्ट्री वेबसाइट डेमो",
    demosSubheading:
      "फ़िक्शनल डेटा के साथ सैंपल डेमो — मोबाइल-रेस्पॉन्सिव डिज़ाइन और WhatsApp लीड फ़नल देखने के लिए।",
    pricingHeading: "साफ़ और पारदर्शी वेबसाइट पैकेज",
    pricingSubheading:
      "अभी सिर्फ 50% बुकिंग एडवांस दें और बाकी 50% वेबसाइट डिलीवरी पर।",
    payNowLabel: "अभी पे करें (50% बुकिंग एडवांस)",
    balanceLabel: "बाकी 50% (वेबसाइट डिलीवरी पर)",
    deliveryLabel: "डिलीवरी समय",
    aboutHeading: "UIKEY LABS के बारे में",
    aboutSubheading:
      "बैतूल, मध्य प्रदेश (भारत) में पंजीकृत Sole Proprietorship (UDYAM-MP-08-0052240)। हम तेज़ बिज़नेस वेबसाइट्स और फ्री प्राइवेसी-फर्स्ट टूल्स बनाते हैं।",
    toolsHeading: "UIKEY LABS के असली ब्राउज़र टूल्स",
    toolsSubheading:
      "हमारे लाइव टूल्स के असली स्क्रीनशॉट — बिना किसी सर्वर अपलोड के सीधे अपने ब्राउज़र में फ्री उपयोग करें।",
  },
  ar: {
    navDemos: "المواقع والنماذج",
    navTools: "أدوات مجانية",
    navPricing: "الأسعار",
    navPortal: "بوابة العميل",
    navSignIn: "تسجيل الدخول",
    navStartProject: "ابدأ مشروعك",
    heroBadge: "مختبر هندسة الويب والبرمجيات • الهند",
    heroTitle: "مواقع أعمال فائقة السرعة وأدوات متصفح تحفظ الخصوصية.",
    heroSubtitle:
      "تبني UIKEY LABS مواقع أعمال سريعة متوافقة مع الجوال مع نماذج حجز واتساب وأدوات متصفح مجانية بدون رفع ملفات.",
    heroExploreDemos: "استكشف النماذج الحية",
    heroViewPackages: "عرض باقات المواقع",
    trust1: "سرعة عالية للجوال",
    trust2: "أدوات تحفظ الخصوصية",
    trust3: "دفعة مقدمة 50%",
    demosHeading: "9 نماذج لمواقع القطاعات",
    demosSubheading:
      "نماذج تجريبية ببيانات افتراضية لمعاينة التصميم المتجاوب ومسار الحجز عبر واتساب.",
    pricingHeading: "باقات مواقع شفافة",
    pricingSubheading:
      "ادفع 50% دفعة حجز الآن و50% المتبقية عند تسليم الموقع.",
    payNowLabel: "ادفع الآن (50% دفعة حجز)",
    balanceLabel: "المتبقي 50% (عند تسليم الموقع)",
    deliveryLabel: "مدة التسليم",
    aboutHeading: "عن UIKEY LABS",
    aboutSubheading:
      "مؤسسة فردية مسجلة (UDYAM-MP-08-0052240) في الهند. نطور مواقع أعمال سريعة وأدوات متصفح مجانية تحمي خصوصيتك.",
    toolsHeading: "أدوات حقيقية من تطوير UIKEY LABS",
    toolsSubheading:
      "لقطات حية لأدواتنا العاملة — جربها مجاناً مباشرة في متصفحك.",
  },
};
