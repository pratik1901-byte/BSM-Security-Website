import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import ClientMarquee from "@/components/sections/ClientMarquee";
import InaugurationFeature from "@/components/sections/InaugurationFeature";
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
  /* The brand name leads the title, because it is the name the home page
     is trying to be known by; what the business does follows it. */
  title: "BSM Security and Outsource Services | Security & Manpower Solutions",
  description:
    /* 143 characters. Google shows about 155 on a desktop result and cuts
       the rest, so the sentence is kept inside that. */
    "BSM Security and Outsource Services provides professional security personnel, manpower and facility support across India, with its head office in Goa.",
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
      <InaugurationFeature />
      <Statement />
      <CoreStrengths />
      <VisionMission />
      <ServicesOverview />
      <CallToAction />
      <RevealEngine />
    </>
  );
}
