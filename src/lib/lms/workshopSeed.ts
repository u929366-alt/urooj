import type { Payload } from "payload";

/**
 * The THRIVE 360 workshop, put into the database on first start.
 *
 * It is here rather than in a seed script because nobody can run a script on
 * the hosting the portal lives on — there is no terminal, only a file manager.
 * Typing twenty fields into the admin by hand from a flyer is how details get
 * transposed, so the flyer's own wording is set down here once, correctly.
 *
 * Only ever runs when there are no workshops at all, so it cannot overwrite
 * edits or resurrect a workshop that was deliberately removed. Once it exists
 * it is an ordinary record: change the price, the time, anything, in the admin
 * and nothing here will argue.
 *
 * Every word below is from the flyer. Nothing is invented.
 */
const THRIVE_360 = {
  title: "THRIVE 360",
  slug: "thrive-360",
  tagline: "Strengthening Mental Wellbeing Across Life, Education and Workplace",
  summary:
    "A two-hour live workshop on mental wellbeing — in everyday life, in education and at work. " +
    "Practical rather than theoretical: recognising stress, building emotional resilience, and " +
    "putting habits in place that hold up under pressure. Open to professionals and students, " +
    "with interactive activities, case examples and time for your own questions.",
  presenterName: "Ms. Asma Ahmed",
  presenterTitle: "Consultant Clinical Psychologist",
  presenterOrg: "Founder, Umar Psychological Consultancy (UPC)",
  // Already on the site, shipped in public/team with the rest of the portal.
  presenterPhotoUrl: "/team/asma-ahmed.jpg",
  // 3:00pm – 5:00pm Pakistan time on Saturday 14 November 2026.
  startsAt: "2026-11-14T10:00:00.000Z",
  endsAt: "2026-11-14T12:00:00.000Z",
  platform: "Zoom",
  venueNote: "Will be shared by email on 10 November 2026",
  priceProfessional: 2000,
  priceStudent: 1000,
  feeNote: "Early bird discount available for groups of 5–6 participants.",
  contactName: "Urooj Shafi (Associate–Hunarsaaz)",
  contactEmail: "urooj@hunarsaaz.pk",
  // The letter the presenter wants sent once a registration is approved.
  // Her words, kept as written; editable afterwards in the admin.
  confirmationIntro: [
    "Greetings from HunarSaaz!",
    "Thank you for registering for our upcoming workshop, “Thrive 360: Strengthening Mental Wellbeing across Life, Education & Workplace.”",
    "I am delighted to welcome you to this learning experience, designed to highlight the importance of mental wellbeing in our personal lives, educational environments, and professional workplaces.",
    "Through this interactive session, we will explore practical strategies to strengthen emotional resilience, manage stress, promote healthier relationships, prevent burnout, and foster a culture of mental wellbeing in everyday life.",
    "I look forward to engaging with you in meaningful discussions, sharing valuable insights, and exploring practical approaches that can help us move beyond simply coping with challenges towards truly thriving in life, learning, and work.",
  ].join("\n\n"),
  confirmationClosing: [
    "Further details and joining instructions will be shared with you before the session.",
    "Thank you once again for taking this positive step towards prioritising mental wellbeing. Your participation reflects a valuable commitment to personal growth, lifelong learning, and building healthier, more resilient communities.",
    "Looking forward to welcoming you to Thrive 360 — because wellbeing is not just about surviving; it is about thriving!",
    "Asma Ahmed\nConsultant Clinical Psychologist\nSpeaker – Thrive 360\nHunarSaaz",
  ].join("\n\n"),
  status: "open" as const,
  outcomes: [
    { text: "Understand the importance of mental wellbeing in everyday life and work." },
    { text: "Recognize and manage stress effectively." },
    { text: "Develop emotional resilience and healthy coping strategies." },
    { text: "Strengthen self-awareness, confidence, and positive thinking." },
    { text: "Build practical habits for a healthier, balanced, and productive life." },
  ],
  audience: [
    { text: "Teachers and educators" },
    { text: "Students" },
    { text: "Professionals" },
    { text: "Mental health practitioners" },
    { text: "Anyone interested in wellbeing" },
  ],
  includes: [
    { text: "Interactive activities" },
    { text: "Q&A during the session" },
    { text: "Case examples and practical learning" },
    { text: "Workshop handout" },
    { text: "E-certificate" },
    { text: "Feedback form" },
    { text: "Pre and post quiz" },
  ],
};

