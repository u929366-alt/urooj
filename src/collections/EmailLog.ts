import type { CollectionConfig } from "payload";

/**
 * Every message the portal sends, kept.
 *
 * There was no record before. When somebody asked "did she ever get her
 * joining link?" the only answer available was "the code would have sent
 * one" — which is not an answer, because a mail server that is refusing
 * connections looks exactly the same from in here as one that is working.
 * Worse, the failures were the invisible ones: each send sits inside a
 * try/catch so a dead mail server cannot take a registration down with it,
 * and the catch wrote a line to a log file nobody on shared hosting can
 * read.
 *
 * So every send now writes a row here the moment it finishes — the real
 * recipients, the real subject, the body as it went out, and whether the
 * server took it. A row that says `failed` with the server's own complaint
 * in it is worth more than any amount of guessing, and a row that says
 * `sent` settles the question.
 *
 * Nobody can write to this through the API and nobody can edit it: a record
 * of what was sent is worth exactly as much as its trustworthiness. Only an
 * admin can delete, and only to prune.
 *
 * Attachments are recorded by name and size, not content. A certificate PDF
 * is about 600 KB and this database lives on shared hosting.
 */
export const EmailLog: CollectionConfig = {
  slug: "email-log",
  labels: { singular: "Sent email", plural: "Sent emails" },
  admin: {
    useAsTitle: "subject",
    defaultColumns: ["sentAt", "status", "to", "subject", "kind"],
    group: "Workshops",
    description:
      "Everything the portal has emailed out, newest first. Read-only — this is the record, not a draft folder.",
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: () => false,
    update: () => false,
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  defaultSort: "-sentAt",
  fields: [
    {
      name: "sentAt",
      type: "date",
      required: true,
      index: true,
      admin: { date: { pickerAppearance: "dayAndTime" }, readOnly: true },
    },
    {
      name: "status",
      type: "select",
      required: true,
      index: true,
      defaultValue: "sent",
      options: [
        { label: "Sent", value: "sent" },
        { label: "Failed", value: "failed" },
      ],
      admin: { readOnly: true },
    },
    {
      name: "kind",
      type: "select",
      index: true,
      options: [
        { label: "Registration acknowledgement", value: "confirmation" },
        { label: "Joining link", value: "joining" },
        { label: "Certificate", value: "certificate" },
        { label: "Follow-up", value: "follow-up" },
        { label: "Declined", value: "decline" },
        { label: "Staff alert", value: "staff-alert" },
        { label: "Payment", value: "payment" },
        { label: "Other", value: "other" },
      ],
      admin: { readOnly: true },
    },
    {
      name: "to",
      type: "text",
      required: true,
      index: true,
      admin: { readOnly: true, description: "Comma-separated if there was more than one." },
    },
    { name: "cc", type: "text", admin: { readOnly: true } },
    {
      name: "bcc",
      type: "text",
      admin: {
        readOnly: true,
        description: "Who was blind-copied. Not visible to the recipient, but recorded here.",
      },
    },
    { name: "replyTo", type: "text", admin: { readOnly: true } },
    { name: "subject", type: "text", required: true, admin: { readOnly: true } },
    {
      name: "attachments",
      type: "text",
      admin: { readOnly: true, description: "Filenames and sizes. The files themselves are not kept here." },
    },
    {
      name: "body",
      type: "textarea",
      admin: {
        readOnly: true,
        description: "The HTML exactly as it was sent.",
        rows: 12,
      },
    },
    {
      name: "error",
      type: "textarea",
      admin: {
        readOnly: true,
        description: "What the mail server said, when it refused.",
      },
    },
    {
      name: "workshop",
      type: "relationship",
      relationTo: "workshops",
      index: true,
      admin: { readOnly: true },
    },
    {
      name: "registration",
      type: "relationship",
      relationTo: "workshop-registrations",
      index: true,
      admin: { readOnly: true },
    },
  ],
};
