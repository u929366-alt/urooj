import type { CollectionConfig } from "payload";
import { slugField } from "./fields/slug.ts";

/**
 * A one-off paid workshop or seminar, the kind announced on a flyer.
 *
 * Separate from courses: a workshop happens once, at a fixed time, is open to
 * people who have no account on the portal, and is paid for on its own rather
 * than through enrolment. The registration page is public for that reason —
 * an attendee may be a working psychologist who has never heard of the LMS.
 *
 * Everything on the flyer lives here as a field so the next one can be set up
 * in the admin without anybody writing code.
 */
export const Workshops: CollectionConfig = {
  slug: "workshops",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "startsAt", "status", "registrationCount"],
    group: "Workshops",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.role === "admin" || user?.role === "instructor",
    update: ({ req: { user } }) => user?.role === "admin" || user?.role === "instructor",
    delete: ({ req: { user } }) => user?.role === "admin",
  },
  defaultSort: "-startsAt",
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    {
      name: "tagline",
      type: "text",
      admin: { description: "The line under the title on the flyer." },
    },
    {
      name: "summary",
      type: "textarea",
      admin: { description: "A paragraph for the top of the page and for search results." },
    },
    {
      type: "collapsible",
      label: "Who is presenting",
      fields: [
        { name: "presenterName", type: "text" },
        { name: "presenterTitle", type: "text", admin: { description: "e.g. Consultant Clinical Psychologist" } },
        { name: "presenterOrg", type: "text" },
        { name: "presenterPhoto", type: "upload", relationTo: "media" },
        {
          name: "presenterPhotoUrl",
          type: "text",
          admin: {
            description:
              "Used when no photo is uploaded above. A path to a picture already on the site, such as /team/asma-ahmed.jpg.",
          },
        },
        {
          /**
           * Whose hand signs the certificate.
           *
           * The certificate names the presenter from the record above, so a
           * second workshop with a different facilitator used to be signed in
           * the first facilitator's hand — her ink over his name. The file
           * lives in public/certificates with the rest of the artwork; this
           * only says which one.
           *
           * Left blank it falls back to signature-facilitator.png, which is
           * what every certificate issued so far has carried.
           */
          name: "presenterSignatureUrl",
          type: "text",
          admin: {
            description:
              "The facilitator's signature on the certificate, e.g. /certificates/signature-mehdi-naqvi.png. Leave blank for the default.",
          },
        },
      ],
    },
    {
      type: "collapsible",
      label: "When and where",
      fields: [
        {
          name: "startsAt",
          type: "date",
          required: true,
          index: true,
          admin: { date: { pickerAppearance: "dayAndTime" }, description: "Pakistan time." },
        },
        {
          name: "endsAt",
          type: "date",
          admin: { date: { pickerAppearance: "dayAndTime" } },
        },
        {
          name: "platform",
          type: "text",
          defaultValue: "Zoom",
          admin: { description: "Zoom, Google Meet, or the name of a venue." },
        },
        {
          name: "joinUrl",
          type: "text",
          admin: {
            description:
              "The meeting link. NEVER shown on the public page — it is emailed to people who have registered, so the session cannot be crashed by anyone who finds the flyer.",
          },
        },
        {
          name: "venueNote",
          type: "text",
          admin: {
            description:
              "What the confirmation email says under Venue/Platform while there is no joining link yet, e.g. \"Will be shared by email on 10 November 2026\". Once the joining link above is filled in, that is sent instead and this is ignored.",
          },
        },
      ],
    },
    {
      type: "collapsible",
      label: "Fees",
      fields: [
        {
          name: "priceProfessional",
          type: "number",
          defaultValue: 0,
          min: 0,
          admin: { description: "Rupees. 0 means free for professionals." },
        },
        {
          name: "priceStudent",
          type: "number",
          defaultValue: 0,
          min: 0,
          admin: { description: "Rupees. 0 means free for students." },
        },
        {
          name: "feeNote",
          type: "text",
          admin: { description: "e.g. Early bird discount available for groups of 5–6 participants." },
        },
      ],
    },
    {
      type: "collapsible",
      label: "Confirmation email",
      admin: {
        description:
          "The letter sent when a registration is approved on the Workshops page. Leave a blank line between paragraphs. The greeting, the line confirming the payment, and the Workshop Details table are added around this automatically.",
      },
      fields: [
        {
          name: "confirmationIntro",
          type: "textarea",
          admin: {
            rows: 10,
            description: "Goes above Workshop Details, after \"Dear <name>,\".",
          },
        },
        {
          name: "confirmationClosing",
          type: "textarea",
          admin: {
            rows: 10,
            description: "Goes below Workshop Details, ending with the sign-off.",
          },
        },
      ],
    },
    {
      name: "outcomes",
      type: "array",
      labels: { singular: "Outcome", plural: "Outcomes" },
      fields: [{ name: "text", type: "text", required: true }],
      admin: { description: "What attendees will gain." },
    },
    {
      name: "audience",
      type: "array",
      labels: { singular: "Audience", plural: "Who can attend" },
      fields: [{ name: "text", type: "text", required: true }],
      admin: { description: "Who the workshop is for." },
    },
    {
      name: "includes",
      type: "array",
      labels: { singular: "Item", plural: "Items" },
      fields: [{ name: "text", type: "text", required: true }],
      admin: { description: "What the session includes — handout, certificate, Q&A." },
    },
    { name: "contactName", type: "text" },
    { name: "contactEmail", type: "email" },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "open",
      options: [
        { label: "Draft — not visible", value: "draft" },
        { label: "Open for registration", value: "open" },
        { label: "Registration closed", value: "closed" },
        { label: "Finished", value: "finished" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "capacity",
      type: "number",
      min: 0,
      admin: {
        position: "sidebar",
        description: "Leave empty for no limit. Registration closes itself once this is reached.",
      },
    },
    {
      name: "registrationCount",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", readOnly: true },
    },
  ],
};
