import { site } from "@/lib/site";

export default function manifest() {
  return {
    name: `${site.name} – ${site.tagline}`,
    short_name: site.name,
    description: site.slogan,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#E63946",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
