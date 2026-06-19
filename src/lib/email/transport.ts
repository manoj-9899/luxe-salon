import "server-only";
import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { getEmailConfig } from "@/lib/email/config";

let transporter: Transporter | null = null;

export function getMailTransporter(): Transporter | null {
  const config = getEmailConfig();
  if (!config) return null;

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.port === 465,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    });
  }

  return transporter;
}
