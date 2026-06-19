import { z } from "zod";
import {
  honeypotSchema,
  indianPhoneSchema,
  isoDateSchema,
  isDateTodayOrFuture,
  optionalEmailSchema,
  optionalNotesSchema,
  requiredNameSchema,
} from "@/lib/validations/shared";

const TIME_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "2:00 PM", "2:30 PM", "3:00 PM",
  "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM",
  "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
] as const;

export { TIME_SLOTS };

const imageUrlSchema = z
  .string()
  .min(1)
  .refine((v) => v.startsWith("/") || /^https?:\/\//.test(v), "Invalid image URL");

export const appointmentSchema = z
  .object({
    serviceSlug: z.string().min(1, "Invalid service selected"),
    preferredDate: isoDateSchema.refine(isDateTodayOrFuture, {
      message: "Preferred date cannot be in the past",
    }),
    preferredTime: z.enum(TIME_SLOTS, { message: "Invalid time slot" }),
    customerName: requiredNameSchema,
    customerPhone: indianPhoneSchema,
    customerEmail: optionalEmailSchema,
    notes: optionalNotesSchema,
    website: honeypotSchema,
  })
  .strict();

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export { imageUrlSchema };
