import { headers } from "next/headers";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { updateStatus } from "./actions";
import { site } from "@/lib/site";
import { toIntl } from "@/lib/phone";
import Link from "next/link";

// export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status: raw = "all" } = await searchParams;
  const filter = ["new", "contacted", "confirmed", "done"].includes(raw)
    ? raw
    : "all";
  if (!isAdmin((await headers()).get("authorization")))
    return <p>Unauthorized</p>;

  const bookings = await sql`
    SELECT id, reference, name, phone, service, address, message, status,
      to_char(preferred_date, 'DD Mon YYYY') AS date,
      to_char(created_at AT TIME ZONE 'Africa/Lagos', 'DD Mon, HH24:MI') AS received
    FROM bookings WHERE (${filter} = 'all' OR status = ${filter})
    ORDER BY created_at DESC LIMIT 100
  `;

  const wa = (phone: string, text: string) =>
    `https://wa.me/${toIntl(phone)}?text=${encodeURIComponent(text)}`;

  const [stats] = await sql`
    SELECT
      COUNT(*) FILTER (WHERE status = 'new')::int AS new_count,
      COUNT(*) FILTER (WHERE created_at >= date_trunc('day', NOW() AT TIME ZONE 'Africa/Lagos') AT TIME ZONE 'Africa/Lagos')::int AS today,
      COUNT(*) FILTER (WHERE status = 'done')::int AS done_count,
      COUNT(*)::int AS total
    FROM bookings
  `;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-3xl font-bold">Bookings ({bookings.length})</h1>
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["New", stats.new_count],
          ["Today", stats.today],
          ["Completed", stats.done_count],
          ["Total", stats.total],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-200"
          >
            <p className="text-3xl font-extrabold text-blue-600">{value}</p>
            <p className="text-sm text-slate-600">{label}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {["all", "new", "contacted", "confirmed", "done"].map((s) => (
          <Link
            key={s}
            href={`/admin?status=${s}`}
            className={`rounded-full px-4 py-1 text-sm font-semibold capitalize ${
              filter === s
                ? "bg-blue-600 text-white"
                : "bg-white ring-1 ring-slate-300"
            }`}
          >
            {s}
          </Link>
        ))}
        <a
          href="/admin/export"
          className="ml-auto rounded-full bg-accent-500 px-4 py-1 text-sm font-bold text-slate-950"
        >
          Download CSV
        </a>
      </div>
      {bookings.length === 0 && <p>No bookings yet.</p>}

      <div className="space-y-3">
        {bookings.map((b) => (
          <article key={b.id} className="rounded-lg border border-gray-400 p-4">
            <p className="font-semibold">
              #{b.reference} · {b.service}: {b.name}
            </p>
            <a href={`tel:${b.phone}`} className="text-blue-600 underline">
              {b.phone}
            </a>
            <p>{b.address}</p>
            <p>{b.message}</p>
            <p className="text-sm text-gray-500">
              Received {b.received}
              {b.date && ` · Preferred ${b.date}`} · Status: {b.status}
            </p>
            <form action={updateStatus} className="mt-2 flex gap-2">
              <input type="hidden" name="id" value={b.id} />
              {["new", "contacted", "confirmed", "done"].map((s) => (
                <button
                  key={s}
                  name="status"
                  value={s}
                  className="rounded border px-3 py-1"
                >
                  {s}
                </button>
              ))}
            </form>
            <div className="mt-2 flex flex-wrap gap-2">
              <a
                href={wa(
                  b.phone,
                  `Hello ${b.name}, this is ${site.name}. Your ${b.service} visit (ref ${b.reference}) is confirmed${b.date ? ` for ${b.date}` : ""}. We will call before we arrive.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-green-700 px-3 py-1 text-white"
              >
                Confirm on WhatsApp
              </a>
              <a
                href={wa(
                  b.phone,
                  `Hello ${b.name}, this is ${site.name} following up on your ${b.service} request. Would you like us to schedule a visit?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-blue-600 px-3 py-1 text-white"
              >
                Follow up
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
