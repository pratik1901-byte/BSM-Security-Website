"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { ChevronRight, House, Mail, Plus, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TransitionLink } from "@/components/layout/PageTransition";
import { isIndianMobile } from "@/components/sections/EnquiryForm";
import { jobs, jobBySlug, recruitment, type Job } from "@/lib/jobs";
import { site } from "@/lib/site";

const fieldCls =
  "w-full rounded-[3px] border border-line bg-void px-4 py-3 text-sm pointer-coarse:text-base text-bone placeholder:text-dim focus:border-brass focus:outline-none focus:ring-0 transition-colors duration-200";
const labelCls = "block font-mono text-[10px] uppercase tracking-[0.18em] text-bone";
const errorCls = "mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert";

/** Where a finished application is handed off, decided by the device. */
type Channel = "gmail" | "whatsapp";

/**
 * A handed-off application: which channel opened, and the address that was
 * opened in it, kept so the applicant can open it a second time if a popup
 * blocker swallowed the first.
 */
type Handoff = { via: Channel; url: string; repeat: boolean };

type Applicant = {
  name: string;
  age: string;
  phone: string;
  address: string;
  about: string;
  languages: string[];
  fresher: boolean;
  years: string;
};

/**
 * Phone, or something larger.
 *
 * A phone hands the application to WhatsApp, which is where this workforce
 * is reachable. Everything larger — laptop, desktop, iPad, Android tablet —
 * hands it to Gmail's compose screen, where a long application is easier to
 * read over before sending, and where it arrives in BSM's inbox as a record
 * rather than a chat.
 *
 * The user-agent string is asked first, tablets before phones: every phone
 * browser puts "Mobile" in it, an Android tablet does not, and an iPad since
 * iPadOS 13 presents itself as a Mac — or, in its mobile-site mode, as an
 * iPad — so it has to be ruled out by name before the phone test rather than
 * be caught by it.
 *
 * Only when the string says neither does Chromium's own answer decide
 * (userAgentData.mobile, true on a phone and false on a tablet). That order
 * matters: the hint is absent on Safari and can be stale or wrong behind a
 * desktop-mode switch, whereas a string carrying "Mobile" is unambiguous.
 */
function detectChannel(): Channel {
  const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
  const ua = nav.userAgent;
  if (/iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua)) return "gmail";
  if (/Mobile|iPhone|iPod|Windows Phone|BlackBerry|BB10|Opera Mini|IEMobile/i.test(ua)) {
    return "whatsapp";
  }
  if (typeof nav.userAgentData?.mobile === "boolean") {
    return nav.userAgentData.mobile ? "whatsapp" : "gmail";
  }
  return "gmail";
}

/**
 * The application itself, as plain text.
 *
 * One builder for both channels, so the e-mail and the WhatsApp message
 * cannot drift apart and leave BSM reading two different formats.
 */
function applicationText(job: Job, a: Applicant, when: string) {
  return [
    "JOB APPLICATION – BSM SECURITY AND OUTSOURCE SERVICES",
    "",
    `Position Applied For: ${job.title}`,
    ...(job.employmentType ? [`Employment Type: ${job.employmentType}`] : []),
    "",
    "PERSONAL INFORMATION",
    "",
    `Full Name: ${a.name}`,
    `Age: ${a.age}`,
    `Phone Number: ${a.phone}`,
    `Residential Address: ${a.address}`,
    "",
    "PROFESSIONAL INFORMATION",
    "",
    `Experience: ${a.fresher ? "Fresher" : "Experienced"}`,
    `Years of Experience: ${a.fresher ? "Not applicable" : a.years}`,
    `Languages Known: ${a.languages.join(", ")}`,
    "",
    "About You:",
    a.about,
    "",
    "APPLICATION DETAILS",
    "",
    `Application Date: ${when}`,
  ].join("\n");
}

/**
 * Gmail's own compose screen, pre-filled.
 *
 * Deliberately not a mailto: link — that opens whatever desktop mail client
 * the machine happens to have registered, which on a shared or office
 * computer is often nothing at all. This addresses, titles and writes the
 * message, and stops: Gmail asks the applicant to sign in if they are not
 * already, and the Send button is theirs to press.
 *
 * URLSearchParams does the encoding, so the line breaks, the + on the phone
 * number and anything the applicant typed survive the trip intact.
 */
