import "server-only";
import { bridalPackages } from "@/data/bridal";
import { categories } from "@/data/services";
import { getEmailConfig, isEmailConfigured } from "@/lib/email/config";
import { sendMail } from "@/lib/email/send";
import { customerAppointmentEmail } from "@/lib/email/templates/customer-appointment";
import { customerBridalEmail } from "@/lib/email/templates/customer-bridal";
import { customerContactEmail } from "@/lib/email/templates/customer-contact";
import { customerServiceEmail } from "@/lib/email/templates/customer-service";
import { ownerLeadEmail } from "@/lib/email/templates/owner-lead";
import { getEmailBranding } from "@/lib/content/settings";
import type { AppointmentInput } from "@/lib/validations/appointments";
import type { BridalInquiryInput } from "@/lib/validations/bridal";
import type { ContactInput } from "@/lib/validations/contact";
import type { ServiceInquiryInput } from "@/lib/validations/service-inquiry";

function packageLabel(id: string): string {
  if (id === "not_sure") return "Not sure yet";
  return bridalPackages.find((p) => p.id === id)?.name ?? id.replace("_", " ");
}

function serviceInterestLabel(slug: string): string {
  const cat = categories.find((c) => c.slug === slug);
  if (cat) return cat.name;
  const labels: Record<string, string> = {
    bridal: "Bridal Package",
    other: "Other",
  };
  return labels[slug] ?? slug;
}

export type LeadSubmission =
  | {
      type: "appointment";
      referenceId: string;
      data: AppointmentInput & { serviceName: string };
    }
  | { type: "contact"; referenceId: string; data: ContactInput }
  | { type: "bridal"; referenceId: string; data: BridalInquiryInput }
  | {
      type: "service";
      referenceId: string;
      data: ServiceInquiryInput & { serviceName: string };
    };

export async function notifyLeadSubmission(submission: LeadSubmission): Promise<void> {
  if (!isEmailConfigured()) {
    console.warn("[email] SMTP not configured — skipping lead notifications");
    return;
  }

  const config = getEmailConfig()!;
  const branding = await getEmailBranding();
  const tasks: Promise<boolean>[] = [];

  switch (submission.type) {
    case "appointment": {
      const { data, referenceId } = submission;
      if (data.customerEmail) {
        const content = customerAppointmentEmail({
          customerName: data.customerName,
          serviceName: data.serviceName,
          preferredDate: data.preferredDate,
          preferredTime: data.preferredTime,
        }, branding);
        tasks.push(sendMail({ to: data.customerEmail, ...content }));
      }
      const ownerContent = ownerLeadEmail({
        leadType: "Booking",
        referenceId,
        fields: [
          { label: "Name", value: data.customerName },
          { label: "Phone", value: data.customerPhone },
          ...(data.customerEmail ? [{ label: "Email", value: data.customerEmail }] : []),
          { label: "Service", value: data.serviceName },
          { label: "Preferred date", value: data.preferredDate },
          { label: "Preferred time", value: data.preferredTime },
          ...(data.notes ? [{ label: "Notes", value: data.notes }] : []),
        ],
      });
      tasks.push(sendMail({ to: config.ownerNotificationEmail, ...ownerContent }));
      break;
    }
    case "contact": {
      const { data, referenceId } = submission;
      if (data.email) {
        const content = customerContactEmail({
          name: data.name,
          serviceInterest: serviceInterestLabel(data.serviceInterest),
          message: data.message,
        }, branding);
        tasks.push(sendMail({ to: data.email, ...content }));
      }
      const ownerContent = ownerLeadEmail({
        leadType: "Contact",
        referenceId,
        fields: [
          { label: "Name", value: data.name },
          { label: "Phone", value: data.phone },
          ...(data.email ? [{ label: "Email", value: data.email }] : []),
          { label: "Service interest", value: serviceInterestLabel(data.serviceInterest) },
          ...(data.message ? [{ label: "Message", value: data.message }] : []),
        ],
      });
      tasks.push(sendMail({ to: config.ownerNotificationEmail, ...ownerContent }));
      break;
    }
    case "bridal": {
      const { data, referenceId } = submission;
      const pkg = packageLabel(data.packageInterest);
      if (data.email) {
        const content = customerBridalEmail({
          name: data.name,
          weddingDate: data.weddingDate,
          packageName: pkg,
          eventType: data.eventType,
          message: data.message,
        }, branding);
        tasks.push(sendMail({ to: data.email, ...content }));
      }
      const ownerContent = ownerLeadEmail({
        leadType: "Bridal",
        referenceId,
        fields: [
          { label: "Name", value: data.name },
          { label: "Phone", value: data.phone },
          ...(data.email ? [{ label: "Email", value: data.email }] : []),
          { label: "Wedding date", value: data.weddingDate },
          { label: "Package", value: pkg },
          { label: "Event type", value: data.eventType },
          ...(data.message ? [{ label: "Message", value: data.message }] : []),
        ],
      });
      tasks.push(sendMail({ to: config.ownerNotificationEmail, ...ownerContent }));
      break;
    }
    case "service": {
      const { data, referenceId } = submission;
      if (data.email) {
        const content = customerServiceEmail({
          name: data.name,
          serviceName: data.serviceName,
          preferredDate: data.preferredDate,
          message: data.message,
        }, branding);
        tasks.push(sendMail({ to: data.email, ...content }));
      }
      const ownerContent = ownerLeadEmail({
        leadType: "Service Inquiry",
        referenceId,
        fields: [
          { label: "Name", value: data.name },
          { label: "Phone", value: data.phone },
          ...(data.email ? [{ label: "Email", value: data.email }] : []),
          { label: "Service", value: data.serviceName },
          ...(data.preferredDate ? [{ label: "Preferred date", value: data.preferredDate }] : []),
          { label: "Message", value: data.message },
        ],
      });
      tasks.push(sendMail({ to: config.ownerNotificationEmail, ...ownerContent }));
      break;
    }
  }

  const results = await Promise.all(tasks);
  const failed = results.filter((ok) => !ok).length;
  if (failed > 0) {
    console.error(
      `[email] ${failed}/${results.length} message(s) failed for ${submission.type} lead ${submission.referenceId}`
    );
  }
}
