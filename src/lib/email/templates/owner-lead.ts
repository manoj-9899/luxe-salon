import { absoluteUrl } from "@/lib/seo/constants";
import {
  detailRow,
  emailLayout,
  escapeHtml,
  formatIstTimestamp,
  formatReferenceId,
  type EmailContent,
} from "@/lib/email/templates/layout";

export type OwnerLeadType = "Booking" | "Contact" | "Bridal" | "Service Inquiry";

export interface OwnerLeadEmailData {
  leadType: OwnerLeadType;
  referenceId: string;
  fields: { label: string; value: string }[];
}

export function ownerLeadEmail(data: OwnerLeadEmailData): EmailContent {
  const ref = formatReferenceId(data.referenceId);
  const timestamp = formatIstTimestamp();
  const adminUrl = absoluteUrl("/admin");

  const fieldRows = data.fields
    .filter((f) => f.value)
    .map((f) => detailRow(f.label, f.value));

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#5c564e;">
      A new <strong>${escapeHtml(data.leadType)}</strong> was submitted on your website.
    </p>
    <p style="margin:0 0 20px;font-size:13px;color:#6e6860;">
      Reference: <strong>${ref}</strong> · ${timestamp} IST
    </p>
    ${fieldRows.map((r) => r.html).join("")}
    <p style="margin:24px 0 0;">
      <a href="${adminUrl}" style="display:inline-block;background:#c9a86a;color:#0b0b0b;padding:12px 24px;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;">View in dashboard</a>
    </p>`;

  const bodyText = [
    `New ${data.leadType} on your website.`,
    `Reference: ${ref} · ${timestamp} IST`,
    ...fieldRows.map((r) => r.text),
    `View in dashboard: ${adminUrl}`,
  ].join("\n");

  const { html, text } = emailLayout({
    title: "New website lead",
    bodyHtml,
    bodyText,
  });

  return {
    subject: `New Website Lead — ${data.leadType}`,
    html,
    text,
  };
}