function gmailComposeUrl(to: string, subject: string, body: string) {
  const q = new URLSearchParams({ view: "cm", fs: "1", tf: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

type Errors = Partial<
  Record<"name" | "age" | "experience" | "phone" | "address" | "about" | "languages", string>
>;

/** Server snapshot: the prerendered HTML has no query string to read. */
const NOT_YET = "\u0000";

function Required() {
  return <span className="text-brass">*</span>;
}

/** A numbered band, so the form reads as three short forms rather than one long one. */
function FormSection({
  index,
  title,
  note,
  children,
}: {
  index: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8 first:border-0 first:pt-0">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-brass">
          {index}
        </span>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone">{title}</h2>
      </div>
      {note && <p className="mt-2 text-sm text-mist">{note}</p>}
      <div className="mt-7 space-y-6">{children}</div>
    </section>
  );
}

/**
 * The job application.
 *
 * The role comes from the query string, read from window.location rather
 * than through useSearchParams — which would put this static page behind a
 * Suspense boundary for a value that only matters once the page is
 * interactive. The contact page reads ?service= the same way.
 */
export default function JobApplyForm() {
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  /**
   * Guards against handing the same application off twice.
   *
   * `opening` blocks a double-press landing in one frame, before the state
   * change has swapped the form for the confirmation. `handedOff` remembers
   * what was handed off, so an applicant who presses Edit application and
   * then submits again unchanged is shown the message already waiting rather
   * than given a second copy of it. Refs, not state, because neither is
   * rendered and neither should cause one.
   */
  const opening = useRef(false);
  const handedOff = useRef<{ signature: string; url: string } | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [fresher, setFresher] = useState<boolean | null>(null);
  const [languages, setLanguages] = useState<string[]>([]);
  const [draftLanguage, setDraftLanguage] = useState("");

  /**
   * The chosen role, read from the address bar.
   *
   * Through useSyncExternalStore rather than an effect: the query is state
   * owned by the browser, not by React, and writing it into component state
   * from an effect would mean a second render for every visitor and a
   * cascading-render lint error besides. The server snapshot is a sentinel,
   * because the prerendered HTML has no query string to read.
   */
  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
  }, []);
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => NOT_YET,
  );
  const ready = search !== NOT_YET;
  const job: Job | null = ready
    ? jobBySlug(new URLSearchParams(search).get("role") ?? "") ?? null
    : null;

  /* Which channel this device hands off to — read once the page is
     interactive, so the button and the note below it can say in advance
     what pressing it opens. */
  const channel: Channel | null = ready ? detectChannel() : null;
  const viaGmail = channel === "gmail";

  const clear = (key: keyof Errors) => setErrors((e) => ({ ...e, [key]: undefined }));

  function addLanguage(raw: string) {
    /* A pasted "Konkani, Marathi, Hindi" becomes three entries, not one. */
    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return;
    setLanguages((prev) => {
      const next = [...prev];
      for (const p of parts) {
        if (!next.some((l) => l.toLowerCase() === p.toLowerCase())) next.push(p);
      }
      return next.slice(0, 12);
    });
    setDraftLanguage("");
    clear("languages");
  }

  /**
   * Checks every field before returning, so an applicant sees everything
   * that needs fixing at once rather than discovering one more problem each
   * time they press the button.
   */
  function validate(form: HTMLFormElement): Applicant | null {
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (data.name ?? "").trim();
    const age = (data.age ?? "").trim();
    const years = (data.years ?? "").trim();
    const digits = (data.phone ?? "").replace(/\D/g, "");
    const address = (data.address ?? "").trim();
    const about = (data.about ?? "").trim();
    /* A language typed but not yet added still counts — nobody should lose
       an application to an un-pressed Enter. */
    const pending = draftLanguage.trim();
    const langs = pending ? [...languages, pending] : languages;

    const next: Errors = {};
    if (!name) next.name = "Your full name is required.";

    if (!age) next.age = "Your age is required.";
    else if (!/^\d{1,2}$/.test(age) || Number(age) < 1)
      next.age = "Enter your age in years, as a number.";

    if (!digits) next.phone = "A phone number is required so we can call you back.";
    else if (!isIndianMobile(digits))
      next.phone = "Enter a 10-digit Indian mobile number, starting 6, 7, 8 or 9.";

    if (!address) next.address = "Your full residential address is required.";

    if (fresher === null) next.experience = "Select Fresher or Experienced.";
    else if (!fresher) {
      if (!years) next.experience = "Enter how many years of experience you have.";
      else if (!/^\d{1,2}(\.\d)?$/.test(years) || Number(years) <= 0)
        next.experience = "Enter your experience in years, as a number.";
    }

    if (!about) next.about = "Please write a short introduction about yourself.";
    if (!langs.length) next.languages = "Enter at least one language.";

    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return null;
    }

    return {
      name,
      age,
      phone: `+91${digits}`,
      address,
      about,
      languages: langs,
      fresher: fresher === true,
      years: `${years} year${years === "1" ? "" : "s"}`,
    };
  }

  /**
   * Hands the finished application to the applicant's own Gmail or WhatsApp.
   *
   * Neither channel sends on anybody's behalf, and nothing here reports an
   * application as delivered: the message is written out in full, the
   * applicant reads it over, and the Send button is theirs. There is no
   * server behind this site to send mail from.
   */
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!job || opening.current) return;
    const a = validate(e.currentTarget);
    if (!a) return;

    const via = detectChannel();
    const signature = JSON.stringify([job.slug, a]);
    const previous = handedOff.current;

    /* The same application again: show where the first copy is waiting
       rather than open a second one. */
    if (previous?.signature === signature) {
      setHandoff({ via, url: previous.url, repeat: true });
      return;
    }

    const when = new Date().toLocaleString("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
    });
    const body = applicationText(job, a, when);
    const url =
      via === "gmail"
        ? gmailComposeUrl(
            recruitment.email,
            `New Job Application – ${job.title} – ${a.name}`,
            body,
          )
        : `https://wa.me/${recruitment.number}?text=${encodeURIComponent(body)}`;

    opening.current = true;
    window.setTimeout(() => {
      opening.current = false;
    }, 1200);

    window.open(url, "_blank", "noopener,noreferrer");
    handedOff.current = { signature, url };
    setHandoff({ via, url, repeat: false });
  }

  const shell =
    "bg-void pb-24 pt-28 md:pt-32 lg:pb-28 lg:pt-[calc(var(--nav-h)+2.75rem)]";

  /* First paint, before the query string has been read. */
  if (!ready) {
    return (
      <div className={shell}>
        <div className="shell">
          <div className="mx-auto h-40 max-w-3xl" />
        </div>
      </div>
    );
  }

  /* Reached without a role, or with one that does not exist. */
  if (!job) {
    return (
      <div className={shell}>
        <div className="shell mx-auto max-w-3xl">
          <h1 className="font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold tracking-[-0.025em] text-bone">
            Choose a position
          </h1>
          <p className="mt-4 text-mist">
            Pick the role you would like to apply for and the form will open with it filled in.
          </p>
          <ul className="mt-10">
            {jobs.map((j) => (
              <li key={j.slug} className="border-t border-line last:border-b">
                <TransitionLink
                  href={`/jobs/apply/?role=${j.slug}`}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className="font-display text-lg font-semibold text-bone transition-colors duration-200 group-hover:text-brass">
                      {j.title}
                    </span>
                    {j.employmentType && (
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                        {j.employmentType}
                      </span>
                    )}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-brass"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className={shell}>
      <div className="shell">
        <div className="mx-auto max-w-3xl">
          {/* ---- Heading --------------------------------------------- */}
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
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
              <li>
                <TransitionLink href="/jobs" className="transition-colors duration-300 hover:text-brass">
                  Jobs
                </TransitionLink>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3" strokeWidth={1.75} />
              </li>
              <li className="text-mist" aria-current="page">
                Apply
              </li>
            </ol>
          </nav>

          {handoff && (
            /*
             * The confirmation.
             *
             * It states plainly that nothing has been sent, because nothing
             * has: both channels hand the message to the applicant's own
             * account and wait for them to press Send. Claiming receipt here
             * would be a claim this site cannot make — there is no server
             * behind it to confirm anything.
             */
            <div
              className="mt-8 border border-brass/40 bg-brass/[0.05] p-8 md:p-10"
              role="status"
              aria-live="polite"
            >
              <span className="icon-tile">
                {handoff.via === "gmail" ? (
                  <Mail className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <WhatsAppIcon className="h-5 w-5" />
                )}
              </span>

              <h1 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-bone">
                {handoff.via === "gmail"
                  ? "Your application email is ready!"
                  : "Your application message is ready!"}
              </h1>

              {handoff.repeat && (
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
                  Already waiting — no second copy has been opened
                </p>
              )}

              <p className="mt-4 text-lead text-mist">
                {handoff.via === "gmail"
                  ? "Please review your application and click Send in Gmail to complete your submission."
                  : "Please review the details and press Send in WhatsApp to complete your application."}
              </p>

              <p className="mt-4 text-mist">
                {handoff.via === "gmail"
                  ? "Thank you for considering BSM Security and Outsource Services. Our recruitment team will review your application once it has been received and contact you if your profile matches our requirements."
                  : "Thank you for your interest in BSM Security and Outsource Services. Our recruitment team will review your application once received."}
              </p>

              {/* The honest part: what has and has not happened. */}
              <p className="mt-6 border-t border-brass/20 pt-6 text-sm text-mist">
                Nothing has been sent yet. Your application for{" "}
                <strong className="font-semibold text-bone">{job.title}</strong> is waiting in{" "}
                {handoff.via === "gmail" ? (
                  <>
                    Gmail, addressed to{" "}
                    <strong className="font-semibold text-bone">{recruitment.email}</strong>. If
                    Gmail asked you to sign in, your application is held on the compose screen
                    behind it.
                  </>
                ) : (
                  <>
                    WhatsApp, addressed to{" "}
                    <strong className="font-semibold text-bone">{recruitment.display}</strong>.
                  </>
                )}{" "}
                If {handoff.via === "gmail" ? "Gmail" : "WhatsApp"} did not open, use the button
                below — or call {site.contact.phone} instead.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <TransitionLink href="/jobs" className="job-apply">
                  Back to openings
                </TransitionLink>
                <a
                  href={handoff.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="job-apply job-apply-quiet"
                >
                  {handoff.via === "gmail" ? (
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <WhatsAppIcon className="h-4 w-4" />
                  )}
                  Open {handoff.via === "gmail" ? "Gmail" : "WhatsApp"} again
                </a>
                <button
                  type="button"
                  onClick={() => setHandoff(null)}
                  className="job-apply job-apply-quiet"
                >
                  Edit application
                </button>
              </div>
            </div>
          )}

          {/*
            The form stays mounted behind the confirmation rather than being
            swapped out for it. Its fields are uncontrolled — read from the
            form itself on submit — so unmounting them would throw away
            everything the applicant typed, and Edit application would hand
            them an empty form instead of their own words back.
          */}
          <div hidden={handoff !== null}>
            <h1 className="mt-7 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-bone">
              Application Form
            </h1>

            {/* Which role — stated once, at the top, and again in section 03. */}
            <div className="mt-6 border-l-2 border-brass bg-ink/60 px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                You are applying for
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold tracking-[-0.01em] text-brass">
                {job.title}
              </p>
              {job.employmentType && (
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">
                  {job.employmentType}
                </p>
              )}
            </div>

            <p className="mt-6 text-sm text-mist">
              All fields marked <span className="text-brass">*</span> are required. When you have
              filled them in, your application opens in{" "}
              {viaGmail ? "Gmail, addressed to BSM" : "WhatsApp"} for you to read over and send
              yourself.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-12 space-y-10">
              {/* ---- 01 Personal ------------------------------------- */}
              <FormSection index="01" title="Personal information">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="job-name" className={labelCls}>
                      Full name <Required />
                    </label>
                    <input
                      id="job-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "job-name-error" : undefined}
                      onChange={() => errors.name && clear("name")}
                      className={`mt-2.5 ${fieldCls} ${errors.name ? "!border-alert" : ""}`}
                    />
                    {errors.name && (
                      <p id="job-name-error" role="alert" className={errorCls}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="job-age" className={labelCls}>
                      Age <Required />
                    </label>
                    <input
                      id="job-age"
                      name="age"
                      type="text"
                      inputMode="numeric"
                      maxLength={2}
                      aria-invalid={errors.age ? true : undefined}
                      aria-describedby={errors.age ? "job-age-error" : undefined}
                      onChange={() => errors.age && clear("age")}
                      className={`mt-2.5 ${fieldCls} ${errors.age ? "!border-alert" : ""}`}
                    />
                    {errors.age && (
                      <p id="job-age-error" role="alert" className={errorCls}>
                        {errors.age}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="job-phone" className={labelCls}>
                    Phone number <Required />
                  </label>
                  <div
                    className={`mt-2.5 flex items-stretch overflow-hidden rounded-[3px] border ${
                      errors.phone ? "border-alert" : "border-line"
                    } bg-void transition-colors duration-200 focus-within:border-brass`}
                  >
                    <span
                      className="flex shrink-0 items-center border-r border-line px-4 font-mono text-sm text-mist"
                      aria-hidden="true"
                    >
                      +91
                    </span>
                    <input
                      id="job-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={13}
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={errors.phone ? "job-phone-error" : "job-phone-hint"}
                      onChange={() => errors.phone && clear("phone")}
                      className="w-full bg-transparent px-4 py-3 text-sm pointer-coarse:text-base text-bone placeholder:text-dim focus:outline-none"
                    />
                  </div>
                  {errors.phone ? (
                    <p id="job-phone-error" role="alert" className={errorCls}>
                      {errors.phone}
                    </p>
                  ) : (
                    <p
                      id="job-phone-hint"
                      className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mist"
                    >
                      10-digit Indian mobile number
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="job-address" className={labelCls}>
                    Residential address <Required />
                  </label>
                  <textarea
                    id="job-address"
                    name="address"
                    rows={3}
                    maxLength={300}
                    aria-invalid={errors.address ? true : undefined}
                    aria-describedby={errors.address ? "job-address-error" : undefined}
                    onChange={() => errors.address && clear("address")}
                    placeholder="House or flat, road, locality, city, state and PIN code"
                    className={`mt-2.5 resize-none ${fieldCls} ${errors.address ? "!border-alert" : ""}`}
                  />
                  {errors.address && (
                    <p id="job-address-error" role="alert" className={errorCls}>
                      {errors.address}
                    </p>
                  )}
                </div>
              </FormSection>

              {/* ---- 02 Professional --------------------------------- */}
              <FormSection index="02" title="Professional information">
                <fieldset>
                  <legend className={labelCls}>
                    Experience <Required />
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-3">
                    {[
                      { key: true, label: "Fresher" },
                      { key: false, label: "Experienced" },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        aria-pressed={fresher === opt.key}
                        aria-invalid={errors.experience && fresher === null ? true : undefined}
                        onClick={() => {
                          setFresher(opt.key);
                          clear("experience");
                        }}
                        className={`rounded-[3px] border px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 ${
                          fresher === opt.key
                            ? "border-brass bg-brass/10 text-brass"
                            : "border-line text-mist hover:border-brass/50 hover:text-bone"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {fresher === false && (
                    <div className="mt-5">
                      <label htmlFor="job-years" className={labelCls}>
                        Years of experience <Required />
                      </label>
                      <input
                        id="job-years"
                        name="years"
                        type="text"
                        inputMode="decimal"
                        maxLength={4}
                        aria-invalid={errors.experience ? true : undefined}
                        onChange={() => errors.experience && clear("experience")}
                        placeholder="e.g. 3"
                        className={`mt-2.5 sm:max-w-[12rem] ${fieldCls} ${errors.experience ? "!border-alert" : ""}`}
                      />
                    </div>
                  )}
                  {errors.experience && (
                    <p role="alert" className={errorCls}>
                      {errors.experience}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label htmlFor="job-about" className={labelCls}>
                    About you <Required />
                  </label>
                  <textarea
                    id="job-about"
                    name="about"
                    rows={5}
                    maxLength={600}
                    aria-invalid={errors.about ? true : undefined}
                    aria-describedby={errors.about ? "job-about-error" : undefined}
                    onChange={() => errors.about && clear("about")}
                    placeholder="A short introduction: your background, any security or defence service, and why you are applying."
                    className={`mt-2.5 resize-none ${fieldCls} ${errors.about ? "!border-alert" : ""}`}
                  />
                  {errors.about && (
                    <p id="job-about-error" role="alert" className={errorCls}>
                      {errors.about}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="job-language" className={labelCls}>
                    Languages known <Required />
                  </label>
                  <div className="mt-2.5 flex gap-2">
                    <input
                      id="job-language"
                      type="text"
                      value={draftLanguage}
                      maxLength={28}
                      autoComplete="off"
                      aria-invalid={errors.languages ? true : undefined}
                      aria-describedby="job-language-hint"
                      onChange={(e) => setDraftLanguage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === ",") {
                          e.preventDefault();
                          addLanguage(draftLanguage);
                        }
                      }}
                      placeholder="Konkani, Marathi, Hindi, English…"
                      className={`${fieldCls} ${errors.languages ? "!border-alert" : ""}`}
                    />
                    <button
                      type="button"
                      onClick={() => addLanguage(draftLanguage)}
                      aria-label="Add this language"
                      className="shrink-0 rounded-[3px] border border-line px-4 text-mist transition-colors duration-200 hover:border-brass hover:text-brass"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                  <p
                    id="job-language-hint"
                    className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mist"
                  >
                    Type a language and press Enter — add as many as you speak
                  </p>
                  {languages.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {languages.map((lang) => (
                        <li key={lang}>
                          <button
                            type="button"
                            onClick={() => setLanguages((prev) => prev.filter((l) => l !== lang))}
                            aria-label={`Remove ${lang}`}
                            className="inline-flex items-center gap-2 rounded-[3px] border border-brass/40 bg-brass/[0.06] py-2 pl-3.5 pr-2.5 text-sm text-bone transition-colors duration-200 hover:border-alert hover:text-alert"
                          >
                            {lang}
                            <X className="h-3.5 w-3.5" strokeWidth={2} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {errors.languages && (
                    <p role="alert" className={errorCls}>
                      {errors.languages}
                    </p>
                  )}
                </div>
              </FormSection>

              {/* ---- 03 Application details -------------------------- */}
              <FormSection
                index="03"
                title="Application details"
                note="Taken from the vacancy you chose — nothing to fill in here."
              >
                <dl
                  className={`grid gap-px overflow-hidden rounded-[3px] border border-line bg-line ${
                    job.employmentType ? "sm:grid-cols-2" : ""
                  }`}
                >
                  <div className="bg-void p-5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                      Position applied for
                    </dt>
                    <dd className="mt-2 font-display text-lg font-semibold text-bone">
                      {job.title}
                    </dd>
                  </div>
                  {job.employmentType && (
                    <div className="bg-void p-5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                        Employment type
                      </dt>
                      <dd className="mt-2 font-display text-lg font-semibold text-bone">
                        {job.employmentType}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="text-sm text-mist">
                  Applying for a different role?{" "}
                  <TransitionLink href="/jobs" className="text-brass underline underline-offset-4">
                    Back to the openings
                  </TransitionLink>
                  .
                </p>
              </FormSection>

              {/* ---- Submit ------------------------------------------ */}
              <div className="border-t border-line pt-8">
                <button type="submit" className="job-apply w-full sm:w-auto sm:px-10">
                  {viaGmail ? (
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <WhatsAppIcon className="h-4 w-4" />
                  )}
                  {viaGmail ? "Review & Send via Gmail" : "Apply via WhatsApp"}
                </button>
                <p className="mt-4 text-sm text-mist">
                  {viaGmail ? (
                    <>
                      Opens Gmail&rsquo;s compose screen with your application written out and
                      addressed to {recruitment.email}. Nothing is sent until you press Send
                      there.
                    </>
                  ) : (
                    <>
                      Opens WhatsApp with your application filled in, addressed to{" "}
                      {recruitment.display}. Nothing is sent until you press Send there.
                    </>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
