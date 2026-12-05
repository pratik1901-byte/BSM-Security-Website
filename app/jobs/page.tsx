import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ChevronRight, House } from "lucide-react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { jobs } from "@/lib/jobs";

export const metadata: Metadata = pageMetadata({
  path: "/jobs",
  title: "Current Job Openings — Security Guard, Supervisor and Bouncer Vacancies",
  description:
    "Four current vacancies at BSM Security Agency, Goa: security guard, security officer or supervisor, lady security guard and event bouncer. Read the role and apply.",
  keywords: [
    "security guard jobs Goa",
    "security supervisor jobs Goa",
    "lady security guard jobs",
    "bouncer jobs Goa",
    "security agency vacancies Goa",
    "security jobs India",
  ],
});

/**
 * The vacancies board.
 *
 * Deliberately not built on PageHero. Every other page on this site opens
 * with a full screen of masthead, which is right for a page that has to
 * introduce itself — and wrong here: somebody who clicked Jobs came to read
 * the jobs, and should not have to scroll past a cover to reach them. The
 * heading, the count and the first vacancy are all on the first screen.
 *
 * There are no reveal animations on this page and no RevealEngine. Listings
 * a visitor came to read should not be waiting on a scroll trigger to
 * become visible.
 */
export default function JobsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Jobs", path: "/jobs" },
        ])}
      />

      <div className="bg-void pb-24 pt-28 md:pt-32 lg:pb-28 lg:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="shell">
          {/* ---- Heading ------------------------------------------------- */}
          <header className="job-divider pb-10 md:pb-12">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                <li>
                  <TransitionLink
                    href="/"
                    className="flex items-center gap-1.5 transition-colors duration-300 hover:text-brass"
                  >
                    <House className="h-3 w-3" strokeWidth={1.75} />
                    Home
                  </TransitionLink>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.75} />
                </li>
                <li className="text-mist" aria-current="page">
                  Jobs
                </li>
              </ol>
            </nav>

            <h1 className="mt-7 font-display text-[clamp(2rem,5.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-bone">
              Current Job Openings
            </h1>
            <p className="mt-4 max-w-xl text-lead text-mist">
              Find your next opportunity with BSM Security Agency.
            </p>

            <p className="mt-8 flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
              <span className="font-display text-2xl font-semibold tracking-[-0.02em]">
                {String(jobs.length).padStart(2, "0")}
              </span>
              Available positions
            </p>
          </header>

          {/* ---- The vacancies ------------------------------------------- */}
          <ol>
            {jobs.map((job) => (
              <li
                key={job.slug}
                id={job.slug}
                className="job-divider py-10 md:py-12 lg:py-14"
              >
                <div className="lg:grid lg:grid-cols-12 lg:gap-10">
                  {/* Title, type, and — on desktop — the action. */}
                  <div className="lg:col-span-4">
                    <p className="font-mono text-[13px] font-semibold tracking-[0.2em] text-brass">
                      {job.index}
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.5rem,3.2vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-bone">
                      {job.title}
                    </h2>
                    <p className="mt-4 inline-flex items-center border border-brass/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brass">
                      {job.employmentType}
                    </p>

                    <div className="mt-7 hidden lg:block">
                      <TransitionLink
                        href={`/jobs/apply/?role=${job.slug}`}
                        className="job-apply"
                        aria-label={`Apply now for ${job.title}`}
                      >
                        Apply Now
                      </TransitionLink>
                    </div>
                  </div>

                  {/* The brief and the duties. */}
                  <div className="mt-6 lg:col-span-8 lg:mt-0">
                    <p className="max-w-3xl leading-relaxed text-mist">{job.description}</p>

                    <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                      Key responsibilities
                    </p>
                    <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-mist">
                          <span
                            className="mt-[0.6em] h-1 w-1 shrink-0 bg-brass"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Phone and tablet: the action closes the listing. */}
                    <div className="mt-8 lg:hidden">
                      <TransitionLink
                        href={`/jobs/apply/?role=${job.slug}`}
                        className="job-apply w-full sm:w-auto"
                        aria-label={`Apply now for ${job.title}`}
                      >
                        Apply Now
                      </TransitionLink>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
