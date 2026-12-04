import nodemailer from "nodemailer";
import type { EmailJob } from "./queue";

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT ?? 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

export async function sendEmail({ to, subject, message, replyTo }: EmailJob) {
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">${message
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\n/g, "<br>")}</div>`;
  await getTransporter().sendMail({
    replyTo,
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to,
    subject,
    text: message,
    html,
  });
}
