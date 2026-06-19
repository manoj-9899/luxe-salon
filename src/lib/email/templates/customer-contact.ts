import { siteConfig } from "@/data/site";
import type { EmailBranding } from "@/lib/content/settings";
import { detailRow, emailLayout, type EmailContent } from "@/lib/email/templates/layout";

export interface ContactEmailData {
  name: string;
  serviceInterest: string;
  message?: string;
}

export function customerContactEmail(
  data: ContactEmailData,
  branding?: EmailBranding
): EmailContent {
  const shortName = branding?.shortName ?? siteConfig.shortName;
  const rows = [
    detailRow("Name", data.name),
    detailRow("Service interest", data.serviceInterest),
    ...(data.message ? [detailRow("Message", data.message)] : []),
  ];

  const bodyHtml = `
    <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#5c564e;">
      Thank you for reaching out to ${shortName}. We have received your message and will respond within one business day.
    </p>
    ${rows.map((r) => r.html).join("")}`;

  const bodyText = [
    `Thank you for reaching out to ${shortName}. We have received your message.`,
    ...rows.map((r) => r.text),
  ].join("\n");

  const { html, text } = emailLayout({
    title: "We received your message",
    bodyHtml,
    bodyText,
    branding,
  });

  return {
    subject: `We received your message — ${shortName}`,
    html,
    text,
  };
}
