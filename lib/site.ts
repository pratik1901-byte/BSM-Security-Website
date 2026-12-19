/**
 * Single source of truth for BSM's site content.
 *
 * Anything wrapped in square brackets is an UNVERIFIED placeholder. It renders
 * on the page with a distinct treatment (see <Placeholder />) so it is obvious
 * what still needs real information from BSM. Nothing here invents awards,
 * certifications, client names, headcount, years of operation or statistics.
 */

const getSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    const host = process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/$/, "");
    return host.startsWith("http") ? host : `https://${host}`;
  }
  return "https://www.bsmsecurityagency.com";
};

export const site = {
  name: "BSM",
  legalName: "BSM SECURITY & OUTSOURCE SERVICE",
  tagline: "Protecting industries. Securing Businesses. Building Trust.",
  /**
   * The site-wide description: the root <head> default, the web manifest and
   * the organisation in the structured data all read it.
   *
   * It names the whole of what BSM does. The business began as a security
   * agency, was established in 2013 under DGR sponsorship and, on the
   * completion of that tenure, continued under a Partnership Deed (see
   * lib/about) — expanding since into manpower outsourcing and facility
   * management. Nothing here says the DGR empanelment is current, because
   * it is not.
   */
  description:
    "BSM Security and Outsource Services provides professional security services, manpower outsourcing, housekeeping, office staffing, driver services and facility management solutions across Goa.",
  /**
   * The address the site is served from, and what every absolute URL is
   * built on: the canonical link, the sitemap, the structured data and the
   * share cards.
   *
   * It has to be an address that answers, because the share cards are
   * absolute URLs built on it: while this said bsmsecurityagency.vercel.app
   * — which now returns 404 — every WhatsApp and social preview pointed at
   * a dead image and showed nothing.
   *
   * The live site is www.bsmsecurityagency.com (the apex redirects to it),
   * so that is the default rather than something a deploy has to remember
   * to override. NEXT_PUBLIC_SITE_URL still wins if it is set, which is
   * what a preview deployment uses.
   */
  url: getSiteUrl(),
  locale: "en_IN",
  region: "Goa, India",

  contact: {
    /* All three lines, in the order BSM gave them. The first is primary. */
    phones: [
      { display: "+91 94212 49677", href: "tel:+919421249677" },
      { display: "+91 87889 65649", href: "tel:+918788965649" },
      { display: "+91 87623 26038", href: "tel:+918762326038" },
    ],
    phone: "+91 94212 49677",
    phoneHref: "tel:+919421249677",
    email: "contact@bsmsecurityagency.com",
    emailHref: "mailto:contact@bsmsecurityagency.com",
    /* WhatsApp lines, same formatting as the phone list. */
    whatsapps: [{ display: "+91 94212 49677", href: "https://wa.me/919421249677" }],
    /* The WhatsApp line for each office, shown separately on the contact page. */
    whatsappByOffice: [
      {
        label: "Head Office",
        display: "+91 94212 49677",
        href: "https://wa.me/919421249677",
      },
      {
        label: "Branch Office",
        display: "+91 87623 26038",
        href: "https://wa.me/918762326038",
      },
    ],
    whatsapp: "+91 94212 49677",
    whatsappHref: "https://wa.me/919421249677",
    address: {
      street: "Kurtarkar Classic A2, Shop no. G-7, Opposite Lawande Hospital, Aquem",
      locality: "Margao",
      region: "Goa",
      postalCode: "403601",
      country: "India",
    },
    hours: [{ days: "Monday – Saturday", time: "9:00 AM – 5:30 PM" }],
    /* Service availability is separate from when the office is open. */
    servicesAvailable: "24 × 7",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Kurtarkar+Classic+A2,+Shop+no.+G-7,+Opposite+Lawande+Hospital,+Aquem,+Margao,+Goa+403601",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Branch", href: "/branch" },
    { label: "Clients", href: "/clients" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
    { label: "Jobs", href: "/jobs" },
  ],

  /** Where enquiries are delivered. Mirrors ENQUIRY_TO_EMAIL on the server. */
  enquiryInbox: "contact@bsmsecurityagency.com",
} as const;

