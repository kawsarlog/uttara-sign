import "./globals.css";
import { Suspense } from "react";
import { Montserrat, Noto_Sans_Bengali } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { preferencesBootScript } from "@/lib/boot-script";
import { site, pages, services, ogImage } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pages.home.title,
    template: `%s | ${site.name}`,
  },
  description: pages.home.description,
  applicationName: site.name,
  keywords: [
    "signage company Dhaka",
    "sign board Bangladesh",
    "3D letter sign",
    "LED sign board",
    "acrylic signage",
    "stainless steel letters",
    "ACP branding",
    "shopfront signage",
    "Uttara Sign",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: site.locale,
    title: pages.home.title,
    description: pages.home.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pages.home.title,
    description: pages.home.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "business",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#business`,
      name: site.name,
      slogan: site.slogan,
      description: pages.home.description,
      url: site.url,
      logo: `${site.url}/brand/uttara-sign-logo.png`,
      image: `${site.url}${ogImage.url}`,
      telephone: site.phoneIntl,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressCountry: site.address.country,
      },
      areaServed: [
        { "@type": "City", name: "Dhaka" },
        { "@type": "Country", name: "Bangladesh" },
      ],
      hasMap: site.mapUrl,
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${site.url}/services/${s.slug}`,
        },
      })),
      ...(site.socials.length ? { sameAs: site.socials } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: ["en", "bn"],
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${notoBengali.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-[#E63946] px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Suspense fallback={<div className="h-[72px] lg:h-[82px]" />}>
          <Navbar />
        </Suspense>
        <main id="main-content" className="pt-[72px] lg:pt-[82px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
