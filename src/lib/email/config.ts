import "server-only";

export interface EmailConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  ownerNotificationEmail: string;
}

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SMTP_FROM &&
      process.env.OWNER_NOTIFICATION_EMAIL
  );
}

export function getEmailConfig(): EmailConfig | null {
  if (!isEmailConfigured()) return null;

  return {
    host: process.env.SMTP_HOST!,
    port: Number(process.env.SMTP_PORT ?? 587),
    user: process.env.SMTP_USER!,
    pass: process.env.SMTP_PASS!,
    from: process.env.SMTP_FROM!,
    ownerNotificationEmail: process.env.OWNER_NOTIFICATION_EMAIL!,
  };
}
