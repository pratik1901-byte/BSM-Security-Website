import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import JobApplyForm from "@/components/sections/JobApplyForm";

export const metadata: Metadata = pageMetadata({
  path: "/jobs/apply",
  title: "Apply — Job Application Form",
  description:
    "Apply for a security, housekeeping, office, accounts, driver, reception, clerical or data entry position at BSM Security and Outsource Services, Goa.",
  keywords: ["security job application", "apply security guard job Goa"],
});

/**
 * The application form, on a page of its own.
 *
 * The role travels in the query — /jobs/apply/?role=security-guard — rather
 * than in the path, so there is one application page rather than one per
 * vacancy. The same arrangement the contact page already uses for
 * /contact?service=<slug>.
 */
export default function JobApplyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Jobs", path: "/jobs" },
          { name: "Apply", path: "/jobs/apply" },
        ])}
      />
      <JobApplyForm />
    </>
  );
}
