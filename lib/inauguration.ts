/**
 * The website inauguration — the dictionary.
 *
 * The event, the people who attended and the words the home page feature
 * says about it. Every string the section renders is here, so the wording
 * and the guest list can be corrected without going near the component.
 *
 * The photographs are not here: they are media, and they live with the rest
 * of the media in lib/media/inauguration.ts, which the gallery's Website
 * Inauguration group is also built from. One set of photographs, two places
 * that show it.
 */

/** One guest, as the section names them. */
export type Dignitary = {
  /** Shown as the heading of the entry. */
  name: string;
  /**
   * Their office, exactly as BSM supplied it.
   *
   * Two lines for a guest who holds two posts — they are rendered as
   * separate lines rather than run together with a comma, which on a narrow
   * column wrapped into something that read as one long title.
   */
  roles: string[];
};

/**
 * The four guests, in the order BSM listed them.
 *
 * Wording is BSM's own and is deliberately not expanded: no portfolio is
 * added to a minister's title and no honorific is invented. Correct an
 * entry here and it is corrected in the section.
 */
export const dignitaries: Dignitary[] = [
  {
    name: "Shri Damu Naik",
    roles: ["President, Bharatiya Janata Party (BJP), Goa"],
  },
  {
    name: "Shri Mauvin H. Godinho",
    roles: ["Minister for Transport, Industries, Trade and Commerce, Government of Goa"],
  },
  {
    name: "Shri Digambar Kamat",
    roles: ["Minister for Public Works, Government of Goa"],
  },
  {
    name: "Shri Ulhas Y. Tuenkar",
    roles: [
      "Member of the Goa Legislative Assembly (MLA), Navelim Constituency",
      "Chairman, Kadamba Transport Corporation Limited (KTCL)",
    ],
  },
];

/**
 * The ceremony, and the copy that frames it.
 *
 * `dateISO` is what the <time> element carries for a machine; `date` is what
 * a reader sees. Both state the same day.
 */
export const inaugurationEvent = {
  dateISO: "2026-12-10",
  date: "10 December 2026",
  eyebrow: "A milestone in our journey",
  title: "The Official Website Inauguration",
  description:
    "The official website of BSM Security and Outsource Services was inaugurated on 10 December 2026 in the esteemed presence of distinguished dignitaries, marking an important milestone in the organisation's journey.",
  presenceLabel: "Inaugurated in the esteemed presence of",
  closing:
    "A moment that reflects our continued commitment to professional growth, organisational development and strengthening our presence.",
  /** The Website Inauguration group on the gallery page. */
  galleryHref: "/gallery#website-inauguration",
  galleryCta: "Explore Inauguration Gallery",
} as const;
