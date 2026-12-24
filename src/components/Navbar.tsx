"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useApp, type CurrencyRegion, type Language } from "@/context/AppContext";
import { NAVBAR_PRODUCTS } from "@/data/site-data";
import { LANGUAGE_LABELS, TRANSLATIONS } from "@/lib/i18n";

export function BrandMark() {
  return (
    <img
      src="/uikeylabs-logo.jpg"
      alt="UIKEY LABS Logo"
      width={34}
      height={34}
      className="h-8 w-8 rounded-lg border border-[var(--border-subtle)] object-cover"
    />
  );
}

export function Navbar() {
  const {
    theme,
    toggleTheme,
    lang,
    setLang,
    currency,
    setCurrency,
    user,
    authModalOpen,
    setAuthModalOpen,
    openProjectModal,
  } = useApp();
  const t = TRANSLATIONS[lang];
  const [productsOpen, setProductsOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (authModalOpen) {
      setMobileOpen(false);
    }
  }, [authModalOpen]);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[var(--border-subtle)] bg-white/95 backdrop-blur-md dark:bg-[#090D16]/95">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Clean Geometric Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)]"
          aria-label="UIKEY LABS Home"
        >
          <BrandMark />
          <span className="text-base font-extrabold tracking-tight">UIKEY LABS</span>
        </Link>

        {/* Center: Clean Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {NAVBAR_PRODUCTS.length > 0 && (
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductsOpen((v) => !v)}
                aria-expanded={productsOpen}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>Products</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {productsOpen && (
                <div className="absolute left-0 top-full w-72 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2 shadow-xl">
                  {NAVBAR_PRODUCTS.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
                    >
                      <span>{item.name}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">{item.tag}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          <Link
            href="/#demos"
            className="py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            {t.navDemos}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              aria-expanded={toolsOpen}
              className="inline-flex items-center gap-1 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span>{t.navTools}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {toolsOpen && (
              <div className="absolute left-0 top-full w-56 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2 shadow-xl">
                <Link
                  href="/merchant-qr"
                  onClick={() => setToolsOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
                >
                  Shop UPI QR Maker
                </Link>
                <Link
                  href="/quote"
                  onClick={() => setToolsOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
                >
                  Official Quote PDF
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/pricing"
            className="py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            {t.navPricing}
          </Link>
        </nav>

        {/* Right: Currency, Language Dropdown, Theme Toggle & Actions */}
        <div className="flex items-center gap-2">
          <select
            aria-label="Select Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyRegion)}
            className="h-9 cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] focus:outline-none"
          >
            <option value="inr">🇮🇳 ₹ INR</option>
            <option value="usd">🌎 $ USD</option>
          </select>

          <label className="relative inline-flex h-9 items-center">
            <Globe className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
            <select
              aria-label="Select Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              className="h-9 cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] pe-2 ps-7 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] focus:outline-none"
            >
              {(Object.keys(LANGUAGE_LABELS) as Language[]).map((code) => (
                <option key={code} value={code}>
                  {LANGUAGE_LABELS[code]}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light or Dark theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user ? (
            <Link
              href="/portal"
              className="hidden h-9 items-center rounded-lg border border-[var(--border-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] sm:inline-flex"
            >
              {t.navPortal}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="hidden h-9 items-center rounded-lg border border-[var(--border-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] sm:inline-flex"
            >
              {t.navSignIn}
            </button>
          )}

          <button
            type="button"
            onClick={() => openProjectModal("growth")}
            className="hidden h-9 items-center rounded-lg bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:inline-flex"
          >
            {t.navStartProject}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {NAVBAR_PRODUCTS.length > 0 && (
              <>
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Products
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {NAVBAR_PRODUCTS.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </>
            )}
            <div className="mt-1 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-3 text-sm font-medium">
              <Link href="/#demos" onClick={() => setMobileOpen(false)}>
                Websites &amp; Demos
              </Link>
              <Link href="/merchant-qr" onClick={() => setMobileOpen(false)}>
                Shop UPI QR Maker
              </Link>
              <Link href="/quote" onClick={() => setMobileOpen(false)}>
                Quotation PDF Tool
              </Link>
              <Link href="/pricing" onClick={() => setMobileOpen(false)}>
                Pricing
              </Link>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAuthModalOpen(true);
                }}
                className="flex-1 rounded-lg border border-[var(--border-subtle)] py-2 text-xs font-semibold"
              >
                {user ? "Client Portal" : "Sign In"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openProjectModal("growth");
                }}
                className="flex-1 rounded-lg bg-[var(--accent-primary)] py-2 text-xs font-semibold text-white"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
