import "../../config/env.js";
import nodemailer from "nodemailer";
import { getBoolEnv, getEnv, getIntEnv } from "../../config/env.js";

const smtpPort = getIntEnv("SMTP_PORT", 587);
const smtpSecure = getBoolEnv("SMTP_SECURE", smtpPort === 465);

const transporter = nodemailer.createTransport({
  host: getEnv("SMTP_HOST"),
  port: smtpPort,
  secure: smtpSecure,
  auth: {
    user: getEnv("SMTP_USER"),
    pass: getEnv("SMTP_PASS"),
  },
});

export async function sendEmail({ to, subject, text, attachments = [] }) {
  const mailOptions = {
    from: getEnv("SMTP_FROM"),
    to,
    subject,
    text,
    attachments,
  };

  return transporter.sendMail(mailOptions);
}
