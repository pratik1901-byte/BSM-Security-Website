import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const alt =
  "BSM Security and Outsource Services, Goa — Security, housekeeping, staffing and facility management";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Rendered once at build time — this is a static export. */
export const dynamic = "force-static";

export default function Image() {
  return ogCard({
    eyebrow: "Services · BSM Security and Outsource Services",
    title: "Workforce solutions, matched to the site.",
    lead: "Thirteen categories, each beginning with a survey and a written deployment plan.",
    foot: "Guards · Housekeeping · Office staff · Drivers · Facility management",
  });
}
