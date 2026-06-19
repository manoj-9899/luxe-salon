import { z } from "zod";
import {
  honeypotSchema,
  indianPhoneSchema,
  optionalEmailSchema,
  optionalNotesSchema,
  requiredNameSchema,
} from "@/lib/validations/shared";

export const contactServiceInterestSchema = z.enum([
  "hair",
  "skin",
  "makeup",
  "spa",
  "bridal",
  "other",
]);

export const contactSchema = z
  .object({
    name: requiredNameSchema,
    phone: indianPhoneSchema,
    email: optionalEmailSchema,
    serviceInterest: contactServiceInterestSchema,
    message: optionalNotesSchema,
    website: honeypotSchema,
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;
