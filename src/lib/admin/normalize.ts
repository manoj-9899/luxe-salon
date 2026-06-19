import "server-only";

/** Normalize email for deduplication (primary key). */
export function normalizeEmail(email: string | null | undefined): string | null {
  if (!email?.trim()) return null;
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return null;
  return normalized;
}

/** Normalize Indian mobile to 10 digits (secondary key). */
export function normalizePhone(phone: string | null | undefined): string | null {
  if (!phone?.trim()) return null;
  let value = phone.trim().replace(/[\s\-()]/g, "");
  if (value.startsWith("+91")) value = value.slice(3);
  else if (value.startsWith("91") && value.length === 12) value = value.slice(2);
  if (!/^[6-9]\d{9}$/.test(value)) return null;
  return value;
}

/** Stable URL-safe customer identifier. */
export function encodeCustomerKey(opts: {
  email: string | null;
  phone: string | null;
}): string {
  if (opts.email) {
    const b64 = Buffer.from(opts.email, "utf8")
      .toString("base64url")
      .replace(/=+$/, "");
    return `e-${b64}`;
  }
  if (opts.phone) return `p-${opts.phone}`;
  throw new Error("Customer must have email or phone");
}

export function decodeCustomerKey(key: string): { type: "email" | "phone"; value: string } {
  if (key.startsWith("e-")) {
    const b64 = key.slice(2);
    const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    return { type: "email", value: Buffer.from(padded, "base64url").toString("utf8") };
  }
  if (key.startsWith("p-")) {
    return { type: "phone", value: key.slice(2) };
  }
  throw new Error("Invalid customer key");
}
