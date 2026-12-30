/**
 * Short clips from a training session, for the About page.
 *
 * Hosted on the site rather than embedded from YouTube: these are under a
 * megabyte each, there is no advertising or "up next" panel to apologise
 * for, and nothing about the page then depends on a third party staying up.
 * They are loaded only when somebody presses play — the poster image is all
 * that is fetched otherwise.
 *
 * The titles below describe the slide on screen. Nobody has transcribed what
 * is being said, so if a clip is really about something else, change the
 * title here and it changes on the page.
 */
export type Highlight = {
  /** Under /public/videos. */
  src: string;
  poster: string;
  title: string;
  description: string;
  /** Whole seconds, shown on the card. */
  seconds: number;
};

export const trainingHighlights: Highlight[] = [
  {
    src: "/videos/thrive-360-2.mp4",
    poster: "/videos/posters/thrive-360-2.jpg",
    title: "The 360° connection",
    description:
      "Why wellbeing cannot be separated into compartments — what happens at home shows up in the classroom, and what happens at work follows people home.",
    seconds: 28,
  },
  {
    src: "/videos/thrive-360-3.mp4",
    poster: "/videos/posters/thrive-360-3.jpg",
    title: "The reality check",
    description:
      "Meeting deadlines, fulfilling responsibilities, managing expectations — and the question underneath all of it: are you living, managing, or thriving?",
    seconds: 25,
  },
  {
    src: "/videos/thrive-360-1.mp4",
    poster: "/videos/posters/thrive-360-1.jpg",
    title: "Opening the session",
    description:
      "Ms. Asma Ahmed introduces THRIVE 360 and the practical, people-centred approach the workshop takes to everyday wellbeing.",
    seconds: 23,
  },
  {
    src: "/videos/thrive-360-4.mp4",
    poster: "/videos/posters/thrive-360-4.jpg",
    title: "Who the workshop is for",
    description:
      "Parents, students and working professionals in the same room — and why the same ideas serve all three.",
    seconds: 20,
  },
];

/**
 * Stills from a workshop, for the gallery.
 *
 * The clips above are the same idea in video; a session nobody filmed still
 * deserves showing, and a card carries further on social media than a link
 * to a page does. Each card already has its title printed on it, so the
 * heading below the picture repeats it on purpose: somebody reading with a
 * screen reader, or on a connection where the pictures never arrive, gets
 * the same list of what was covered.
 *
 * 1080 × 1350 — the portrait shape Instagram and LinkedIn give the most room
 * to. Shown four-to-five here so the grid does not have to crop them.
 */
export type Glimpse = {
  /** Under /public/glimpses. */
  src: string;
  title: string;
  description: string;
};

export const bouncingBackGlimpses: Glimpse[] = [
  {
    src: "/glimpses/bouncing-back-1.jpg",
    title: "Opening reflection",
    description:
      "The session opens on a couplet of Ghalib's — when a person grows used to pain, the pain fades; so many hardships fell on me that they became easy.",
  },
  {
    src: "/glimpses/bouncing-back-2.jpg",
    title: "Setting the tone",
    description:
      "How the room will work: join in as much as you feel comfortable, what is shared here stays here, no right or wrong answers — and this is a workshop, not therapy.",
  },
  {
    src: "/glimpses/bouncing-back-3.jpg",
    title: "What resilience is",
    description:
      "The American Psychological Association's definition, and the everyday version of it: the ability to recover and move on when things get hard.",
  },
  {
    src: "/glimpses/bouncing-back-4.jpg",
    title: "Three common mistakes",
    description:
      "That resilient people are never bothered, that you are born with it or you are not, and that you have to cope alone — each set against what is closer to the truth.",
  },
  {
    src: "/glimpses/bouncing-back-5.jpg",
    title: "Putting on the brakes",
    description:
      "Skill 2 of 6, self-regulation. Strong feelings narrow our focus, so pause first and think second — practised together with 7/11 breathing.",
  },
  {
    src: "/glimpses/bouncing-back-6.jpg",
    title: "Mapping our support",
    description:
      "Participants fill in who is around them, and sort the help those people give: practical, emotional, financial, emergency, medical.",
  },
  {
    src: "/glimpses/bouncing-back-7.jpg",
    title: "Asking for help",
    description:
      "Skill 6 of 6, connection. A problem shared is a problem halved — and asking makes the other person feel valued too.",
  },
];

/**
 * The strip that runs across the home page.
 *
 * Both workshops in one row, alternating, so neither looks like the only
 * thing we have ever run. The two sets are different shapes — the THRIVE 360
 * stills are frames off a shared screen, the Bouncing Back ones are portrait
 * cards — and they are left that way on purpose: every tile is the same
 * HEIGHT and keeps its own width, which reads as a filmstrip. Forcing them
 * to a common shape would mean cropping the sides off a slide or putting
 * bars around a card, and both look like a mistake.
 *
 * Dimensions are written down rather than measured because the browser has
 * to reserve the right space before the picture arrives, or the page jumps
 * as the strip fills in.
 */
