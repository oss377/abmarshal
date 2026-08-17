"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  User,
  Sun,
  Moon,
  Globe,
  Home,
  Car,
  Info,
  Mail,
  LogOut,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import { useAuth } from "@/components/auth-provider";
import { LOCALES } from "@/lib/i18n";

const navIcons = [Home, Car, Info, Mail];

export default function Navigation() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { t, locale, setLocale } = useI18n();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/cars", label: t.nav.cars },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isDark = theme === "dark";
  const currentLang = LOCALES.find((l) => l.code === locale);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out",
          scrolled
            ? isDark
              ? "bg-black/85 backdrop-blur-2xl shadow-xl shadow-black/20 border-b border-white/[0.06]"
              : "bg-white/85 backdrop-blur-2xl shadow-xl shadow-black/5 border-b border-black/[0.06]"
            : "bg-transparent"
        )}
      >
        {/* Top utility bar */}
        <div
          className={cn(
            "hidden lg:block transition-all duration-300 overflow-hidden",
            scrolled ? "h-0 opacity-0" : "h-8 opacity-100"
          )}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between text-xs">
            <div className={cn("flex items-center gap-4", isDark ? "text-neutral-500" : "text-neutral-400")}>
              <a href="tel:+971501234567" className="hover:text-gold transition-colors flex items-center gap-1">
                <Phone className="w-3 h-3" />
                +971 50 123 4567
              </a>
              <span className="w-px h-3 bg-current opacity-20" />
              <span>Open 24/7 — Every Day</span>
            </div>
            <div className={cn("flex items-center gap-4", isDark ? "text-neutral-500" : "text-neutral-400")}>
              <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Main nav */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Left: Logo + Mobile Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className={cn(
                  "lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 transition-all duration-200",
                  isDark ? "text-white/70 hover:text-white hover:bg-white/10" : "text-black/60 hover:text-black hover:bg-black/5"
                )}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>

              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-lg shadow-[#4B5320]/20 group-hover:shadow-[#4B5320]/40 transition-shadow duration-300">
                  <img src="/lion-logo.png" alt="Lion Car Rental" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-lg font-extrabold tracking-[0.15em] leading-none bg-gradient-to-r from-[#556B2F] via-[#6B8E23] to-[#DAA520] bg-clip-text text-transparent">
                    LION
                  </span>
                  <span className={cn("text-[10px] font-medium tracking-wider uppercase leading-tight", isDark ? "text-neutral-500" : "text-neutral-400")}>
                    Car Rental
                  </span>
                </div>
              </Link>
            </div>

            {/* Center: Desktop Nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                      active
                        ? isDark
                          ? "text-gold"
                          : "text-[#4B5320]"
                        : isDark
                          ? "text-white/65 hover:text-white hover:bg-white/[0.06]"
                          : "text-black/55 hover:text-black hover:bg-black/[0.04]"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className={cn(
                          "absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-5 rounded-full bg-gradient-to-r from-[#4B5320] to-[#DAA520]"
                        )}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1.5">
              {/* Language Switcher */}
              <div className="relative" ref={langRef}>
                <button
                  onClick={() => setLangOpen((o) => !o)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-all duration-200",
                    isDark
                      ? "text-white/60 hover:text-white hover:bg-white/[0.06]"
                      : "text-black/50 hover:text-black hover:bg-black/[0.04]"
                  )}
                >
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline text-xs">{currentLang?.flag} {currentLang?.code.toUpperCase()}</span>
                  <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", langOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className={cn(
                        "absolute right-0 mt-2 w-44 rounded-xl shadow-2xl shadow-black/20 border overflow-hidden z-50",
                        isDark
                          ? "bg-[#1a1a1a] border-white/10"
                          : "bg-white border-black/10"
                      )}
                    >
                      {LOCALES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => { setLocale(lang.code); setLangOpen(false); }}
                          className={cn(
                            "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all",
                            locale === lang.code
                              ? isDark
                                ? "bg-[#4B5320]/20 text-gold"
                                : "bg-[#4B5320]/10 text-[#4B5320]"
                              : isDark
                                ? "text-neutral-400 hover:text-white hover:bg-white/5"
                                : "text-neutral-600 hover:text-black hover:bg-black/5"
                          )}
                        >
                          <span className="text-lg">{lang.flag}</span>
                          <span className="font-medium">{lang.label}</span>
                          {locale === lang.code && (
                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#DAA520]" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={cn(
                  "inline-flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300",
                  isDark
                    ? "text-white/60 hover:text-white hover:bg-white/[0.06]"
                    : "text-black/50 hover:text-black hover:bg-black/[0.04]"
                )}
                aria-label={isDark ? t.common.lightMode : t.common.darkMode}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Sun className="w-[18px] h-[18px]" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Moon className="w-[18px] h-[18px]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {/* WhatsApp */}
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "hidden sm:inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200",
                  isDark
                    ? "text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20"
                    : "text-[#25D366] bg-[#25D366]/5 border border-[#25D366]/15 hover:bg-[#25D366]/10"
                )}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden md:inline">{t.nav.whatsapp}</span>
              </a>

              {/* Login / User */}
              {user ? (
                <div className="flex items-center gap-1.5">
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200",
                        isDark
                          ? "text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 hover:bg-[#D4AF37]/20"
                          : "text-[#4B5320] bg-[#4B5320]/5 border border-[#4B5320]/15 hover:bg-[#4B5320]/10"
                      )}
                    >
                      <Settings className="w-4 h-4" />
                      <span className="hidden sm:inline">{t.nav.admin}</span>
                    </Link>
                  )}
                  <button
                    onClick={() => logout()}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200",
                      isDark
                        ? "text-white/60 hover:text-white hover:bg-white/[0.06]"
                        : "text-black/50 hover:text-black hover:bg-black/[0.04]"
                    )}
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">{t.nav.logout}</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300",
                    "bg-gradient-to-r from-[#4B5320] to-[#6B8E23] text-white shadow-lg shadow-[#4B5320]/20",
                    "hover:from-[#6B8E23] hover:to-[#4B5320] hover:shadow-[#4B5320]/30"
                  )}
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.nav.login}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Out */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "fixed inset-0 z-40 lg:hidden",
                isDark ? "bg-black/70 backdrop-blur-sm" : "bg-black/30 backdrop-blur-sm"
              )}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className={cn(
                "fixed top-0 left-0 h-full w-[300px] z-50 lg:hidden flex flex-col",
                isDark
                  ? "bg-gradient-to-b from-[#0c1206] to-[#111a08] border-r border-[#4B5320]/20"
                  : "bg-gradient-to-b from-white to-gray-50 border-r border-black/10"
              )}
            >
              {/* Mobile Header */}
              <div className={cn("flex items-center justify-between px-5 h-16 border-b", isDark ? "border-white/5" : "border-black/5")}>
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg overflow-hidden">
                    <img src="/lion-logo.png" alt="Lion Car Rental" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-lg font-extrabold tracking-[0.15em] bg-gradient-to-r from-[#556B2F] via-[#6B8E23] to-[#DAA520] bg-clip-text text-transparent">
                    LION
                  </span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg p-2 transition-colors",
                    isDark ? "text-white/70 hover:text-white hover:bg-white/10" : "text-black/60 hover:text-black hover:bg-black/5"
                  )}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Nav Links */}
              <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                {navLinks.map((link, i) => {
                  const active = pathname === link.href;
                  const Icon = navIcons[i];
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                        active
                          ? isDark
                            ? "bg-[#4B5320]/15 text-gold border border-[#4B5320]/30"
                            : "bg-[#4B5320]/10 text-[#4B5320] border border-[#4B5320]/20"
                          : isDark
                            ? "text-white/65 hover:text-white hover:bg-white/5 border border-transparent"
                            : "text-black/55 hover:text-black hover:bg-black/[0.03] border border-transparent"
                      )}
                    >
                      <Icon className="w-5 h-5 shrink-0 opacity-60" />
                      {link.label}
                      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gold" />}
                    </Link>
                  );
                })}

                <div className={cn("my-4 h-px", isDark ? "bg-white/5" : "bg-black/5")} />

                {/* Mobile Language Options */}
                <div className="px-4 py-2">
                  <p className={cn("text-xs font-semibold uppercase tracking-wider mb-2", isDark ? "text-neutral-500" : "text-neutral-400")}>
                    {t.common.language}
                  </p>
                  <div className="flex gap-2">
                    {LOCALES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setLocale(lang.code)}
                        className={cn(
                          "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                          locale === lang.code
                            ? isDark
                              ? "bg-[#4B5320]/20 text-gold border border-[#4B5320]/30"
                              : "bg-[#4B5320]/10 text-[#4B5320] border border-[#4B5320]/20"
                            : isDark
                              ? "text-neutral-500 hover:text-white bg-white/5 hover:bg-white/10 border border-transparent"
                              : "text-neutral-400 hover:text-black bg-black/5 hover:bg-black/10 border border-transparent"
                        )}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className={cn(
                    "flex items-center gap-3 w-full rounded-xl px-4 py-3 text-sm font-medium transition-all",
                    isDark ? "text-white/65 hover:text-white hover:bg-white/5" : "text-black/55 hover:text-black hover:bg-black/[0.03]"
                  )}
                >
                  {isDark ? <Sun className="w-5 h-5 opacity-60" /> : <Moon className="w-5 h-5 opacity-60" />}
                  {isDark ? t.common.lightMode : t.common.darkMode}
                </button>
              </div>

              {/* Mobile Footer Actions */}
              <div className={cn("p-4 border-t space-y-2", isDark ? "border-white/5" : "border-black/5")}>
                <a
                  href="https://wa.me/971501234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 px-4 py-3 text-sm font-medium text-[#25D366] hover:bg-[#25D366]/20 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  {t.nav.whatsapp}
                </a>
                {user ? (
                  <>
                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-3 text-sm font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-all"
                      >
                        <Settings className="w-4 h-4" />
                        {t.nav.admin}
                      </Link>
                    )}
                    <button
                      onClick={() => { logout(); setMobileOpen(false); }}
                      className="flex items-center justify-center gap-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      {t.nav.logout}
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-[#4B5320] to-[#6B8E23] px-4 py-3 text-sm font-semibold text-white hover:from-[#6B8E23] hover:to-[#4B5320] transition-all"
                  >
                    <User className="w-4 h-4" />
                    {t.nav.login}
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className={cn(scrolled ? "h-16" : "h-[5.5rem] lg:h-[5.5rem]", "transition-all duration-300")} />
    </>
  );
}
