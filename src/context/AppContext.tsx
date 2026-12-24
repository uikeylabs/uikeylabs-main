"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { SupportedLang } from "@/lib/i18n";

export type ThemeMode = "light" | "dark";
export type Language = SupportedLang;
export type CurrencyRegion = "inr" | "usd";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "client" | "admin";
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  currency: CurrencyRegion;
  setCurrency: (next: CurrencyRegion) => void;
  user: AuthUser | null;
  setUser: (u: AuthUser | null) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (v: boolean) => void;
  projectModalOpen: boolean;
  setProjectModalOpen: (v: boolean) => void;
  selectedPackage: string;
  openProjectModal: (pkg?: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function applyDocumentLang(lang: Language) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [lang, setLangState] = useState<Language>("en");
  const [currency, setCurrencyState] = useState<CurrencyRegion>("inr");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("growth");

  useEffect(() => {
    const savedTheme = localStorage.getItem("uikey_theme") as ThemeMode | null;
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme: ThemeMode = savedTheme
      ? savedTheme === "dark"
        ? "dark"
        : "light"
      : prefersDark
      ? "dark"
      : "light";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    const savedLang = localStorage.getItem("uikey_lang") as Language | null;
    let resolvedLang: Language = "en";
    if (savedLang === "hi" || savedLang === "en" || savedLang === "ar") {
      resolvedLang = savedLang;
    } else if (typeof navigator !== "undefined" && navigator.language) {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith("hi")) resolvedLang = "hi";
      else if (browserLang.startsWith("ar")) resolvedLang = "ar";
    }
    setLangState(resolvedLang);
    applyDocumentLang(resolvedLang);

    const savedCurrency = localStorage.getItem("uikey_currency");
    if (savedCurrency === "usd" || savedCurrency === "inr") {
      setCurrencyState(savedCurrency);
    }

    fetch("/api/auth", { method: "GET" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && data?.user) {
          setUser(data.user);
        }
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      localStorage.setItem("uikey_theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem("uikey_lang", next);
    applyDocumentLang(next);
  };

  const toggleLang = () => {
    const order: Language[] = ["en", "hi", "ar"];
    const next = order[(order.indexOf(lang) + 1) % order.length];
    setLang(next);
  };

  const setCurrency = (next: CurrencyRegion) => {
    setCurrencyState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("uikey_currency", next);
    }
  };

  const openProjectModal = (pkg = "growth") => {
    setSelectedPackage(pkg);
    setProjectModalOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        toggleLang,
        currency,
        setCurrency,
        user,
        setUser,
        authModalOpen,
        setAuthModalOpen,
        projectModalOpen,
        setProjectModalOpen,
        selectedPackage,
        openProjectModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
