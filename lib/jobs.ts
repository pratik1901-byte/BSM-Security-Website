/**
 * Recruitment — the roles BSM is hiring for, and where an application goes.
 *
 * The wording is BSM's own and is reproduced verbatim. Nothing here states a
 * salary, a benefit, an eligibility rule, a required length of experience or
 * a posting location: none of that has been supplied, and a recruitment page
 * that invents it is a page that misleads an applicant.
 *
 * The order of this list is the order of the listings on the page: the four
 * security roles BSM has always posted, then the outsourcing roles.
 */

export type Job = {
  /** Carried in the apply link: /jobs/apply/?role=<slug>. */
  slug: string;
  index: string;
  title: string;
  /**
   * Full-time, part-time, event-based. Optional, and absent on the
   * outsourcing roles: whether a post is full-time is an employment
   * condition, and BSM has stated it only for the four security roles.
   */
  employmentType?: string;
  /** Two or three lines. The listing shows it in full — there is no detail page. */
  description: string;
};

export const jobs: Job[] = [
  {
    slug: "security-guard",
    index: "01",
    title: "Security Guard",
    employmentType: "Full-time / Part-time",
    description:
      "Responsible and disciplined individuals are invited to join BSM Security and Outsource Services as Security Guards. The role involves protecting assigned premises, monitoring access, conducting security patrols, and ensuring the safety of people and property.",
  },
  {
    slug: "security-officer-supervisor",
    index: "02",
    title: "Security Officer / Supervisor",
    employmentType: "Full-time",
    description:
      "Join our team as a Security Supervisor and oversee security personnel, coordinate daily operations, maintain discipline, and ensure effective security management at assigned locations.",
  },
  {
    slug: "lady-security-guard",
    index: "03",
    title: "Lady Security Guard",
    employmentType: "Full-time",
    description:
      "We invite responsible and disciplined female candidates to join our team as Lady Security Guards. The position involves maintaining security, managing access control, and supporting safety requirements at assigned premises.",
  },
  {
    slug: "bouncer",
    index: "04",
    title: "Bouncer",
    employmentType: "Event-based",
    description:
      "We are looking for alert, physically fit, and disciplined individuals for event-based Bouncer opportunities. The role involves crowd management, access control, and maintaining order during events.",
  },

  /* The outsourcing roles, added with the expansion to BSM Security &
     Outsource Service. BSM has not stated an employment type for these, so
     none is shown. */
  {
    slug: "driver",
    index: "05",
    title: "Driver",
    description:
      "Drivers are invited to join BSM Security and Outsource Services for deployment to corporate offices, industries and other establishments. The role involves safe driving, day-to-day upkeep of the assigned vehicle and keeping to duty schedules.",
  },
  {
    slug: "housekeeping-staff",
    index: "06",
    title: "Housekeeping Staff",
    description:
      "We invite housekeeping staff to join our team for deployment at client premises. The role involves cleaning and upkeep of assigned areas, maintaining hygiene standards and supporting routine facility maintenance.",
  },
  {
    slug: "office-staff",
    index: "07",
    title: "Office Staff",
    description:
      "Office staff are invited to join BSM Security and Outsource Services for deployment at client offices. The role involves supporting day-to-day office functions, handling documentation and assisting with routine administrative work.",
  },
  {
    slug: "accounts-staff",
    index: "08",
    title: "Accounts Staff",
    description:
      "We are looking for accounts staff to support the financial and record-keeping work of our clients. The role involves maintaining accounts and payment records, assisting with financial documentation and handling routine accounting tasks.",
  },
  {
    slug: "production-staff",
    index: "09",
    title: "Production Staff",
    description:
      "Production staff are invited to join our team for deployment at industrial and manufacturing establishments. The role involves supporting production activities, handling materials and following the safety procedures in force at the site.",
  },
  {
    slug: "receptionist",
    index: "10",
    title: "Receptionist",
    description:
      "We invite receptionists to join BSM Security and Outsource Services for deployment at client front offices. The role involves attending to visitors, handling calls and enquiries, and maintaining visitor records.",
  },
  {
    slug: "clerk",
    index: "11",
    title: "Clerk",
    description:
      "Clerks are invited to join our team for deployment at client offices and establishments. The role involves maintaining registers and records, preparing and filing documents, and supporting routine clerical work.",
  },
  {
    slug: "data-entry-operator",
    index: "12",
    title: "Data Entry Operator",
    description:
      "We are looking for data entry operators to support the record-keeping work of our clients. The role involves entering and updating records, maintaining accuracy in data handling and supporting routine documentation.",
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