export type ServiceSlug =
  | "public-sector-government-defence-security"
  | "industrial-corporate-security"
  | "security-guard-services"
  | "bouncer-personal-security-services"
  | "access-control-surveillance"
  | "banking-commercial-security"
  | "residential-institutional-security"
  | "wedding-event-specialised-security"
  | "security-training-personnel-development"
  | "housekeeping-services"
  | "office-staff-administration"
  | "driver-services"
  | "manpower-outsourcing-facility-management";

export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  points: string[];
  /**
   * An additional service offered alongside the core security categories,
   * carried through the page with the brass treatment.
   */
  highlight?: boolean;
};

/**
 * BSM's service categories, supplied by BSM and reproduced verbatim —
 * headings and bullet points are not reworded, reordered or added to.
 */
/**
 * The four highlights along the foot of the hero. BSM's wording, verbatim;
 * nothing here is a statistic the agency has not stated. "30+ Years" is the
 * leadership's experience in the security industry, not the agency's age —
 * the agency was established in 2013, which is the first highlight.
 */
export const heroHighlights = [
  { value: "2013", note: "Year of Agency Establishment" },
  { value: "30+ Years", note: "Security Industry Leadership Experience" },
  {
    value: "Military-Guided Training",
    note: "Discipline, Professional Conduct & Operational Preparedness",
  },
  {
    value: "PSU Experience",
    note: "Operational Experience Across Major Public Sector Undertakings",
  },
];

