"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/preferences";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1];
const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.5, ease },
};

const labels = {
  EN: {
    updated: "Last updated",
    contents: "On this page",
    questions: "Questions about this page?",
    questionsText: "Contact Uttara Sign and we will be happy to help.",
    contact: "Contact us",
  },
  বাংলা: {
    updated: "সর্বশেষ হালনাগাদ",
    contents: "এই পাতায়",
    questions: "এই পাতা নিয়ে কোনো প্রশ্ন আছে?",
    questionsText: "উত্তরা সাইনের সাথে যোগাযোগ করুন, আমরা সাহায্য করতে প্রস্তুত।",
    contact: "যোগাযোগ করুন",
  },
};

export default function LegalPage({ content }) {
  const lang = useLanguage();
  const t = content[lang] || content.EN;
  const l = labels[lang] || labels.EN;

  return (
    <article className="bg-[var(--background)] text-[var(--foreground)]">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[#E63946]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
              {t.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)]">
            {t.intro}
          </p>
          <p className="mt-6 text-sm font-medium text-[var(--muted)]">
            {l.updated}: {t.updated}
          </p>
        </motion.div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[220px_1fr] lg:py-20">
        <nav aria-label={l.contents} className="hidden lg:block">
          <div className="sticky top-28">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
              {l.contents}
            </p>
            <ol className="space-y-2.5 text-sm">
              {t.sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${index + 1}`}
                    className="text-[var(--muted)] transition-colors hover:text-[#E63946]"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="space-y-11">
          {t.sections.map((section, index) => (
            <motion.section
              key={section.heading}
              id={`section-${index + 1}`}
              className="scroll-mt-28"
              {...reveal}
            >
              <h2 className="text-xl font-bold sm:text-2xl">
                <span className="mr-2 text-[#E63946]">{index + 1}.</span>
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mt-4 text-[15px] leading-7 text-[var(--muted)]"
                >
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-4 space-y-2.5">
                  {section.list.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[15px] leading-7 text-[var(--muted)]"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E63946]" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}

          <motion.aside
            {...reveal}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="text-lg font-bold">{l.questions}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{l.questionsText}</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#E63946]" />
                <a href={`tel:${site.phoneIntl}`} className="hover:text-[#E63946]">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#E63946]" />
                <a href={`mailto:${site.email}`} className="hover:text-[#E63946]">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#E63946]" />
                <span>{site.address.full}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#E63946] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#c92e3a]"
            >
              {l.contact}
              <ArrowUpRight size={16} />
            </Link>
          </motion.aside>
        </div>
      </div>
    </article>
  );
}
