import { site } from "@/lib/site";

/**
 * Interim lead hand-off until a backend (database + email) is connected:
 * opens WhatsApp with the inquiry pre-filled so no request is lost.
 * The page URL (including any UTM parameters) is appended for attribution.
 */
export function sendLeadViaWhatsApp(title, fields) {
  const lines = [
    `*${title}*`,
    ...fields
      .filter(([, value]) => value && String(value).trim())
      .map(([label, value]) => `${label}: ${String(value).trim()}`),
    "",
    `Page: ${window.location.href}`,
  ];

  const url = `${site.whatsappBase}?text=${encodeURIComponent(lines.join("\n"))}`;
  // Note: with noopener, window.open() always returns null, so do not
  // treat that as a blocked popup.
  window.open(url, "_blank", "noopener,noreferrer");
}
