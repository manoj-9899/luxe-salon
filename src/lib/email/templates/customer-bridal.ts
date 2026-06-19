import { siteConfig } from "@/data/site";
import type { EmailBranding } from "@/lib/content/settings";
import { detailRow, emailLayout, type EmailContent } from "@/lib/email/templates/layout";

export interface BridalEmailData {
  name: string;
  weddingDate: string;
  packageName: string;
  eventType: string;
  message?: string;
}

export function customerBridalEmail(
  data: BridalEmailData,
  branding?: EmailBranding
): EmailContent {
  const shortName = branding?.shortName ?? siteConfig.shortName;
  const rows = [
    detailRow("Name", data.name),
    detailRow("Wedding date", data.weddingDate),
    detailRow("Package", data.packageName),
    detailRow("Event type", data.eventType),
    ...(data.message ? [detailRow("Message", data.message)] : []),
  ];

  const bodyHtml = `
    <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#5c564e;">
      Thank you for your bridal inquiry at ${shortName}. Our bridal coordinator will be in touch within 24 hours.
    </p>
    ${rows.map((r) => r.html).join("")}`;

  const bodyText = [
    `Thank you for your bridal inquiry at ${shortName}. Our bridal coordinator will be in touch within 24 hours.`,
    ...rows.map((r) => r.text),
  ].join("\n");

  const { html, text } = emailLayout({
    title: "Bridal inquiry received",
    bodyHtml,
    bodyText,
    branding,
  });

  return {
    subject: `Bridal inquiry received — ${shortName}`,
    html,
    text,
  };
}
