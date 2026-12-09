"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type Language = "en" | "hi";
export type PricingRegion = "in" | "intl";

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
  toggleLang: () => void;
  region: PricingRegion;
  setRegion: (r: PricingRegion) => void;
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

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [lang, setLang] = useState<Language>("en");
  const [region, setRegionState] = useState<PricingRegion>("in");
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
    if (savedLang === "hi" || savedLang === "en") {
      setLang(savedLang);
    }

    const savedRegion = localStorage.getItem("uikey_region") as PricingRegion | null;
    if (savedRegion === "in" || savedRegion === "intl") {
      setRegionState(savedRegion);
    } else {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (tz && !tz.includes("Kolkata") && !tz.includes("Calcutta")) {
          setRegionState("intl");
        }
      } catch {}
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

  const toggleLang = () => {
    setLang((prev) => {
      const next: Language = prev === "en" ? "hi" : "en";
      localStorage.setItem("uikey_lang", next);
      return next;
    });
  };

  const setRegion = (r: PricingRegion) => {
    setRegionState(r);
    localStorage.setItem("uikey_region", r);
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
        toggleLang,
        region,
        setRegion,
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
