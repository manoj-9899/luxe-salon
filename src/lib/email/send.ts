import "server-only";
import { getEmailConfig } from "@/lib/email/config";
import { getMailTransporter } from "@/lib/email/transport";

export interface MailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendMail(payload: MailPayload): Promise<boolean> {
  const config = getEmailConfig();
  const transport = getMailTransporter();

  if (!config || !transport) {
    console.warn("[email] SMTP not configured — skipping send");
    return false;
  }

  try {
    await transport.sendMail({
      from: config.from,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    });
    return true;
  } catch (error) {
    console.error("[email] send failed:", { to: payload.to, subject: payload.subject, error });
    return false;
  }
}
