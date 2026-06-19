import { z } from "zod";

/** Honeypot — must be empty; bots often fill hidden fields */
export const honeypotSchema = z
  .string()
  .max(0, "Invalid submission")
  .optional()
  .or(z.literal(""));

export const indianPhoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s\-()]/g, ""))
  .transform((value) => (value.startsWith("+91") ? value.slice(3) : value))
  .transform((value) => (value.startsWith("91") && value.length === 12 ? value.slice(2) : value))
  .refine((value) => /^[6-9]\d{9}$/.test(value), {
    message: "Enter a valid 10-digit Indian mobile number",
  });

export const optionalEmailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address")
  .max(254)
  .optional()
  .or(z.literal(""))
  .transform((value) => (value === "" ? undefined : value));

export const requiredNameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name is too long");

export const optionalNotesSchema = z
  .string()
  .trim()
  .max(2000, "Message is too long")
  .optional()
  .or(z.literal(""))
  .transform((value) => (value === "" ? undefined : value));

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format")
  .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid date");

export function isDateTodayOrFuture(dateStr: string): boolean {
  const date = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
}

export function isDateInFuture(dateStr: string): boolean {
  const date = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today;
}
