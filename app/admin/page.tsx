import { headers } from "next/headers";
import { sql } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { updateStatus } from "./actions";

// export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAdmin((await headers()).get("authorization")))
    return <p>Unauthorized</p>;

  const bookings = await sql`
    SELECT id, name, phone, service, address, message, status,
      to_char(preferred_date, 'DD Mon YYYY') AS date,
      to_char(created_at AT TIME ZONE 'Africa/Lagos', 'DD Mon, HH24:MI') AS received
    FROM bookings ORDER BY created_at DESC LIMIT 100
  `;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-3xl font-bold">Bookings ({bookings.length})</h1>
      {bookings.length === 0 && <p>No bookings yet.</p>}

      <div className="space-y-3">
        {bookings.map((b) => (
          <article key={b.id} className="rounded-lg border border-gray-400 p-4">
            <p className="font-semibold">
              {b.service}: {b.name}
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
              {["new", "contacted", "done"].map((s) => (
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
          </article>
        ))}
      </div>
    </main>
  );
}
