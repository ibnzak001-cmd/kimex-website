import Link from "next/link";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { site } from "@/lib/site";
import { toIntl } from "@/lib/phone";
import { updateStatus } from "./actions";
import { logout } from "./login/actions";

export const dynamic = "force-dynamic";

const statuses = ["new", "contacted", "confirmed", "done"];

const badge: Record<string, string> = {
  new: "bg-amber-100 text-amber-800",
  contacted: "bg-blue-100 text-blue-800",
  confirmed: "bg-green-100 text-green-800",
  done: "bg-slate-200 text-slate-700",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  if (!(await isAdmin())) {
    return <p className="p-6">Unauthorized</p>;
  }

  const { status: raw = "all" } = await searchParams;
  const filter = statuses.includes(raw) ? raw : "all";

  const bookings = await sql`
    SELECT id, reference, name, phone, service, address, message, status,
      to_char(preferred_date, 'DD Mon YYYY') AS date,
      to_char(created_at AT TIME ZONE 'Africa/Lagos', 'DD Mon, HH24:MI') AS received
    FROM bookings WHERE (${filter} = 'all' OR status = ${filter})
    ORDER BY created_at DESC LIMIT 100
  `;

  const [stats] = await sql`
    SELECT
      COUNT(*) FILTER (WHERE status = 'new')::int AS new_count,
      COUNT(*) FILTER (WHERE created_at >= date_trunc('day', NOW() AT TIME ZONE 'Africa/Lagos') AT TIME ZONE 'Africa/Lagos')::int AS today,
      COUNT(*) FILTER (WHERE status = 'done')::int AS done_count,
      COUNT(*)::int AS total
    FROM bookings
  `;

  const wa = (phone: string, text: string) =>
    `https://wa.me/${toIntl(phone)}?text=${encodeURIComponent(text)}`;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-950 to-blue-700 p-5 text-white shadow-lg">
        <div>
          <h1 className="text-2xl font-extrabold">{site.name} Admin</h1>
          <p className="text-sm text-blue-100">
            Showing {bookings.length} booking(s)
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/"
            className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/25"
          >
            View site
          </Link>
          <form action={logout}>
            <button className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/25">
              Log out
            </button>
          </form>
        </div>
      </div>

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

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {["all", ...statuses].map((s) => (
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

      {bookings.length === 0 && (
        <p className="rounded-2xl bg-white p-6 text-center text-slate-600 ring-1 ring-slate-200">
          No bookings here yet.
        </p>
      )}

      <div className="space-y-4">
        {bookings.map((b) => (
          <article
            key={b.id}
            className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  #{b.reference}
                </p>
                <h2 className="text-lg font-bold">{b.service}</h2>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${badge[b.status] ?? badge.done}`}
              >
                {b.status}
              </span>
            </div>

            <p className="mt-2 font-semibold">{b.name}</p>
            <a href={`tel:${b.phone}`} className="text-blue-600 underline">
              {b.phone}
            </a>
            {b.address && <p className="text-slate-600">{b.address}</p>}
            {b.message && (
              <p className="mt-2 rounded-xl bg-slate-50 p-3 text-slate-700">
                {b.message}
              </p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Received {b.received}
              {b.date && ` · Preferred ${b.date}`}
            </p>

            <form action={updateStatus} className="mt-3 flex flex-wrap gap-2">
              <input type="hidden" name="id" value={b.id} />
              {statuses.map((s) => (
                <button
                  key={s}
                  name="status"
                  value={s}
                  className={`rounded-lg px-3 py-1 text-sm font-semibold capitalize ${
                    b.status === s
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </form>

            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={wa(
                  b.phone,
                  `Hello ${b.name}, this is ${site.name}. Your ${b.service} visit (ref ${b.reference}) is confirmed${b.date ? ` for ${b.date}` : ""}. We will call before we arrive.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600"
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
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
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
