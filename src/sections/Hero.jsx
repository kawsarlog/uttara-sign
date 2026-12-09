"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  ArrowUpRight,
  Award,
  ShieldCheck,
  Building2,
} from "lucide-react";

import { useLanguage } from "@/lib/preferences";
import { site } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CountUp from "@/components/CountUp";

// Trust strip: numeric stats (`count`) animate from 0 when scrolled into view.
const content = {
  EN: {
    eyebrow: "Signs That Build Business",
    headingTop: "Professional",
    headingHighlight: "Signage Solutions",
    headingBottom: "for Your Business",
    description:
      "Design, fabrication and installation of 3D letters, LED, acrylic, stainless steel, ACP and shopfront signage for shops, offices and commercial spaces.",
    features: [
      "Custom design & fabrication",
      "Site visits & installation in Dhaka",
      "Quotations for projects nationwide",
    ],
    primaryCta: "Get a Quote",
    secondaryCta: "Explore Services",
    imageAlt:
      "Illuminated Uttara Sign 3D letter sign on a dark storefront facade",
    imageBadge: "3D · LED · Acrylic · Metal",
    stats: [
      { icon: Award, count: 10, suffix: "+", label: "Years of Experience" },
      { icon: ShieldCheck, count: 500, suffix: "+", label: "Projects Completed" },
      { icon: Building2, count: 100, suffix: "+", label: "Business Clients" },
      {
        icon: WhatsAppIcon,
        value: site.phone,
        label: "Call or WhatsApp",
        href: site.whatsappUrl,
      },
    ],
  },
  বাংলা: {
    eyebrow: "যে সাইনেজ ব্যবসা গড়ে তোলে",
    headingTop: "আপনার ব্যবসার জন্য",
    headingHighlight: "প্রফেশনাল সাইনেজ",
    headingBottom: "সলিউশনস",
    description:
      "দোকান, অফিস ও কমার্শিয়াল স্পেসের জন্য থ্রিডি লেটার, এলইডি, অ্যাক্রিলিক, স্টেইনলেস স্টিল, এসিপি ও শপফ্রন্ট সাইনেজের ডিজাইন, তৈরি ও ইনস্টলেশন।",
    features: [
      "কাস্টম ডিজাইন ও ফ্যাব্রিকেশন",
      "ঢাকায় সাইট ভিজিট ও ইনস্টলেশন",
      "সারা দেশের প্রজেক্টের জন্য কোটেশন",
    ],
    primaryCta: "কোটেশন নিন",
    secondaryCta: "সেবাসমূহ দেখুন",
    imageAlt: "অন্ধকার স্টোরফ্রন্টে আলোকিত উত্তরা সাইন থ্রিডি লেটার সাইন",
    imageBadge: "থ্রিডি · এলইডি · অ্যাক্রিলিক · মেটাল",
    stats: [
      { icon: Award, count: 10, suffix: "+", label: "বছরের অভিজ্ঞতা" },
      { icon: ShieldCheck, count: 500, suffix: "+", label: "সম্পন্ন প্রজেক্ট" },
      { icon: Building2, count: 100, suffix: "+", label: "বিজনেস ক্লায়েন্ট" },
      {
        icon: WhatsAppIcon,
        value: "০১৭৮১৬৮১৮২৮",
        label: "কল বা হোয়াটসঅ্যাপ",
        href: site.whatsappUrl,
      },
    ],
  },
};

export default function Hero() {
  const lang = useLanguage();
  const t = content[lang] || content.EN;

  return (
    <div className="w-full">
      <section className="relative isolate overflow-hidden bg-[#111111] text-white">
        {/* Soft brand glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-[#E63946]/20 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]"
        />

        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-14 pt-12 sm:px-8 md:px-10 lg:min-h-[calc(100svh-82px-104px)] lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-16 xl:px-14">
          {/* Copy */}
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#ff6b75]">
              <span className="h-[2px] w-8 bg-[#E63946]" />
              {t.eyebrow}
            </p>

            <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-tight sm:text-[56px] lg:text-[52px] xl:text-[60px] 2xl:text-[68px]">
              {t.headingTop}
              <span className="block text-[#E63946]">{t.headingHighlight}</span>
              <span className="block">{t.headingBottom}</span>
            </h1>

            <p className="mt-6 max-w-[540px] text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              {t.description}
            </p>

            <ul className="mt-7 space-y-3">
              {t.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E63946]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium text-white/90 sm:text-base">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/get-a-quote"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-[#E63946] px-7 text-sm font-semibold text-white shadow-lg shadow-[#E63946]/30 transition-all hover:-translate-y-0.5 hover:bg-[#c92e3a] sm:text-base"
              >
                {t.primaryCta}
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/services"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-lg border border-white/25 px-7 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#111111] sm:text-base"
              >
                {t.secondaryCta}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50 sm:aspect-[16/11]">
              <Image
                src="/images/uttara-sign-storefront.webp"
                alt={t.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover object-[28%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-xl border border-white/10 bg-[#1D1D1D]/90 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white/90 shadow-xl backdrop-blur sm:left-8">
              {t.imageBadge}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-[var(--border)] bg-[var(--background)]">
        <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-6 px-5 py-7 sm:px-8 md:px-10 lg:grid-cols-4 xl:px-14">
          {t.stats.map((stat, index) => {
            const Icon = stat.icon;
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946]">
                  <Icon size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-base font-extrabold leading-tight text-[var(--foreground)] sm:text-xl">
                    {stat.count != null ? (
                      <CountUp
                        to={stat.count}
                        suffix={stat.suffix}
                        bangla={lang === "বাংলা"}
                      />
                    ) : (
                      stat.value
                    )}
                  </span>
                  <span className="block text-xs font-medium text-[var(--muted)] sm:text-sm">
                    {stat.label}
                  </span>
                </span>
              </>
            );
            return (
              <motion.li
                key={stat.label}
                // The phone number needs a full row on small screens
                className={stat.href ? "col-span-2 lg:col-span-1" : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {stat.href ? (
                  <a
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl transition-colors hover:text-[#E63946]"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-3">{inner}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
