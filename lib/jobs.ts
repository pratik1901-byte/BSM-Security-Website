/**
 * Recruitment — the roles BSM is hiring for, and where an application goes.
 *
 * The wording is BSM's own and is reproduced verbatim. Nothing here states a
 * salary, a benefit, an eligibility rule, a required length of experience or
 * a posting location: none of that has been supplied, and a recruitment page
 * that invents it is a page that misleads an applicant.
 *
 * The order of this list is the order of the listings on the page.
 */

export type Job = {
  /** Carried in the apply link: /jobs/apply/?role=<slug>. */
  slug: string;
  index: string;
  title: string;
  employmentType: string;
  /** Two or three lines. The listing shows it in full — there is no detail page. */
  description: string;
  responsibilities: string[];
};

export const jobs: Job[] = [
  {
    slug: "security-guard",
    index: "01",
    title: "Security Guard",
    employmentType: "Full-time / Part-time",
    description:
      "Responsible and disciplined individuals are invited to join BSM Security Agency as Security Guards. The role involves protecting assigned premises, monitoring access, conducting security patrols, and ensuring the safety of people and property.",
    responsibilities: [
      "Monitor and safeguard assigned premises.",
      "Manage entry and exit procedures.",
      "Conduct regular security patrols.",
      "Identify and report suspicious activities.",
      "Maintain discipline and follow security protocols.",
    ],
  },
  {
    slug: "security-officer-supervisor",
    index: "02",
    title: "Security Officer / Supervisor",
    employmentType: "Full-time",
    description:
      "Join our team as a Security Supervisor and oversee security personnel, coordinate daily operations, maintain discipline, and ensure effective security management at assigned locations.",
    responsibilities: [
      "Supervise and coordinate security personnel.",
      "Monitor daily security operations.",
      "Maintain attendance and duty records.",
      "Coordinate with clients and management.",
      "Handle and report security incidents.",
    ],
  },
  {
    slug: "lady-security-guard",
    index: "03",
    title: "Lady Security Guard",
    employmentType: "Full-time",
    description:
      "We invite responsible and disciplined female candidates to join our team as Lady Security Guards. The position involves maintaining security, managing access control, and supporting safety requirements at assigned premises.",
    responsibilities: [
      "Monitor and maintain security.",
      "Manage visitor entry and exit procedures.",
      "Conduct routine security checks.",
      "Assist female visitors and employees when required.",
      "Report suspicious activities.",
    ],
  },
  {
    slug: "bouncer",
    index: "04",
    title: "Bouncer",
    employmentType: "Event-based",
    description:
      "We are looking for alert, physically fit, and disciplined individuals for event-based Bouncer opportunities. The role involves crowd management, access control, and maintaining order during events.",
    responsibilities: [
      "Manage crowd movement and access control.",
      "Maintain order during events.",
      "Monitor entrances and restricted areas.",
      "Prevent unauthorized access.",
      "Coordinate with event management teams.",
    ],
  },
];

/**
 * Where a completed application is sent.
 *
 * The site is a static export with no server behind it, so the form cannot
 * deliver mail itself. It hands the finished application to WhatsApp
 * instead, addressed to BSM's recruitment line — the applicant presses Send
 * there, so the message leaves their own account and nothing is ever
 * reported as delivered when it has not been.
 *
 * `number` is the wa.me form: country code, no plus, no spaces. `email` is
 * where an application from a desktop, laptop or tablet is addressed — Gmail
 * opens its compose screen with the application written out, and the
 * applicant presses Send from their own account.
 */
export const recruitment = {
  display: "+91 87889 65649",
  number: "918788965649",
  email: "bsmsecurityagency@gmail.com",
};

export const jobBySlug = (slug: string) => jobs.find((j) => j.slug === slug);
