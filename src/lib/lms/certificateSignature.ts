import type { Workshop } from "@/payload-types";

/**
 * Which hand signs a workshop's certificate.
 *
 * The certificate prints the facilitator's name from the workshop record, so
 * once there was a second workshop with a second facilitator the signature
 * had to follow: one person's ink over another person's name is not a
 * signature, it is a forgery with good intentions.
 *
 * Shared by the HTML certificate and the PDF one so the emailed copy and the
 * printed copy are signed by the same person. Left blank on the record it
 * falls back to the original facilitator's signature, which is what every
 * certificate issued before this carried.
 */
export const DEFAULT_SIGNATURE = "/certificates/signature-facilitator.png";

/**
 * The value is typed into a text box in the admin and the PDF side turns it
 * into a path on disk, so only a plain filename is allowed through: no
 * slashes, no `..`, nothing but artwork living beside the rest of it in
 * public/certificates. Anything else is treated as not set.
 */
export function signatureSrc(workshop: Workshop | null): string {
  const configured = workshop?.presenterSignatureUrl?.trim();
  if (!configured) return DEFAULT_SIGNATURE;
  const file = configured.replace(/^\/?(?:certificates\/)?/, "");
  if (!/^[\w-]+\.(?:png|jpe?g)$/i.test(file)) return DEFAULT_SIGNATURE;
  return `/certificates/${file}`;
}

/** The same thing as a bare filename, for reading off disk. */
export function signatureFilename(workshop: Workshop | null): string {
  return signatureSrc(workshop).replace("/certificates/", "");
}