export type StripTile = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the tile goes when clicked. */
  href: string;
};

const THRIVE_POSTER = { width: 1024, height: 466, href: "/gallery#training-videos" };
const BOUNCING_CARD = { width: 1080, height: 1350, href: "/gallery#workshop-glimpses" };

export const glimpseStrip: StripTile[] = [
  { src: "/videos/posters/thrive-360-1.jpg", alt: "THRIVE 360: opening the session", ...THRIVE_POSTER },
  { src: "/glimpses/bouncing-back-1.jpg", alt: "Bouncing Back: the opening reflection", ...BOUNCING_CARD },
  { src: "/videos/posters/thrive-360-2.jpg", alt: "THRIVE 360: the 360° connection", ...THRIVE_POSTER },
  { src: "/glimpses/bouncing-back-3.jpg", alt: "Bouncing Back: what resilience is", ...BOUNCING_CARD },
  { src: "/videos/posters/thrive-360-3.jpg", alt: "THRIVE 360: the reality check", ...THRIVE_POSTER },
  { src: "/glimpses/bouncing-back-5.jpg", alt: "Bouncing Back: putting on the brakes", ...BOUNCING_CARD },
  { src: "/videos/posters/thrive-360-4.jpg", alt: "THRIVE 360: who the workshop is for", ...THRIVE_POSTER },
  { src: "/glimpses/bouncing-back-6.jpg", alt: "Bouncing Back: mapping our support", ...BOUNCING_CARD },
  { src: "/glimpses/bouncing-back-7.jpg", alt: "Bouncing Back: asking for help", ...BOUNCING_CARD },
];

/**
 * Registrations and accreditations, with the paperwork behind them.
 *
 * Only things we can show a document for. An organisation that lists an
 * accreditation it cannot evidence invites exactly the question it was
 * hoping to avoid.
 */
export type Credential = {
  title: string;
  issuer: string;
  reference: string;
  issued: string;
  summary: string;
  /** The document itself, under /public/documents. */
  document: string;
  /** A picture of its first page, for the card. */
  preview?: string;
  /** Said on the card when the published copy has been altered. */
  redacted?: string;
};

export const credentials: Credential[] = [
  {
    title: "NAVTTC Registered Institute",
    issuer:
      "National Vocational & Technical Training Commission (NAVTTC), Government of Pakistan",
    reference: "NAVTTC-3(4)-NIRC-24-2455",
    issued: "17 November 2026 — valid to 16 November 2029",
    summary:
      "Hunarsaaz is registered with NAVTTC as a Technical and Vocational Education and Training (TVET) institute, grade D, for three years. Registered trades: eCommerce, and Certificate in IT (Web Development). NAVTTC will confirm this certificate on request at attestation@navttc.gov.pk.",
    document: "/documents/hunarsaaz-navttc-registration.pdf",
    preview: "/documents/hunarsaaz-navttc-registration.jpg",
    /**
     * The certificate names the owner's CNIC. A national identity number has
     * no business on a public web page — it is blacked out on the copy
     * published here, and the certificate proves exactly as much without it.
     * Anyone needing to check it can, with NAVTTC, from the number above.
     */
    redacted: "The owner's CNIC has been blacked out on this copy.",
  },
  {
    title: "Certified for NPO Good Practice",
    issuer:
      "Pakistan Centre for Philanthropy (PCP) — the NPO certification agency authorised by the Government of Pakistan",
    reference: "PCP/2026/1951",
    issued: "Valid to 30 June 2028",
    summary:
      "Awarded the Seal of NPO Good Practice for demonstrating excellence and leadership against the NPO evaluation standards notified by the FBR. PCP assesses an organisation's governance, programmes and finances before certifying it, and will confirm the award at mail@pcp.org.pk.",
    document: "/documents/hunarsaaz-pcp-certification.pdf",
    preview: "/documents/hunarsaaz-pcp-certification.jpg",
  },
  {
    title: "Registered Society",
    issuer: "Registrar of Joint Stock Companies, Rawalpindi — Government of the Punjab",
    reference: "CSR-25/2025",
    issued: "18 November 2026",
    summary:
      "Registered under Section 4 of the Societies Registration Act 1860, with the list of office bearers filed for 2026. This is the legal basis on which the organisation operates, holds funds and issues receipts.",
    document: "/documents/hunarsaaz-society-registration.pdf",
    preview: "/documents/hunarsaaz-society-registration.jpg",
  },
];
