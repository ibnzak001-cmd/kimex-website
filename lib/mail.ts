import nodemailer from "nodemailer";
import { site } from "@/lib/site";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendBookingEmail(
  subject: string,
  text: string,
  html?: string,
) {
  await transporter.sendMail({
    from: `"${site.name} Website" <${process.env.GMAIL_USER}>`,
    to: process.env.NOTIFY_EMAIL,
    subject,
    text,
    html,
  });
}
