"use server";

import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { sendBookingEmail } from "@/lib/mail";
import { site } from "@/lib/site";
import { bookingEmailHtml } from "@/lib/emailTemplate";

export async function createBooking(form: FormData) {
  const get = (key: string, max: number) =>
    String(form.get(key) ?? "")
      .trim()
      .slice(0, max);

  // Hidden field that only spam bots fill in
  if (get("website", 100)) redirect("/book?sent=1");

  const name = get("name", 80);
  const phone = get("phone", 20);
  const service = get("service", 60);
  const address = get("address", 200);
  const date = get("date", 10);
  const message = get("message", 1000);

  const validService = site.services.some((s) => s.title === service);
  if (!name || !phone || !validService) redirect("/book?error=1");

  const reference = crypto.randomUUID().slice(0, 6).toUpperCase();

  await sql`
    INSERT INTO bookings (reference, name, phone, service, address, preferred_date, message)
    VALUES (${reference}, ${name}, ${phone}, ${service}, ${address}, ${date || null}, ${message})
  `;

  try {
    await sendBookingEmail(
      `New booking ${reference}: ${service}`,
      `Ref: ${reference}\nName: ${name}\nPhone: ${phone}\nService: ${service}\nAddress: ${address}\nDate: ${date}\nMessage: ${message}`,
      bookingEmailHtml({
        reference,
        name,
        phone,
        service,
        address,
        date,
        message,
      }),
    );
  } catch (error) {
    // The booking is already saved, so don't fail the customer
    console.error("Email failed:", error);
  }

  redirect(
    `/book/thanks?ref=${reference}&service=${encodeURIComponent(service)}`,
  );
}
