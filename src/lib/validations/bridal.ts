import { z } from "zod";
import { bridalPackages } from "@/data/bridal";
import {
  honeypotSchema,
  indianPhoneSchema,
  isoDateSchema,
  isDateInFuture,
  optionalEmailSchema,
  optionalNotesSchema,
  requiredNameSchema,
} from "@/lib/validations/shared";

const packageIds = [
  ...bridalPackages.map((p) => p.id),
  "not-sure",
] as const;

export const bridalPackageInterestSchema = z
  .enum(packageIds)
  .transform(
    (value) =>
      (value === "not-sure" ? "not_sure" : value) as
        | "essential"
        | "signature"
        | "luxe"
        | "not_sure"
  );

export const bridalEventTypeSchema = z.enum([
  "wedding",
  "engagement",
  "reception",
  "other",
]);

export const bridalInquirySchema = z
  .object({
    name: requiredNameSchema,
    phone: indianPhoneSchema,
    email: optionalEmailSchema,
    weddingDate: isoDateSchema.refine(isDateInFuture, {
      message: "Wedding date must be in the future",
    }),
    packageInterest: bridalPackageInterestSchema,
    eventType: bridalEventTypeSchema.default("wedding"),
    message: optionalNotesSchema,
    website: honeypotSchema,
  })
  .strict();

export type BridalInquiryInput = z.infer<typeof bridalInquirySchema>;
