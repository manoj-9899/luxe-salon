import { siteConfig } from "@/data/site";
import type { EmailBranding } from "@/lib/content/settings";

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

export function emailLayout({
  title,
  bodyHtml,
  bodyText,
  branding,
}: {
  title: string;
  bodyHtml: string;
  bodyText: string;
  branding?: EmailBranding;
}): { html: string; text: string } {
  const shortName = branding?.shortName ?? siteConfig.shortName;
  const salonName = branding?.salonName ?? siteConfig.name;
  const addressFull = branding?.addressFull ?? siteConfig.address.full;
  const phoneDisplay = branding?.phoneDisplay ?? siteConfig.phoneDisplay;
  const email = branding?.email ?? siteConfig.email;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f7f4ee;font-family:Georgia,'Times New Roman',serif;color:#2a2724;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f7f4ee;padding:32px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e8e4dc;">
        <tr><td style="background:#0b0b0b;padding:24px 32px;">
          <p style="margin:0;font-size:20px;color:#c9a86a;letter-spacing:0.02em;">${shortName}</p>
          <p style="margin:4px 0 0;font-size:10px;color:#8a8278;letter-spacing:0.2em;text-transform:uppercase;">Salon &amp; Spa</p>
        </td></tr>
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 20px;font-size:22px;font-weight:500;color:#2a2724;">${title}</h1>
          ${bodyHtml}
        </td></tr>
        <tr><td style="padding:20px 32px;border-top:1px solid #e8e4dc;background:#faf8f4;">
          <p style="margin:0;font-size:12px;color:#6e6860;line-height:1.6;">
            ${salonName}<br>
            ${addressFull}<br>
            ${phoneDisplay} · <a href="mailto:${email}" style="color:#7a6238;">${email}</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = `${title}\n\n${bodyText}\n\n---\n${salonName}\n${addressFull}\n${phoneDisplay} · ${email}`;

  return { html, text };
}

export function detailRow(label: string, value: string): { html: string; text: string } {
  return {
    html: `<p style="margin:0 0 12px;font-size:14px;line-height:1.6;"><strong style="color:#5c564e;">${label}:</strong> ${escapeHtml(value)}</p>`,
    text: `${label}: ${value}`,
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatReferenceId(id: string): string {
  return id.slice(0, 8).toUpperCase();
}

export function formatIstTimestamp(date = new Date()): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}
