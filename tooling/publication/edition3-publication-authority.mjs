import { isDeepStrictEqual } from "node:util";

export function verifyPublicationAuthority(computed, tracked) {
  const fields = computed.publicationAuthority.authoritativeFields;
  if (!isDeepStrictEqual(fields, tracked.publicationAuthority?.authoritativeFields)) {
    throw new Error("Edition 3 book.json has a different publicationAuthority.authoritativeFields list.");
  }
  const mismatches = fields.filter(field =>
    !Object.hasOwn(tracked, field) || !isDeepStrictEqual(computed[field], tracked[field]));
  if (mismatches.length) {
    throw new Error(`Edition 3 book.json differs from the compiled publication: ${mismatches.join(", ")}. Review and sync the canonical metadata before publishing.`);
  }
}
