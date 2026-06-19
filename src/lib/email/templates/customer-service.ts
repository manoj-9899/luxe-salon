import { siteConfig } from "@/data/site";
import type { EmailBranding } from "@/lib/content/settings";
import { detailRow, emailLayout, type EmailContent } from "@/lib/email/templates/layout";

export interface ServiceEmailData {
  name: string;
  serviceName: string;
  preferredDate?: string;
  message: string;
}

export function customerServiceEmail(
  data: ServiceEmailData,
  branding?: EmailBranding
): EmailContent {
  const shortName = branding?.shortName ?? siteConfig.shortName;
  const rows = [
    detailRow("Name", data.name),
    detailRow("Service", data.serviceName),
    ...(data.preferredDate ? [detailRow("Preferred date", data.preferredDate)] : []),
    detailRow("Message", data.message),
  ];

  const bodyHtml = `
    <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#5c564e;">
      Thank you for your inquiry about ${data.serviceName} at ${shortName}. We will respond within 2 hours during business hours.
    </p>
    ${rows.map((r) => r.html).join("")}`;

  const bodyText = [
    `Thank you for your inquiry about ${data.serviceName} at ${shortName}.`,
    ...rows.map((r) => r.text),
  ].join("\n");

  const { html, text } = emailLayout({
    title: "Service inquiry received",
    bodyHtml,
    bodyText,
    branding,
  });

  return {
    subject: `Service inquiry received — ${shortName}`,
    html,
    text,
  };
}