export const services: Service[] = [
  {
    slug: "public-sector-government-defence-security",
    index: "01",
    title: "PUBLIC SECTOR, GOVERNMENT & DEFENCE Ex-SERVICEMEN SECURITY SERVICES",
    points: [
      "Security services for Public Sector Undertakings (PSUs).",
      "Security for government departments and establishments.",
      "Security services for defence-related establishments.",
      "Security personnel deployment for public infrastructure.",
      "Security arrangements for government institutions and facilities.",
    ],
  },
  {
    slug: "industrial-corporate-security",
    index: "02",
    title: "INDUSTRIAL & CORPORATE SECURITY",
    points: [
      "Security services for industrial establishments and manufacturing units.",
      "Corporate offices and commercial premises security.",
      "Security for factories, warehouses and industrial facilities.",
      "Perimeter security and restricted-area monitoring.",
      "Protection of industrial assets, equipment and infrastructure.",
    ],
  },
  {
    slug: "security-guard-services",
    index: "03",
    title: "SECURITY GUARD SERVICES",
    points: [
      "Deployment of trained and uniformed security guards.",
      "Armed and unarmed security personnel, subject to applicable licences and permissions.",
      "Static security and round-the-clock guarding.",
      "Entry and exit point security.",
      "Visitor management and identity verification.",
      "Protection of personnel, property and premises.",
    ],
  },
  {
    slug: "bouncer-personal-security-services",
    index: "04",
    title: "BOUNCER & PERSONAL SECURITY SERVICES",
    points: [
      "Professional bouncer deployment for weddings and private events.",
      "Bouncer services for clubs, bars, hotels and entertainment venues.",
      "VIP and guest protection.",
      "Crowd control and access management.",
      "Prevention of unauthorised entry and disturbance management.",
      "Security personnel for concerts, parties and special events.",
      "Personal security assistance for individuals and special guests.",
    ],
  },
  {
    slug: "access-control-surveillance",
    index: "05",
    title: "ACCESS CONTROL & SURVEILLANCE",
    points: [
      "Entry and exit monitoring.",
      "Visitor and contractor verification.",
      "Vehicle movement monitoring.",
      "Restricted-area access management.",
      "CCTV surveillance monitoring and reporting.",
      "Security checks and incident reporting.",
    ],
  },
  {
    slug: "banking-commercial-security",
    index: "06",
    title: "BANKING & COMMERCIAL SECURITY",
    points: [
      "Security for banks and financial establishments.",
      "Security for commercial complexes and business premises.",
      "ATM premises security.",
      "Cash movement escort services, subject to applicable requirements.",
      "Protection of valuable assets and business infrastructure.",
    ],
  },
  {
    slug: "residential-institutional-security",
    index: "07",
    title: "RESIDENTIAL & INSTITUTIONAL SECURITY",
    points: [
      "Security for residential complexes and housing societies.",
      "Security for educational institutions and campuses.",
      "Security for hospitals and healthcare establishments.",
      "Security for hotels, resorts and hospitality premises.",
      "Security for shopping complexes and retail establishments.",
    ],
  },
  {
    slug: "wedding-event-specialised-security",
    index: "08",
    title: "WEDDING, EVENT & SPECIALISED SECURITY",
    points: [
      "Security arrangements for marriage ceremonies and wedding receptions.",
      "Security for private celebrations, parties and social gatherings.",
      "Security for corporate events and official functions.",
      "Crowd management and access regulation.",
      "VIP and guest movement coordination.",
      "Entry and exit management for event venues.",
      "Temporary security deployment for special occasions.",
      "Event premises and infrastructure protection.",
    ],
  },
  {
    slug: "security-training-personnel-development",
    index: "09",
    title: "SECURITY TRAINING & PERSONNEL DEVELOPMENT",
    points: [
      "Military-guided discipline and professional conduct.",
      "Security awareness and operational preparedness.",
      "Emergency response and crisis management.",
      "Fire safety awareness and evacuation procedures.",
      "Patrolling, vigilance and surveillance techniques.",
      "Communication, teamwork and supervisory training.",
    ],
  },
  {
    slug: "housekeeping-services",
    index: "10",
    title: "HOUSEKEEPING SERVICES",
    /**
     * An additional service, separate from BSM's core security categories.
     * Its sub-services came from BSM's pamphlet and are reproduced as
     * supplied; nothing is added to them.
     */
    points: [
      "Industrial Cleaning.",
      "Office and Facility Cleaning.",
      "Hospital and Healthcare Cleaning.",
      "Warehouse and Plant Cleaning.",
      "Commercial and Institutional Spaces.",
      "Specialised Deep Cleaning.",
    ],
    highlight: true,
  },

  /*
   * The outsourcing categories, added with the expansion from a security
   * agency to BSM Security and Outsource Services. Marked as highlights, like
   * housekeeping: offered alongside the core security work rather than as
   * part of it. The sub-services are BSM's own wording from the pamphlet.
   */
  {
    slug: "office-staff-administration",
    index: "11",
    title: "OFFICE STAFF & ADMINISTRATION",
    points: [
      "Receptionists.",
      "Office assistants.",
      "Clerks.",
      "Data entry operators.",
      "Administrative staff.",
    ],
    highlight: true,
  },
  {
    slug: "driver-services",
    index: "12",
    title: "DRIVER SERVICES",
    points: [
      "Professional drivers.",
      "Drivers for corporate offices.",
      "Drivers for industries and other establishments.",
    ],
    highlight: true,
  },
  {
    slug: "manpower-outsourcing-facility-management",
    index: "13",
    title: "MANPOWER OUTSOURCING & FACILITY MANAGEMENT",
    points: [
      "Complete workforce solutions.",
      "Integrated facility management.",
      "Workforce deployment as per client requirements.",
    ],
    highlight: true,
  },
];


export const values = [
  {
    index: "01",
    title: "Integrity",
    body: "Security is a position of trust before it is a service. We say what we will deploy, and we deploy it.",
  },
  {
    index: "02",
    title: "Discipline",
    body: "Uniform, punctuality, handover, register. The unglamorous routines are exactly what make a site secure.",
  },
  {
    index: "03",
    title: "Vigilance",
    body: "Attention that does not decay across a twelve-hour shift, and supervision built to verify that it does not.",
  },
  {
    index: "04",
    title: "Accountability",
    body: "Documented rounds, written incident reports and a named point of contact who answers for the deployment.",
  },
  {
    index: "05",
    title: "Respect",
    body: "Guests, residents, staff and visitors are treated with courtesy. Firmness and politeness are not opposites.",
  },
  {
    index: "06",
    title: "Local Knowledge",
    body: "Goa is not one place. A beachfront resort, an industrial estate in the hinterland and a city office each need different judgement.",
  },
];

