// Single source of truth for business details and per-page SEO.
// Contact details are the owner-approved values from the developer brief.

const WHATSAPP_BASE = "https://wa.me/8801781681828";
const WHATSAPP_MESSAGE =
  "Hi Uttara Sign! I found you on your website and would like to get a quote for a signage project.";

export const site = {
  name: "Uttara Sign",
  legalName: "Uttara Sign",
  tagline: "Professional Signage Solutions",
  slogan: "Signs That Build Business.",
  url: "https://www.uttarasign.com",
  phone: "01781681828",
  phoneIntl: "+8801781681828",
  whatsappBase: WHATSAPP_BASE,
  whatsappMessage: WHATSAPP_MESSAGE,
  // Default chat link: opens WhatsApp with a ready-made greeting.
  whatsappUrl: `${WHATSAPP_BASE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  email: "uttarasignbd@gmail.com",
  address: {
    street: "Uttara Sector 15, Near Metro Center",
    locality: "Dhaka",
    country: "BD",
    full: "Uttara Sector 15, Near Metro Center, Dhaka, Bangladesh",
  },
  mapUrl: "https://maps.app.goo.gl/cHaSk2bxEJRmfike7",
  // Add official social profile URLs here once the owner confirms them.
  socials: [],
  locale: "en_BD",
};

export const ogImage = {
  url: "/images/uttara-sign-og.jpg",
  width: 1200,
  height: 630,
  alt: "Uttara Sign illuminated 3D storefront sign: Professional Signage Solutions",
};

// Fixed date so the sitemap stays static (update when content changes).
export const CONTENT_UPDATED = "2026-12-09";

export const services = [
  {
    slug: "3d-channel-letter-signs",
    name: "3D Channel Letters",
    title: "3D Channel Letter Signs in Dhaka",
    description:
      "Custom 3D channel letter signs for shops, showrooms and restaurants in Dhaka: front-lit, back-lit and non-lit options, designed, fabricated and installed by Uttara Sign.",
  },
  {
    slug: "led-signage",
    name: "LED Signage",
    title: "LED Signage, Sign Boards & Lightboxes in Dhaka",
    description:
      "Illuminated LED sign boards, lightboxes and LED letter signs for businesses in Bangladesh. Get a quote for energy-efficient LED signage from Uttara Sign.",
  },
  {
    slug: "acrylic-signage",
    name: "Acrylic Signage",
    title: "Acrylic Signs & Acrylic Letter Signage in Dhaka",
    description:
      "Acrylic letters, acrylic name plates and acrylic signs for offices, shops and institutions. Clean, modern acrylic signage made to measure in Dhaka.",
  },
  {
    slug: "stainless-steel-letters",
    name: "Stainless Steel Letters",
    title: "Stainless Steel Letter Signs in Dhaka",
    description:
      "Premium stainless steel (SS) letter signs in mirror, brushed and gold finishes for corporate offices and commercial buildings. Request an SS sign quote.",
  },
  {
    slug: "acp-branding",
    name: "ACP Branding",
    title: "ACP Branding & Cladding Signage in Dhaka",
    description:
      "ACP (aluminium composite panel) branding and fascia signage for storefronts and commercial buildings across Dhaka. Discuss your exterior branding project.",
  },
  {
    slug: "shopfront-signage",
    name: "Shopfront Signage",
    title: "Shopfront Signage & Shop Sign Boards in Dhaka",
    description:
      "Eye-catching shop sign boards and shopfront signage for new and existing shops, showrooms and restaurants in Dhaka. Get a shop sign quote today.",
  },
  {
    slug: "office-reception-signs",
    name: "Office & Reception Signs",
    title: "Office & Reception Signs in Dhaka",
    description:
      "Reception logo walls, office name signs, door plates and wayfinding signage for corporate offices and professional spaces in Dhaka.",
  },
  {
    slug: "digital-printing-banners",
    name: "Digital Printing & Banners",
    title: "Digital Printing, Banners & PVC Printing in Dhaka",
    description:
      "Banners, flex and PVC printing, stickers and promotional graphics for businesses and events in Bangladesh. Request a printing quote from Uttara Sign.",
  },
  {
    slug: "pylon-outdoor-signs",
    name: "Pylon & Outdoor Signs",
    title: "Pylon, Totem & Outdoor Signs in Dhaka",
    description:
      "Pylon signs, totem signs and large outdoor signage for developers, commercial properties and roadside businesses. Request an outdoor sign quote.",
  },
];

export const pages = {
  home: {
    path: "/",
    title: "Uttara Sign | Professional Signage Solutions in Dhaka",
    description:
      "Uttara Sign designs, fabricates and installs 3D letter, LED, acrylic, stainless steel, ACP and shopfront signage for businesses in Dhaka and across Bangladesh.",
  },
  services: {
    path: "/services",
    title: "Signage Services in Dhaka",
    description:
      "Explore Uttara Sign's signage services: 3D channel letters, LED signage, acrylic and stainless steel letters, ACP branding, shopfront, office, printing and pylon signs.",
  },
  projects: {
    path: "/projects",
    title: "Signage Projects & Portfolio",
    description:
      "Browse signage examples by category: 3D letters, LED, acrylic, metal, shopfront, office, outdoor and printing. See what Uttara Sign can create for your business.",
  },
  about: {
    path: "/about",
    title: "About Us",
    description:
      "Uttara Sign is a Dhaka-based signage company providing design, fabrication and installation of professional signage for businesses across Bangladesh.",
  },
  serviceAreas: {
    path: "/service-areas",
    title: "Service Areas: Dhaka & Nationwide",
    description:
      "Uttara Sign accepts signage inquiries nationwide. Site visits and installation are Dhaka-focused; outside-Dhaka delivery and installation is confirmed per project.",
  },
  quote: {
    path: "/get-a-quote",
    title: "Get a Free Signage Quote",
    description:
      "Request a signage quotation from Uttara Sign. Share your project details, size and location, and our team will contact you by phone or WhatsApp.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us",
    description:
      "Contact Uttara Sign in Uttara Sector 15, Dhaka. Call or WhatsApp 01781681828 or email uttarasignbd@gmail.com to discuss your signage project.",
  },
  faq: {
    path: "/faq",
    title: "Signage FAQ",
    description:
      "Answers to common questions about signage materials, sizes, lighting, pricing, installation, locations and timelines from Uttara Sign.",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How Uttara Sign collects, uses and protects the information you share through our website, quote forms, phone and WhatsApp.",
  },
  terms: {
    path: "/terms-and-conditions",
    title: "Terms & Conditions",
    description:
      "Terms and conditions for using the Uttara Sign website and requesting signage quotations.",
  },
};

/** Build a Next.js metadata object for a page. */
export function pageMetadata({ path, title, description, absoluteTitle = false, image = ogImage }) {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
      images: [image],
    },
  };
}

export function serviceMetadata(slug) {
  const s = services.find((x) => x.slug === slug);
  return pageMetadata({
    path: `/services/${s.slug}`,
    title: s.title,
    description: s.description,
  });
}
