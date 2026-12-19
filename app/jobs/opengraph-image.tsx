import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const alt =
  "BSM Security and Outsource Services, Goa — Security, housekeeping, office and driver vacancies";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Rendered once at build time — this is a static export. */
export const dynamic = "force-static";

export default function Image() {
  return ogCard({
    eyebrow: "Jobs · BSM Security and Outsource Services",
    title: "Build a career with our team.",
    lead: "Twelve openings: security, housekeeping, office, accounts, driver, reception and data entry.",
    foot: "Apply by Gmail or WhatsApp · Across India",
  });
}
