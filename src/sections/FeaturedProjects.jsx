"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, Info } from "lucide-react";
import { useLanguage } from "@/lib/preferences";
import SignMockup from "@/components/SignMockup";

const content = {
  EN: {
    eyebrow: "Our Portfolio",
    headingLine1: "Ideas Into",
    headingHighlight: "Signage Solutions.",
    description:
      "Explore different signage styles and applications for shops, offices, commercial spaces and businesses.",
    viewAll: "View All Projects",
    notice:
      "Illustrative examples of signage categories, not completed Uttara Sign client projects.",
    viewService: "View service",
    illustrativeBadge: "Illustrative Example",
    ctaTitle: "Have an idea for your next sign?",
    ctaDescription: "Let's discuss your signage requirements.",
    ctaButton: "Start Your Project",
    categories: [
      { key: "all", label: "All" },
      { key: "3d-letters", label: "3D Letters" },
      { key: "led", label: "LED" },
      { key: "acrylic", label: "Acrylic" },
      { key: "metal", label: "Metal" },
      { key: "shopfront", label: "Shopfront" },
      { key: "office", label: "Office" },
      { key: "outdoor", label: "Outdoor" },
      { key: "printing", label: "Printing" },
    ],
    projects: [
      {
        id: 1,
        categoryKey: "3d-letters",
        title: "3D Channel Letter Signage",
        category: "3D Letters",
        description: "Illustrative example of dimensional channel lettering.",
      },
      {
        id: 2,
        categoryKey: "led",
        title: "Illuminated LED Signage",
        category: "LED",
        description: "Illustrative example of illuminated business signage.",
      },
      {
        id: 3,
        categoryKey: "acrylic",
        title: "Modern Acrylic Sign",
        category: "Acrylic",
        description: "Illustrative example of acrylic signage.",
      },
      {
        id: 4,
        categoryKey: "metal",
        title: "Premium Metal Lettering",
        category: "Metal",
        description: "Illustrative example of metal lettering.",
      },
      {
        id: 5,
        categoryKey: "shopfront",
        title: "Commercial Shopfront",
        category: "Shopfront",
        description: "Illustrative example of storefront branding.",
      },
      {
        id: 6,
        categoryKey: "office",
        title: "Office Reception Branding",
        category: "Office",
        description: "Illustrative example of office reception signage.",
      },
      {
        id: 7,
        categoryKey: "outdoor",
        title: "Outdoor Pylon Sign",
        category: "Outdoor",
        description: "Illustrative example of outdoor signage.",
      },
      {
        id: 8,
        categoryKey: "printing",
        title: "Promotional Print Design",
        category: "Printing",
        description: "Illustrative example of promotional printing.",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের পোর্টফোলিও",
    headingLine1: "ভাবনা থেকে",
    headingHighlight: "সাইনএজ সলিউশনস।",
    description:
      "দোকান, অফিস, কমার্শিয়াল স্পেস এবং বিভিন্ন ব্যবসার জন্য সাইনেজের নানা স্টাইল ও ব্যবহার দেখুন।",
    viewAll: "সব প্রজেক্ট দেখুন",
    notice:
      "সাইনেজ ক্যাটাগরির উদাহরণমূলক ভিজ্যুয়াল, উত্তরা সাইনের সম্পন্ন ক্লায়েন্ট প্রজেক্ট নয়।",
    viewService: "সেবাটি দেখুন",
    illustrativeBadge: "উদাহরণমূলক ভিজ্যুয়াল",
    ctaTitle: "আপনার পরবর্তী সাইনের জন্য কোনো ভাবনা আছে?",
    ctaDescription: "আপনার সাইনেজের প্রয়োজনীয়তা নিয়ে কথা বলি।",
    ctaButton: "প্রজেক্ট শুরু করুন",
    categories: [
      { key: "all", label: "সব" },
      { key: "3d-letters", label: "থ্রিডি লেটারস" },
      { key: "led", label: "এলইডি" },
      { key: "acrylic", label: "অ্যাক্রিলিক" },
      { key: "metal", label: "মেটাল" },
      { key: "shopfront", label: "শপফ্রন্ট" },
      { key: "office", label: "অফিস" },
      { key: "outdoor", label: "আউটডোর" },
      { key: "printing", label: "প্রিন্টিং" },
    ],
    projects: [
      {
        id: 1,
        categoryKey: "3d-letters",
        title: "থ্রিডি চ্যানেল লেটার সাইনেজ",
        category: "থ্রিডি লেটারস",
        description: "ডাইমেনশনাল চ্যানেল লেটারিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 2,
        categoryKey: "led",
        title: "আলোকিত এলইডি সাইনেজ",
        category: "এলইডি",
        description: "আলোকিত বিজনেস সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 3,
        categoryKey: "acrylic",
        title: "মডার্ন অ্যাক্রিলিক সাইন",
        category: "অ্যাক্রিলিক",
        description: "অ্যাক্রিলিক সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 4,
        categoryKey: "metal",
        title: "প্রিমিয়াম মেটাল লেটারিং",
        category: "মেটাল",
        description: "মেটাল লেটারিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 5,
        categoryKey: "shopfront",
        title: "কমার্শিয়াল শপফ্রন্ট",
        category: "শপফ্রন্ট",
        description: "স্টোরফ্রন্ট ব্র্যান্ডিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 6,
        categoryKey: "office",
        title: "অফিস রিসিপশন ব্র্যান্ডিং",
        category: "অফিস",
        description: "অফিস রিসিপশন সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 7,
        categoryKey: "outdoor",
        title: "আউটডোর পাইলন সাইন",
        category: "আউটডোর",
        description: "আউটডোর সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
      },
      {
        id: 8,
        categoryKey: "printing",
        title: "প্রমোশনাল প্রিন্ট ডিজাইন",
        category: "প্রিন্টিং",
        description: "প্রমোশনাল প্রিন্টিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
      },
    ],
  },
};


const serviceByCategory = {
  "3d-letters": "3d-channel-letter-signs",
  led: "led-signage",
  acrylic: "acrylic-signage",
  metal: "stainless-steel-letters",
  shopfront: "shopfront-signage",
  office: "office-reception-signs",
  outdoor: "pylon-outdoor-signs",
  printing: "digital-printing-banners",
};

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

function ProjectCard({ project, index, illustrativeBadge, viewService }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.45,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/services/${serviceByCategory[project.categoryKey]}`}
        aria-label={`${project.title}: ${viewService}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#1D1D1D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63946]"
      >
        <SignMockup
          variant={project.categoryKey}
          className="pb-[26%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1D1D1D]">
          {project.category}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
            {illustrativeBadge}
          </p>
          <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">
            {project.title}
          </h3>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors group-hover:text-[#ff6b75]">
            {viewService}
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}

export default function FeaturedProjects() {
  const lang = useLanguage();
  const [activeCategoryKey, setActiveCategoryKey] = useState("all");
  const t = content[lang] || content.EN;

  const filteredProjects =
    activeCategoryKey === "all"
      ? t.projects
      : t.projects.filter((project) => project.categoryKey === activeCategoryKey);

  return (
    <section
      id="projects"
      aria-labelledby="portfolio-heading"
      className="bg-[var(--surface)] py-20 text-[var(--foreground)] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        <motion.div
          {...reveal}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-[680px]">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
              <span className="h-[2px] w-9 bg-[#E63946]" />
              {t.eyebrow}
            </p>
            <h2
              id="portfolio-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {t.headingLine1}{" "}
              <span className="text-[#E63946]">{t.headingHighlight}</span>
            </h2>
            <p className="mt-4 max-w-[560px] text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t.description}
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-5 py-3 text-sm font-semibold transition-colors hover:border-[#E63946] hover:text-[#E63946]"
          >
            {t.viewAll}
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Filters */}
        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.1 }}
          role="group"
          aria-label={t.eyebrow}
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
        >
          {t.categories.map((category) => {
            const active = activeCategoryKey === category.key;
            return (
              <button
                key={category.key}
                type="button"
                onClick={() => setActiveCategoryKey(category.key)}
                aria-pressed={active}
                className={`h-10 shrink-0 cursor-pointer rounded-full border px-5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#1D1D1D] bg-[#1D1D1D] text-white dark:border-white dark:bg-white dark:text-[#1D1D1D]"
                    : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:border-[#E63946] hover:text-[#E63946]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <motion.ul
          layout
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={`${lang}-${project.id}`}
                project={project}
                index={index}
                illustrativeBadge={t.illustrativeBadge}
                viewService={t.viewService}
              />
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-[var(--muted)]">
          <Info size={14} className="mt-0.5 shrink-0" />
          {t.notice}
        </p>

        {/* CTA */}
        <motion.div
          {...reveal}
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#1D1D1D] p-7 text-white sm:flex-row sm:items-center sm:p-9"
        >
          <div>
            <h3 className="text-xl font-bold sm:text-2xl">{t.ctaTitle}</h3>
            <p className="mt-2 text-sm text-white/65">{t.ctaDescription}</p>
          </div>
          <Link
            href="/get-a-quote"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-[#E63946] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#c92e3a]"
          >
            {t.ctaButton}
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
