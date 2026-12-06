import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import ClientMarquee from "@/components/sections/ClientMarquee";
import Statement from "@/components/sections/Statement";
import CoreStrengths from "@/components/sections/CoreStrengths";
import VisionMission from "@/components/sections/VisionMission";
import ServicesOverview from "@/components/sections/ServicesOverview";
import CallToAction from "@/components/sections/CallToAction";
import RevealEngine from "@/components/layout/RevealEngine";
import { JsonLd, websiteSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absoluteTitle: true,
  title: "BSM Security & Outsource Service | Manpower & Facility Management in Goa",
  description:
    /* 148 characters. Google shows about 155 on a desktop result and cuts
       the rest, so the sentence is kept inside that: BSM's own fuller
       wording runs to 188 and breaks mid-list, losing facility management
       — the part that says the business has expanded. */
    "BSM Security & Outsource Service provides security guards, manpower outsourcing, housekeeping, office staff, drivers and facility management in Goa.",
  keywords: [
    "private security services",
    "security guard services Goa",
    "manpower outsourcing Goa",
    "facility management Goa",
    "housekeeping services Goa",
    "office staff outsourcing Goa",
    "driver services Goa",
    "industrial security Goa",
    "corporate security Goa",
    "event security Goa",
    "bouncer services Goa",
    "PSU security services",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema} />
      <Hero />
      <ClientMarquee />
      <Statement />
      <CoreStrengths />
      <VisionMission />
      <ServicesOverview />
      <CallToAction />
      <RevealEngine />
    </>
  );
}