/**
 * "Mastering the Art of Bouncing Back in Life", December 2026.
 *
 * Added the same way and for the same reason as the one above: nobody can
 * run a script on this hosting, and twenty fields typed into the admin from
 * a flyer is how a date ends up a day out. Every word is from the flyer.
 *
 * The one thing not from the flyer is the confirmation letter. THRIVE 360's
 * is its presenter's own writing, supplied by her. Nobody has written one
 * for this workshop, so what is below is Hunarsaaz speaking as Hunarsaaz,
 * signed by the office and not by the presenter — it would be a poor turn to
 * put words in a psychologist's mouth and send them to a hundred people over
 * his name. Paste his own letter over it in the admin when he sends one.
 */
const BOUNCING_BACK = {
  title: "Mastering the Art of Bouncing Back in Life",
  slug: "bouncing-back",
  tagline: "6 Core Skills — Building Personal Resilience",
  summary:
    "A three-hour online workshop on personal resilience: what it actually is, the six skills " +
    "it rests on, and how to build them. Practical rather than theoretical — you will measure " +
    "your own resilience at the start and again at the end, and leave with tools you can keep " +
    "using. Open to all.",
  presenterName: "Mehdi Naqvi",
  presenterTitle: "Clinical Psychologist & Lecturer",
  presenterOrg: "Lecturer in Psychology (BPS-17)",
  // Taken from the flyer and shipped in public/team with the rest of the site.
  presenterPhotoUrl: "/team/mehdi-naqvi.jpg",
  // His own signature, as supplied, shipped in public/certificates. Without
  // this the certificate would be signed in Asma Ahmed's hand over his name.
  presenterSignatureUrl: "/certificates/signature-mehdi-naqvi.png",
  // 2:00pm – 5:00pm Pakistan time on Saturday 19 December 2026.
  startsAt: "2026-12-19T09:00:00.000Z",
  endsAt: "2026-12-19T12:00:00.000Z",
  platform: "Zoom",
  venueNote: "The joining link will be emailed to you before the session",
  /**
   * One fee, because the flyer says "Open for All" and prints one price.
   * Both fields carry it so that whichever box somebody ticks on the form,
   * they are asked for Rs 1,000 and nobody is overcharged by a dropdown.
   */
  priceProfessional: 1000,
  priceStudent: 1000,
  feeNote: "One fee for everybody — Rs 1,000.",
  contactName: "Urooj Shafi (Associate–Hunarsaaz)",
  contactEmail: "urooj@hunarsaaz.pk",
  confirmationIntro: [
    "Greetings from HunarSaaz!",
    "Thank you for registering for our upcoming workshop, “Mastering the Art of Bouncing Back in Life: 6 Core Skills for a Stronger You.”",
    "Resilience is not something people are simply born with. It is built, and it is built out of skills that can be named, practised and strengthened — self-awareness, self-regulation, optimism, mental fitness, strengths of character, and connection to others.",
    "Over three hours we will work through all six, with tools and resources you can take away, and you will assess your own resilience at the beginning of the session and again at the end so you can see what has shifted.",
  ].join("\n\n"),
  confirmationClosing: [
    "Joining instructions will be emailed to you before the session.",
    "Thank you for taking this step. We look forward to seeing you there.",
    "Team HunarSaaz",
  ].join("\n\n"),
  status: "open" as const,
  outcomes: [
    { text: "Identify the concept of resilience." },
    { text: "Learn core skills associated with psychological resilience." },
    { text: "Get access to tools and resources related to resilience." },
    { text: "Evaluate their own resilience pre- and post-workshop." },
  ],
  audience: [{ text: "Open for all" }],
  includes: [
    { text: "Self-Awareness" },
    { text: "Self-Regulation" },
    { text: "Optimism" },
    { text: "Mental Fitness" },
    { text: "Strengths of Character" },
    { text: "Connection" },
    { text: "Handouts" },
    { text: "E-Certificate" },
  ],
};