export const faqs = [
  {
    q: "Which areas of Goa does BSM cover?",
    a: "BSM operates across Goa. Specific taluka-level coverage and response times are confirmed at the time of enquiry. [COVERAGE DETAILS]",
  },
  {
    q: "How quickly can personnel be deployed?",
    a: "Deployment timelines depend on the scope, shift pattern and number of personnel required. [DEPLOYMENT TIMELINE]",
  },
  {
    q: "Is BSM licensed under PSARA?",
    a: "[PSARA LICENCE NUMBER AND ISSUING AUTHORITY — TO BE CONFIRMED BY BSM]",
  },
  {
    q: "How are personnel screened and trained?",
    a: "[VERIFICATION, BACKGROUND CHECK AND TRAINING PROCESS — TO BE CONFIRMED BY BSM]",
  },
  {
    q: "Can deployments be scaled up for a season or an event?",
    a: "Yes. Seasonal and event deployments are planned from a site survey and a written deployment plan. [SCALING TERMS]",
  },
];

/* --------------------------------------------------------------------------
   Clients
   Supplied by BSM and reproduced verbatim: organisation names, abbreviations,
   locations and operational details are not reworded, reordered or added to.
   Logos live in their own dictionary — clientLogos in lib/media.ts — keyed by
   the slugs below, so artwork can be added or removed there without touching
   this roster or the page itself.
   -------------------------------------------------------------------------- */

/**
 * One key per client. The logo dictionary in lib/media.ts is keyed by these
 * same slugs, so adding a client here and forgetting its logo line (or
 * mistyping one) is a type error rather than a silently missing image.
 */
export type ClientSlug =
  "hpcl" | "gsl" | "csir-nio" | "aai" | "iocl" | "bpcl" | "gia" | "ins-hansa" | "esic" | "concor";

export type ClientEntry = {
  /** Stable key; the logo for this client is clientLogos[slug]. */
  slug: ClientSlug;
  /** Organisation name, exactly as supplied. */
  name: string;
  /** Abbreviation, where BSM supplied one. */
  abbr?: string;
  /** Locations and operational details, one per line, exactly as supplied. */
  details: string[];
};

export const clients: ClientEntry[] = [
  {
    slug: "hpcl",
    name: "Hindustan Petroleum Corporation Limited",
    abbr: "HPCL",
    details: [
      "LPG Bottling Plant, Kundaim Industrial Estate, Goa",
      "Goa ASF, Chicalim",
      "Goa ASF, Aviation Service Facility, Vasco, Goa",
    ],
  },
  {
    slug: "gsl",
    name: "Goa Shipyard Limited",
    abbr: "GSL",
    details: [
      "Vasco-da-Gama, Goa — A Government of India undertaking under the Ministry of Defence.",
    ],
  },
  {
    slug: "csir-nio",
    name: "CSIR – National Institute of Oceanography",
    abbr: "CSIR-NIO",
    details: ["Dona Paula, Goa."],
  },
  {
    slug: "aai",
    name: "Airports Authority of India",
    abbr: "AAI",
    details: [
      "International Airport, Goa, Vasco",
      "AAI Cargo Logistics and Allied Services Company Limited, Goa International Airport, Goa",
    ],
  },
  {
    slug: "iocl",
    name: "Indian Oil Corporation Limited",
    abbr: "IOCL",
    details: ["Sada, Vasco, Goa."],
  },
  {
    slug: "bpcl",
    name: "Bharat Petroleum Corporation Limited",
    abbr: "BPCL",
    details: ["Aviation, Chicalim, Goa", "Mopa International Airport, Aviation"],
  },
  {
    slug: "gia",
    name: "Goa International Airport",
    abbr: "GIA",
    details: ["JCO for Airport Operational Control Centre."],
  },
  {
    slug: "ins-hansa",
    name: "INS Hansa – SBTF Naval Air Station",
    details: ["Dabolim, Goa."],
  },
  {
    slug: "esic",
    name: "Employees’ State Insurance Corporation",
    abbr: "ESIC",
    details: ["Regional Office, Patto, Panjim, Goa."],
  },
  {
    slug: "concor",
    name: "Container Corporation of India Limited",
    abbr: "CONCOR",
    details: ["A Government of India Enterprise."],
  },
];

