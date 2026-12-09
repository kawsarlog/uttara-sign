"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  ArrowUpRight,
  Phone,
} from "lucide-react";

import {
  LANGUAGES,
  setLanguage,
  setTheme,
  useLanguage,
  useTheme,
} from "@/lib/preferences";
import { site } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const content = {
  EN: {
    services: "Services",
    ourServices: "Our Services",
    viewAll: "View all services",
    getQuote: "Get a Quote",
    call: "Call",
    whatsapp: "WhatsApp",
    toggleTheme: "Switch between dark and light mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    homeAria: "Uttara Sign home",
    whatsappAria: "Chat with Uttara Sign on WhatsApp",
    navigation: [
      { name: "Home", href: "/" },
      { name: "Projects", href: "/projects" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
    more: [
      { name: "Service Areas", href: "/service-areas" },
      { name: "FAQ", href: "/faq" },
    ],
    servicesList: [
      { name: "3D Channel Letters", slug: "3d-channel-letter-signs" },
      { name: "LED Signage", slug: "led-signage" },
      { name: "Acrylic Signage", slug: "acrylic-signage" },
      { name: "Stainless Steel Letters", slug: "stainless-steel-letters" },
      { name: "ACP Branding", slug: "acp-branding" },
      { name: "Shopfront Signage", slug: "shopfront-signage" },
      { name: "Office & Reception Signs", slug: "office-reception-signs" },
      { name: "Digital Printing & Banners", slug: "digital-printing-banners" },
      { name: "Pylon & Outdoor Signs", slug: "pylon-outdoor-signs" },
    ],
  },

  বাংলা: {
    services: "সেবাসমূহ",
    ourServices: "আমাদের সেবাসমূহ",
    viewAll: "সব সেবা দেখুন",
    getQuote: "কোটেশন নিন",
    call: "কল",
    whatsapp: "হোয়াটসঅ্যাপ",
    toggleTheme: "ডার্ক ও লাইট মোড পরিবর্তন করুন",
    openMenu: "মেনু খুলুন",
    closeMenu: "মেনু বন্ধ করুন",
    language: "ভাষা",
    homeAria: "উত্তরা সাইন হোম",
    whatsappAria: "হোয়াটসঅ্যাপে উত্তরা সাইনের সাথে কথা বলুন",
    navigation: [
      { name: "হোম", href: "/" },
      { name: "প্রজেক্ট", href: "/projects" },
      { name: "আমাদের সম্পর্কে", href: "/about" },
      { name: "যোগাযোগ", href: "/contact" },
    ],
    more: [
      { name: "সেবার এলাকা", href: "/service-areas" },
      { name: "সাধারণ জিজ্ঞাসা", href: "/faq" },
    ],
    servicesList: [
      { name: "থ্রিডি চ্যানেল লেটারস", slug: "3d-channel-letter-signs" },
      { name: "এলইডি সাইনেজ", slug: "led-signage" },
      { name: "অ্যাক্রিলিক সাইনেজ", slug: "acrylic-signage" },
      { name: "স্টেইনলেস স্টিল লেটারস", slug: "stainless-steel-letters" },
      { name: "এসিপি ব্র্যান্ডিং", slug: "acp-branding" },
      { name: "শপফ্রন্ট সাইনেজ", slug: "shopfront-signage" },
      { name: "অফিস ও রিসিপশন সাইনস", slug: "office-reception-signs" },
      { name: "ডিজিটাল প্রিন্টিং ও ব্যানার", slug: "digital-printing-banners" },
      { name: "পাইলন ও আউটডোর সাইনস", slug: "pylon-outdoor-signs" },
    ],
  },
};

function subscribeScroll(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function useScrolled() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 8,
    () => false
  );
}

function Logo({ theme, className = "" }) {
  return (
    <>
      <Image
        src="/brand/uttara-sign-logo.webp"
        alt="Uttara Sign – Professional Signage Solutions"
        width={960}
        height={343}
        priority
        className={`h-11 w-auto sm:h-12 ${theme === "dark" ? "hidden" : "block"} ${className}`}
      />
      <Image
        src="/brand/uttara-sign-logo-white.webp"
        alt="Uttara Sign – Professional Signage Solutions"
        width={960}
        height={343}
        priority
        className={`h-11 w-auto sm:h-12 ${theme === "dark" ? "block" : "hidden"} ${className}`}
      />
    </>
  );
}

function LanguageSwitch({ language, label }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-full border border-[var(--border)] p-0.5"
    >
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang === "EN" ? "en" : "bn"}
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={`h-8 cursor-pointer rounded-full px-3 text-xs font-bold transition-colors duration-200 ${
            language === lang
              ? "bg-[#1D1D1D] text-white dark:bg-white dark:text-[#1D1D1D]"
              : "text-[var(--muted)] hover:text-[var(--foreground)]"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

const linkBase =
  "relative whitespace-nowrap rounded-md px-3 py-2 text-[15px] font-semibold transition-colors duration-200 hover:text-[#E63946]";

export default function Navbar() {
  const pathname = usePathname();
  const language = useLanguage();
  const theme = useTheme();
  const scrolled = useScrolled();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef(null);

  const t = content[language] || content.EN;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);
  const servicesActive = pathname?.startsWith("/services");

  // Close menus on route change and lock body scroll while the mobile menu is open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`border-b backdrop-blur-xl transition-shadow duration-300 ${
            scrolled || mobileOpen ? "shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : ""
          }`}
          style={{ background: "var(--nav-bg)", borderColor: "var(--border)" }}
        >
          <nav
            aria-label="Main"
            className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[82px] lg:px-8 xl:px-12"
          >
            {/* Logo */}
            <Link
              href="/"
              aria-label={t.homeAria}
              className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63946]"
            >
              <Logo theme={theme} />
            </Link>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-0.5 lg:flex xl:gap-2">
              <li>
                <Link
                  href="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  className={`${linkBase} ${isActive("/") ? "text-[#E63946]" : "text-[var(--foreground)]"}`}
                >
                  {t.navigation[0].name}
                </Link>
              </li>

              <li
                className="relative"
                onMouseEnter={openServices}
                onMouseLeave={closeServicesSoon}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className={`${linkBase} flex cursor-pointer items-center gap-1 ${
                    servicesActive ? "text-[#E63946]" : "text-[var(--foreground)]"
                  }`}
                >
                  {t.services}
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
                    >
                      <div
                        className="rounded-2xl border p-3 shadow-2xl shadow-black/10"
                        style={{ background: "var(--background)", borderColor: "var(--border)" }}
                      >
                        <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
                          {t.ourServices}
                        </p>
                        <ul className="grid grid-cols-2 gap-0.5">
                          {t.servicesList.map((service) => {
                            const href = `/services/${service.slug}`;
                            const active = pathname === href;
                            return (
                              <li key={service.slug}>
                                <Link
                                  href={href}
                                  onClick={() => setServicesOpen(false)}
                                  aria-current={active ? "page" : undefined}
                                  className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[#E63946]/8 hover:text-[#E63946] ${
                                    active ? "bg-[#E63946]/8 text-[#E63946]" : "text-[var(--foreground)]"
                                  }`}
                                >
                                  {service.name}
                                  <ArrowUpRight
                                    size={14}
                                    className="opacity-0 transition-opacity group-hover:opacity-100"
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="mt-2 flex items-center justify-between rounded-xl bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[#E63946]"
                        >
                          {t.viewAll}
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {t.navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`${linkBase} ${
                      isActive(item.href) ? "text-[#E63946]" : "text-[var(--foreground)]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop actions */}
            <div className="hidden items-center gap-2 lg:flex xl:gap-3">
              <LanguageSwitch language={language} label={t.language} />

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t.toggleTheme}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-colors hover:border-[#E63946] hover:text-[#E63946]"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsappAria}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105"
              >
                <WhatsAppIcon size={20} />
              </a>

              <Link
                href="/get-a-quote"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E63946] px-5 text-sm font-semibold text-white shadow-lg shadow-[#E63946]/20 transition-all hover:-translate-y-0.5 hover:bg-[#c92e3a]"
              >
                {t.getQuote}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Mobile actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/get-a-quote"
                className="hidden h-10 items-center rounded-lg bg-[#E63946] px-4 text-sm font-semibold text-white sm:inline-flex"
              >
                {t.getQuote}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? t.closeMenu : t.openMenu}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)]"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-b shadow-xl lg:hidden"
              style={{ background: "var(--background)", borderColor: "var(--border)" }}
            >
              <div className="max-h-[calc(100dvh-72px)] overflow-y-auto px-4 pb-6 pt-3 sm:px-6">
                <ul className="space-y-0.5">
                  <li>
                    <Link
                      href="/"
                      aria-current={isActive("/") ? "page" : undefined}
                      className={`block rounded-lg px-4 py-3 text-base font-semibold ${
                        isActive("/") ? "bg-[#E63946]/8 text-[#E63946]" : "text-[var(--foreground)]"
                      }`}
                    >
                      {t.navigation[0].name}
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-base font-semibold ${
                        servicesActive ? "text-[#E63946]" : "text-[var(--foreground)]"
                      }`}
                    >
                      {t.services}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileServicesOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="ml-4 overflow-hidden border-l border-[var(--border)] pl-2"
                        >
                          {t.servicesList.map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--foreground)] hover:text-[#E63946]"
                              >
                                {service.name}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link
                              href="/services"
                              className="block rounded-lg px-3 py-2.5 text-sm font-bold text-[#E63946]"
                            >
                              {t.viewAll}
                            </Link>
                          </li>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                  {[...t.navigation.slice(1), ...t.more].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`block rounded-lg px-4 py-3 text-base font-semibold ${
                          isActive(item.href)
                            ? "bg-[#E63946]/8 text-[#E63946]"
                            : "text-[var(--foreground)]"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] px-2 pt-4">
                  <LanguageSwitch language={language} label={t.language} />
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={t.toggleTheme}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)]"
                  >
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                </div>

                <Link
                  href="/get-a-quote"
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#E63946] text-sm font-semibold text-white"
                >
                  {t.getQuote}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile sticky action bar (brief: WhatsApp + Get a Quote always reachable) */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t lg:hidden"
        style={{
          background: "var(--background)",
          borderColor: "var(--border)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <a
          href={`tel:${site.phoneIntl}`}
          className="flex h-14 items-center justify-center gap-2 text-sm font-semibold text-[var(--foreground)]"
        >
          <Phone size={18} />
          {t.call}
        </a>
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 border-x border-[var(--border)] text-sm font-semibold text-[#1a9e4b] dark:text-[#25D366]"
        >
          <WhatsAppIcon size={18} />
          {t.whatsapp}
        </a>
        <Link
          href="/get-a-quote"
          className="flex h-14 items-center justify-center gap-1.5 bg-[#E63946] text-sm font-semibold text-white"
        >
          {t.getQuote}
        </Link>
      </div>
    </>
  );
}