/**
 * "Beyond ChatGPT: The Rise of Agentic AI", January 2027.
 *
 * Added the same way as the two above, and for the same reason.
 *
 * Three things on this one are NOT from the flyer, because the flyer does
 * not say them, and each is written here so nobody has to guess later:
 *
 *   - The start time. The flyer prints a date and a duration but no clock
 *     time; 2–4pm Pakistan time was confirmed separately.
 *   - The audience. Bouncing Back's flyer said "Open for All" in so many
 *     words and this one says nothing, so "Open to all" is the house
 *     default rather than anything the artwork claims. Narrow it in the
 *     admin if this one is meant for students only.
 *   - The confirmation letter, which is Hunarsaaz speaking as Hunarsaaz.
 *
 * What is deliberately absent is as important. The flyer promises three
 * tools built live and a go at building your own. It does NOT promise
 * handouts or a certificate, so neither is listed: a registration page may
 * restate what the flyer offered and must not quietly offer more.
 *
 * There is no presenterSignatureUrl either, because nobody has sent his
 * signature. If certificates are issued for this workshop before one
 * arrives, every one of them goes out signed in the default hand over his
 * name — see certificateSignature.ts. Get the signature first.
 */
const AGENTIC_AI = {
  title: "Beyond ChatGPT: The Rise of Agentic AI",
  slug: "agentic-ai",
  tagline: "Discover AI that does not just answer questions, but gets work done",
  summary:
    "A hands-on two-hour workshop on agentic AI — the difference between chatting with AI and " +
    "handing it a job to do. Three working tools are built live in front of you: a job " +
    "application tracker, a notes-to-quiz maker and a hackathon finder. Then it is your turn, " +
    "with the trainer on hand while you build your own.",
  presenterName: "Syed Sana ul Haq Fazli",
  presenterTitle: "Full Stack Developer & AI Specialist",
  presenterOrg: "20+ years building digital systems for ECP, WFP, IFES & GIZ",
  // Cropped from the flyer and shipped in public/team with the rest.
  presenterPhotoUrl: "/team/sana-ul-haq-fazli.jpg",
  // 2:00pm – 4:00pm Pakistan time on Saturday 23 January 2027.
  startsAt: "2027-01-23T09:00:00.000Z",
  endsAt: "2027-01-23T11:00:00.000Z",
  platform: "Zoom",
  venueNote: "The joining link will be emailed to you before the session",
  // One fee, as on the flyer: both fields carry it so that whichever box
  // somebody ticks on the form, nobody is overcharged by a dropdown.
  priceProfessional: 5000,
  priceStudent: 5000,
  feeNote: "One fee for everybody — Rs 5,000.",
  contactName: "Urooj Shafi (Associate–Hunarsaaz)",
  contactEmail: "urooj@hunarsaaz.pk",
  confirmationIntro: [
    "Greetings from HunarSaaz!",
    "Thank you for registering for our upcoming workshop, “Beyond ChatGPT: The Rise of Agentic AI.”",
    "Most people have used AI to answer a question. Far fewer have handed it a job and had it come back done. That is the difference this session is about.",
    "Over two hours we will build three working tools in front of you — a job application tracker, a notes-to-quiz maker and a hackathon finder — and then you will build your own, with the trainer on hand while you do it.",
  ].join("\n\n"),
  confirmationClosing: [
    "Joining instructions will be emailed to you before the session.",
    "Come with a laptop if you can: the last part of the session is yours to build in.",
    "We look forward to seeing you there.",
    "Team HunarSaaz",
  ].join("\n\n"),
  status: "open" as const,
  outcomes: [
    { text: "What agentic AI is and how it differs from ChatGPT." },
    { text: "How to hand a task to AI and check the results." },
    { text: "How to write instructions that get the job done." },
    { text: "Simple rules to use AI safely and responsibly." },
  ],
  audience: [{ text: "Open to all" }],
  includes: [
    { text: "Job Application Tracker — built live" },
    { text: "Notes-to-Quiz Maker — built live" },
    { text: "Hackathon Finder — built live" },
    { text: "Build your own, with expert guidance" },
  ],
};