export type Testimonial = {
  quote: string;
  attribution: string;
  role: string;
};

/** Figures BSM will confirm; shown as fields, never as claims. */
/* --------------------------------------------------------------------------
   Offices
   Supplied by BSM. Addresses, numbers, emails, names and designations are
   reproduced exactly as given — nothing here is inferred or invented.
   Exactly two locations are mapped: Head Office address A and the Goa branch.
   Head Office address B is shown as text and is deliberately NOT mapped.
   -------------------------------------------------------------------------- */

export type OfficePerson = {
  /** Set only where a portrait exists; the branch page keys the photograph off it. */
  id?: string;
  name: string;
  role: string;
  /** Marks the one non-partner advisory role at the Head Office. */
  advisory?: boolean;
  phone?: { display: string; href: string };
  email?: { display: string; href: string };
  responsibilities?: string;
};

export type Office = {
  id: string;
  index: string;
  kind: string;
  name: string;
  /** How the primary address is designated on the page. */
  addressLabel: string;
  /** The mapped address. */
  address: string;
  /** Shown as text only — never a second map pin for this office. */
  additionalAddress?: string;
  /** How that second address is designated. */
  additionalAddressLabel?: string;
  /** Google Maps embed for the mapped address. */
  mapEmbed: string;
  /** Opens the location in Google Maps. */
  mapLink: string;
  mapTitle: string;
  phones: { display: string; href: string }[];
  whatsapps: { display: string; href: string }[];
  email: { display: string; href: string };
  leadershipLabel: string;
  leadership: OfficePerson[];
};

