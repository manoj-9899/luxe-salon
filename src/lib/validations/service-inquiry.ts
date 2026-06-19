import { z } from "zod";
import {
  honeypotSchema,
  indianPhoneSchema,
  isoDateSchema,
  isDateTodayOrFuture,
  optionalEmailSchema,
  requiredNameSchema,
} from "@/lib/validations/shared";

export const serviceInquirySchema = z
  .object({
    serviceSlug: z.string().min(1, "Invalid service"),
    name: requiredNameSchema,
    phone: indianPhoneSchema,
    email: optionalEmailSchema,
    preferredDate: isoDateSchema
      .refine(isDateTodayOrFuture, {
        message: "Preferred date cannot be in the past",
      })
      .optional()
      .or(z.literal(""))
      .transform((value) => (value === "" ? undefined : value)),
    message: z
      .string()
      .trim()
      .min(10, "Please provide a few details about your inquiry")
      .max(2000, "Message is too long"),
    website: honeypotSchema,
  })
  .strict();

export type ServiceInquiryInput = z.infer<typeof serviceInquirySchema>;
