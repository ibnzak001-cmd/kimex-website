import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Stops spreadsheet apps from running text that starts with = + - @ as a formula
const cell = (value: unknown) => {
  let text = String(value ?? "");
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return `"${text.replace(/"/g, '""')}"`;
};

export async function GET(request: Request) {
  if (!isAdmin(request.headers.get("authorization"))) {
    return new Response("Unauthorized", { status: 401 });
  }

  const rows = await sql`
    SELECT reference, name, phone, service, address, status, message,
      to_char(created_at AT TIME ZONE 'Africa/Lagos', 'DD Mon YYYY HH24:MI') AS received
    FROM bookings ORDER BY created_at DESC
  `;

  const header = [
    "Reference",
    "Name",
    "Phone",
    "Service",
    "Address",
    "Status",
    "Received",
    "Message",
  ];
  const lines = rows.map((r) =>
    [
      r.reference,
      r.name,
      r.phone,
      r.service,
      r.address,
      r.status,
      r.received,
      r.message,
    ]
      .map(cell)
      .join(","),
  );

  return new Response([header.join(","), ...lines].join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="kimex-bookings.csv"',
    },
  });
}