export const offices: Office[] = [
  {
    id: "head-office",
    index: "01",
    kind: "Head Office",
    name: "Head Office — Margao",
    addressLabel: "Office address",
    address:
      "Kurtarkar Classic A2, Shop no. G-7, Opposite Lawande Hospital, Aquem, Margao, Goa – 403601.",
    additionalAddress:
      "42/D/7, God's Gift Residency, Plot no. 15, Dicarpale Davorlim, Navelim, Salcete, Goa.",
    additionalAddressLabel: "Registered address",
    /* Pinned to the coordinates behind BSM's own Head Office listing
       (maps.app.goo.gl/Qb579bF8vCCBCAAb6). A short link cannot drive an
       iframe, so the place it resolves to is embedded directly. */
    mapEmbed: "https://www.google.com/maps?q=15.2747065,73.9775982&z=16&output=embed",
    /* BSM's own Google Maps link for the Head Office. */
    mapLink: "https://maps.app.goo.gl/Qb579bF8vCCBCAAb6",
    mapTitle: "Map showing the BSM Head Office at Aquem, Margao, Goa",
    phones: [
      { display: "+91 94212 49677", href: "tel:+919421249677" },
      { display: "+91 87889 65649", href: "tel:+918788965649" },
      { display: "+91 79722 08392", href: "tel:+917972208392" },
    ],
    whatsapps: [
      { display: "+91 94212 49677", href: "https://wa.me/919421249677" },
      { display: "+91 87889 65649", href: "https://wa.me/918788965649" },
    ],
    email: {
      display: "headoffice@bsmsecurityagency.com",
      href: "mailto:headoffice@bsmsecurityagency.com",
    },
    leadershipLabel: "Leadership and management",
    leadership: [
      {
        id: "dattatray-b-naik",
        name: "Mr. Dattatray B Naik",
        role: "Principal Partner",
        responsibilities: "Security operations, organisational management and service delivery.",
        phone: { display: "+91 94212 49677", href: "tel:+919421249677" },
      },
      {
        id: "bhupinder-singh-malhi",
        name: "Lt. Col. Bhupinder S Malhi (retd.)",
        role: "Partner",
        responsibilities: "Military discipline, training standards and professional conduct.",
      },
      {
        id: "bhagyashree-dattatray-naik",
        name: "Mrs. Bhagyashree Dattatray Naik",
        role: "Partner",
        responsibilities: "Administration, accounts and organisational coordination.",
      },
      {
        id: "nihal-d-naik",
        name: "Adv Nihal D Naik",
        role: "Legal Advisor",
        advisory: true,
      },
    ],
  },
  {
    id: "branch-office-goa",
    index: "02",
    kind: "Branch Office",
    name: "Branch Office — Panjim, Old Goa",
    addressLabel: "Address",
    address:
      "House 3, Kadamba Govt Housing Society, National Hwy 4A Bypass Rd, Chimbel, Goa – 403006.",
    mapEmbed:
      "https://www.google.com/maps?q=House+3,+Kadamba+Govt+Housing+Society,+National+Hwy+4A+Bypass+Rd,+Chimbel,+Goa+403006&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=House+3,+Kadamba+Govt+Housing+Society,+National+Hwy+4A+Bypass+Rd,+Chimbel,+Goa+403006",
    mapTitle: "Map showing the BSM Branch Office at Kadamba Govt Housing Society, Chimbel, Goa",
    phones: [{ display: "+91 87623 26038", href: "tel:+918762326038" }],
    whatsapps: [{ display: "+91 87623 26038", href: "https://wa.me/918762326038" }],
    email: {
      display: "bsmgoa.dgr@gmail.com",
      href: "mailto:bsmgoa.dgr@gmail.com",
    },
    leadershipLabel: "Branch leadership",
    leadership: [
      {
        id: "vighnesh-shet",
        name: "Mr. Vighnesh Shet (M.D)",
        role: "Branch In-Charge – Panjim Operations",
        responsibilities:
          "Responsible for branch administration, security operations, manpower coordination, client relations and operational supervision.",
      },
      {
        id: "pranali-v-shet",
        name: "Mrs. Pranali V Shet",
        role: "She heads Administration & Billing department - Panjim",
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   Core strengths, vision and mission — supplied by BSM, reproduced verbatim.
   -------------------------------------------------------------------------- */

export const coreStrengths = [
  {
    index: "01",
    title: "Experienced Leadership",
    body: "Over three decades of security industry experience at the leadership level.",
  },
  {
    index: "02",
    title: "Established Agency",
    /* The one card that carries the agency's standing, so it states both
       halves of it: established in 2013 under DGR sponsorship, and
       independently managed since that tenure ended. lib/schema reads the
       founding year out of this line. */
    body: "Established in Goa in 2013 with DGR sponsorship, BSM now operates as an independently managed private security agency, serving clients across India.",
  },
  {
    index: "03",
    title: "PSU Operational Experience",
    body: "Operational experience in providing security services to major Public Sector Undertakings.",
  },
  {
    index: "04",
    title: "Professional Management",
    body: "Strong leadership, structured supervision and professional operational management.",
  },
  {
    index: "05",
    title: "Military-Guided Training",
    body: "Emphasis on military-guided training, discipline, alertness and professional conduct.",
  },
  {
    index: "06",
    title: "Trained Security Personnel",
    body: "Experienced security supervisors and trained personnel committed to maintaining high standards of security.",
  },
  {
    index: "07",
    title: "Compliance & Client Commitment",
    body: "Commitment to statutory compliance, service quality and client satisfaction.",
  },
];

export const vision =
  "To become a benchmark for excellence in the security industry, recognised for professional leadership, personnel integrity, operational discipline, and unwavering commitment to safety.";

export const mission =
  "To safeguard people, property, infrastructure and business operations by delivering dependable, professionally managed and well-supervised security services, driven by discipline, integrity and commitment.";
