import { sql } from "@/lib/db";
import { sendBookingEmail } from "@/lib/mail";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const rows = await sql`
    SELECT reference, name, phone, service FROM bookings
    WHERE status = 'new' AND created_at < NOW() - INTERVAL '3 hours'
    ORDER BY created_at LIMIT 50
  `;
  if (rows.length === 0) return Response.json({ sent: false });

  const lines = rows
    .map((r) => `${r.reference} - ${r.name} - ${r.phone} - ${r.service}`)
    .join("\n");
  await sendBookingEmail(
    `${rows.length} enquiries waiting for follow-up`,
    `These customers have not been contacted yet:\n\n${lines}\n\nOpen /admin to follow up.`,
  );
  return Response.json({ sent: true, count: rows.length });
}
