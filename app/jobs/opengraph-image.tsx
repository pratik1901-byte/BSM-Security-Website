import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const alt = "BSM Security Agency, Goa — Jobs and careers in security";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Rendered once at build time — this is a static export. */
export const dynamic = "force-static";

export default function Image() {
  return ogCard({
    eyebrow: "Jobs · BSM Security Agency",
    title: "Build a career in security with our team.",
    lead: "Security guard, supervisor, lady security guard and event bouncer roles.",
    foot: "Apply by WhatsApp · Across India",
  });
}