/**
 * Fields added to the workshop after it was first created.
 *
 * A server that installed an earlier release already has the THRIVE 360
 * record, so the create above never runs there and anything added to
 * THRIVE_360 afterwards would never reach it. These are therefore filled in
 * on startup — but only where the field is still empty, so nothing anyone
 * has written in the admin is ever overwritten.
 */
const BACKFILLED = ["venueNote", "confirmationIntro", "confirmationClosing"] as const;

async function backfill(payload: Payload, id: number | string, doc: Record<string, unknown>) {
  const missing: Record<string, string> = {};
  for (const field of BACKFILLED) {
    const current = doc[field];
    if (typeof current === "string" && current.trim()) continue;
    missing[field] = THRIVE_360[field];
  }
  if (Object.keys(missing).length === 0) return;

  await payload.update({
    collection: "workshops",
    id,
    data: missing,
    overrideAccess: true,
  });
  payload.logger.info(
    `[workshops] filled in ${Object.keys(missing).join(", ")} on the THRIVE 360 record`,
  );
}

/**
 * One line of the audience list was reworded after the record was created, so
 * a server running an earlier release still carries the old text. Matched
 * exactly and only replaced where it is still the old wording, so an audience
 * list anyone has since edited is left alone.
 */
const REWORDED: Array<{ from: string; to: string }> = [
  { from: "HR professionals and managers", to: "Professionals" },
];

async function reword(payload: Payload, id: number | string, doc: Record<string, unknown>) {
  const audience = doc.audience;
  if (!Array.isArray(audience)) return;

  let changed = false;
  const updated = audience.map((item) => {
    const row = item as { text?: string };
    const match = REWORDED.find((entry) => row.text === entry.from);
    if (!match) return item;
    changed = true;
    return { ...row, text: match.to };
  });
  if (!changed) return;

  await payload.update({
    collection: "workshops",
    id,
    data: { audience: updated as { text: string }[] },
    overrideAccess: true,
  });
  payload.logger.info("[workshops] reworded the audience list on the THRIVE 360 record");
}

/**
 * Create a workshop if its slug is not already taken.
 *
 * Idempotent and conservative: it looks for the slug, and if anything at all
 * comes back it leaves well alone. It never updates, so a date corrected in
 * the admin stays corrected and a workshop somebody deliberately closed is
 * not reopened on the next restart.
 *
 * Unlike the THRIVE 360 path below it does NOT require the collection to be
 * empty. It cannot: on the live server the collection already holds THRIVE
 * 360, so an "only if there are no workshops" guard would mean no workshop
 * ever reaches production again without being typed in by hand.
 */
