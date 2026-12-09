import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-[var(--background)] px-5 py-24">
      <div className="fade-up mx-auto max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E63946]">
          404
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-5 text-base leading-7 text-[var(--muted)]">
          The link may be broken or the page may have moved. Explore our
          signage services or request a quotation for your project.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-6 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[#E63946] hover:text-[#E63946]"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>
          <Link
            href="/get-a-quote"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#E63946] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#c92e3a]"
          >
            Get a Quote
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
