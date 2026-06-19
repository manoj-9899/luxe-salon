import { siteConfig } from "@/data/site";
import type { EmailBranding } from "@/lib/content/settings";
import { detailRow, emailLayout, type EmailContent } from "@/lib/email/templates/layout";

export interface AppointmentEmailData {
  customerName: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
}

export function customerAppointmentEmail(
  data: AppointmentEmailData,
  branding?: EmailBranding
): EmailContent {
  const shortName = branding?.shortName ?? siteConfig.shortName;
  const hoursLine = branding?.hoursLine ?? siteConfig.hours[0].time;

  const rows = [
    detailRow("Name", data.customerName),
    detailRow("Service", data.serviceName),
    detailRow("Preferred date", data.preferredDate),
    detailRow("Preferred time", data.preferredTime),
  ];

  const bodyHtml = `
    <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#5c564e;">
      Thank you for choosing ${shortName}. We have received your appointment request and our team will confirm shortly.
    </p>
    ${rows.map((r) => r.html).join("")}
    <p style="margin:20px 0 0;font-size:14px;line-height:1.7;color:#5c564e;">
      We will contact you via phone or WhatsApp within 2 hours during business hours (${hoursLine}).
    </p>`;

  const bodyText = [
    `Thank you for choosing ${shortName}. We have received your appointment request.`,
    ...rows.map((r) => r.text),
    `We will contact you via phone or WhatsApp within 2 hours during business hours (${hoursLine}).`,
  ].join("\n");

  const { html, text } = emailLayout({
    title: "Appointment request received",
    bodyHtml,
    bodyText,
    branding,
  });

  return {
    subject: `Appointment Request Received — ${shortName}`,
    html,
    text,
  };
}
