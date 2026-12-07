import type { Payload } from "payload";
// Relative, with the extension, because this file is reached from a
// collection and the Payload CLI loads those outside the bundler, where the
// "@/" alias does not exist. Same reason as workshopEmails.ts next door.
import { siteConfig } from "../site.ts";

/**
 * One way out for every email the portal sends.
 *
 * Two things were being done call site by call site, which is to say they
 * were being forgotten call site by call site:
 *
 *   1. Blind-copying the office. The certificate mailer did it. Nothing else
 *      did, so a joining link or a confirmation letter left no trace anybody
 *      could look at.
 *   2. Keeping a copy. Nothing did this at all. Every send sits inside a
 *      try/catch — deliberately, because a mail server that is down must not
 *      take a registration down with it — and the catch wrote to a log file
 *      that nobody on cPanel can read. So a message that never arrived and a
 *      message that was never attempted looked identical from the admin.
 *
 * Both now happen here, once, for everyone. Call sites say who and what;
 * the standing BCC and the record are not theirs to remember.
 *
 * Deliberately NOT used for password resets. Those go out through Payload's
 * own auth code and carry a token that lets whoever holds it take over the
 * account — blind-copying two colleagues on one, or writing it into a table,
 * would be handing out the keys. Payload calls its email adapter directly
 * and never comes through here, which is the behaviour we want; if a reset
 * mailer is ever written by hand, it must not use this function.
 */

export type MailKind =
  | "confirmation"
  | "joining"
  | "certificate"
  | "follow-up"
  | "decline"
  | "staff-alert"
  | "payment"
  | "other";

type Attachment = { filename?: string; content?: Buffer | string; [key: string]: unknown };

export type SendMailArgs = {
  to: string | string[];
  subject: string;
  html: string;
  cc?: string | string[];
  /** Added to the standing BCC, not instead of it. */
  bcc?: string | string[];
  replyTo?: string;
  attachments?: Attachment[];
  /** What this message is, so the log can be read at a glance. */
  kind: MailKind;
  /** Filed against these in the log, when the message is about one. */
  workshop?: number | string | null;
  registration?: number | string | null;
  /**
   * Leave the office off this one. For mail that is already addressed to
   * them, or that carries something private. Nothing uses it yet; it exists
   * so that the next person with a good reason does not have to go around
   * the wrapper to get one.
   */
  noStandingBcc?: boolean;
};

export type SendMailResult = { ok: boolean; error?: string };

/** Flatten, trim, lowercase, drop blanks and repeats. */
function addresses(value: string | string[] | undefined): string[] {
  const list = Array.isArray(value) ? value : value ? [value] : [];
  const seen = new Set<string>();
  for (const entry of list) {
    for (const one of String(entry).split(",")) {
      const trimmed = one.trim();
      if (trimmed) seen.add(trimmed.toLowerCase());
    }
  }
  return [...seen];
}

/**
 * Who is blind-copied on everything, from CERTIFICATE_BCC if it is set so
 * the list can be changed without a deployment, otherwise from site config.
 */
export function standingBcc(): string[] {
  const configured = process.env.CERTIFICATE_BCC?.trim();
  return addresses(configured ? configured.split(",") : siteConfig.certificateBcc);
}

function describeAttachments(attachments: Attachment[] | undefined): string | undefined {
  if (!attachments?.length) return undefined;
  return attachments
    .map((attachment) => {
      const name = attachment.filename ?? "attachment";
      const size =
        attachment.content instanceof Buffer
          ? ` (${Math.round(attachment.content.length / 1024)} KB)`
          : "";
      return `${name}${size}`;
    })
    .join(", ");
}

export async function sendMail(payload: Payload, args: SendMailArgs): Promise<SendMailResult> {
  const to = addresses(args.to);
  const cc = addresses(args.cc);

  // The office goes on everything. Anyone already in To or Cc is dropped
  // from it rather than copied twice — a second copy of the same message is
  // how a mailbox gets ignored.
  const visible = new Set([...to, ...cc]);
  const bcc = [...addresses(args.bcc), ...(args.noStandingBcc ? [] : standingBcc())].filter(
    (address) => !visible.has(address),
  );

  if (to.length === 0) {
    const error = "no recipient";
    await record(payload, args, { to, cc, bcc }, "failed", error);
    return { ok: false, error };
  }

  let failure: string | undefined;
  try {
    await payload.sendEmail({
      to: to.join(", "),
      ...(cc.length > 0 ? { cc: cc.join(", ") } : {}),
      ...(bcc.length > 0 ? { bcc: bcc.join(", ") } : {}),
      ...(args.replyTo ? { replyTo: args.replyTo } : {}),
      subject: args.subject,
      html: args.html,
      ...(args.attachments?.length ? { attachments: args.attachments } : {}),
    });
  } catch (error) {
    failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
  }

  await record(payload, args, { to, cc, bcc }, failure ? "failed" : "sent", failure);

  if (failure) {
    // Still logged to the console as well, so it shows up in a tail of the
    // server log during a deploy without anybody opening the admin.
    console.error(`[mail] ${args.kind} to ${to.join(", ")} failed:`, failure);
    return { ok: false, error: failure };
  }
  return { ok: true };
}

/**
 * Write the row. Never throws: a message that was delivered but could not be
 * written down is a worse thing to turn into an error than it is to swallow,
 * because the caller would report a failed send for an email the recipient
 * is already reading.
 */
async function record(
  payload: Payload,
  args: SendMailArgs,
  envelope: { to: string[]; cc: string[]; bcc: string[] },
  status: "sent" | "failed",
  error?: string,
): Promise<void> {
  try {
    await payload.create({
      collection: "email-log",
      data: {
        sentAt: new Date().toISOString(),
        status,
        kind: args.kind,
        to: envelope.to.join(", "),
        cc: envelope.cc.length > 0 ? envelope.cc.join(", ") : undefined,
        bcc: envelope.bcc.length > 0 ? envelope.bcc.join(", ") : undefined,
        replyTo: args.replyTo,
        subject: args.subject,
        attachments: describeAttachments(args.attachments),
        body: args.html,
        error,
        workshop: args.workshop ? Number(args.workshop) : undefined,
        registration: args.registration ? Number(args.registration) : undefined,
      },
      overrideAccess: true,
    });
  } catch (loggingError) {
    console.error("[mail] could not write the email log row:", loggingError);
  }
}
