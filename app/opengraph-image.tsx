import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const alt =
  "BSM Security and Outsource Services, Goa — Protecting industries. Securing Businesses. Building Trust.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Rendered once at build time — this is a static export. */
export const dynamic = "force-static";

export default function Image() {
  return ogCard({
    eyebrow: "Security & Outsourcing · Goa, India",
    title: "Protecting industries. Securing businesses. Building trust.",
    lead: "Security personnel, housekeeping, office staff, drivers and integrated facility management — deployed and supervised.",
    foot: "Site survey · Written plan · Verified supervision",
  });
}