async function ensureWorkshop(
  payload: Payload,
  record: { slug: string; title: string } & Record<string, unknown>,
): Promise<void> {
  try {
    const existing = await payload.find({
      collection: "workshops",
      where: { slug: { equals: record.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    if (existing.docs[0]) return;

    await payload.create({
      collection: "workshops",
      // The record is a literal, checked against the collection at the call site.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: record as any,
      overrideAccess: true,
    });
    payload.logger.info(`[workshops] created the ${record.title} workshop record`);
  } catch (error) {
    // One workshop failing to appear must not stop the portal booting.
    console.error(`[workshops] could not create ${record.slug}:`, error);
  }
}

/**
 * Fill a field in on a workshop that already exists.
 *
 * `ensureWorkshop` deliberately never updates, which is right — but it means
 * a field added to a record after that record has shipped never reaches the
 * live server. This fills one in, and only where it is still empty, so
 * anything typed into the admin is left exactly as typed.
 */
async function fillIfEmpty(
  payload: Payload,
  slug: string,
  field: string,
  value: string,
): Promise<void> {
  try {
    const found = await payload.find({
      collection: "workshops",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    const doc = found.docs[0] as unknown as Record<string, unknown> | undefined;
    if (!doc) return;
    const current = doc[field];
    if (typeof current === "string" && current.trim()) return;

    await payload.update({
      collection: "workshops",
      id: found.docs[0].id,
      data: { [field]: value },
      overrideAccess: true,
    });
    payload.logger.info(`[workshops] filled in ${field} on the ${slug} record`);
  } catch (error) {
    console.error(`[workshops] could not fill in ${field} on ${slug}:`, error);
  }
}

/**
 * Change a field on a workshop that already exists, but only where it still
 * holds the exact text it was created with.
 *
 * Same reasoning as the audience rewording above: the record on the live
 * server was created from an earlier release and will not be recreated, so
 * a correction has to reach it somehow. Matching the old text exactly means
 * a tagline anybody has since edited in the admin is left alone.
 */
async function replaceIfUnchanged(
  payload: Payload,
  slug: string,
  field: string,
  from: string,
  to: string,
): Promise<void> {
  try {
    const found = await payload.find({
      collection: "workshops",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    const doc = found.docs[0] as unknown as Record<string, unknown> | undefined;
    if (!doc || doc[field] !== from) return;

    await payload.update({
      collection: "workshops",
      id: found.docs[0].id,
      data: { [field]: to },
      overrideAccess: true,
    });
    payload.logger.info(`[workshops] updated ${field} on the ${slug} record`);
  } catch (error) {
    console.error(`[workshops] could not update ${field} on ${slug}:`, error);
  }
}

export async function seedFirstWorkshop(payload: Payload): Promise<void> {
  await ensureWorkshop(payload, BOUNCING_BACK);
  await ensureWorkshop(payload, AGENTIC_AI);
  // Both reworded after the record shipped. The presenter's title is the one
  // printed under his signature on every certificate issued for this
  // workshop, so it had to be right before any of them went out.
  await replaceIfUnchanged(
    payload,
    BOUNCING_BACK.slug,
    "tagline",
    "6 Core Skills for a Stronger You — Building Personal Resilience",
    BOUNCING_BACK.tagline,
  );
  await replaceIfUnchanged(
    payload,
    BOUNCING_BACK.slug,
    "presenterTitle",
    "Clinical Psychologist & Trainer",
    BOUNCING_BACK.presenterTitle,
  );
  // Added after the record first shipped, so a server that already created
  // it needs this or its certificates come out in the wrong hand.
  await fillIfEmpty(
    payload,
    BOUNCING_BACK.slug,
    "presenterSignatureUrl",
    BOUNCING_BACK.presenterSignatureUrl,
  );

  try {
    const existing = await payload.find({
      collection: "workshops",
      where: { slug: { equals: THRIVE_360.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });

    const found = existing.docs[0];
    if (found) {
      const doc = found as unknown as Record<string, unknown>;
      await backfill(payload, found.id, doc);
      await reword(payload, found.id, doc);
      return;
    }

    // Somebody else's workshop is in here — leave the collection alone.
    const any = await payload.find({ collection: "workshops", limit: 1, depth: 0, overrideAccess: true });
    if (any.totalDocs > 0) return;

    await payload.create({
      collection: "workshops",
      data: THRIVE_360,
      overrideAccess: true,
    });
    payload.logger.info("[workshops] created the THRIVE 360 workshop record");
  } catch (error) {
    // Not fatal: without it the workshop page 404s, which is a great deal
    // better than the portal refusing to start.
    console.error("[workshops] could not create the first workshop:", error);
  }
}
