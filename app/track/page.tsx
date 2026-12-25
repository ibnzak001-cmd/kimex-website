import { Check } from "lucide-react";
import { sql } from "@/lib/db";

export const metadata = { title: "Track your request" };
export const dynamic = "force-dynamic";

const steps = [
  ["new", "Request received"],
  ["contacted", "We have contacted you"],
  ["confirmed", "Visit confirmed"],
  ["done", "Job completed"],
] as const;

const field =
  "w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default async function Track({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; phone?: string }>;
}) {
  const { ref = "", phone = "" } = await searchParams;
  const reference = ref.trim().toUpperCase().slice(0, 10);
  const last4 = phone.replace(/\D/g, "").slice(-4);
  const searched = reference !== "" || phone !== "";

  let booking:
    | { service: string; status: string; received: string }
    | undefined;
  if (reference && last4.length === 4) {
    const rows = await sql`
      SELECT service, status,
        to_char(created_at AT TIME ZONE 'Africa/Lagos', 'DD Mon YYYY, HH24:MI') AS received
      FROM bookings
      WHERE reference = ${reference}
        AND right(regexp_replace(phone, '[^0-9]', '', 'g'), 4) = ${last4}
      LIMIT 1
    `;
    booking = rows[0] as
      | { service: string; status: string; received: string }
      | undefined;
  }
  const current = steps.findIndex(([key]) => key === booking?.status);

  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="text-3xl font-extrabold">Track your request</h1>
      <p className="mb-6 mt-1 text-slate-600">
        Enter your reference and the last 4 digits of your phone number.
      </p>

      <form className="space-y-3">
        <input
          name="ref"
          defaultValue={reference}
          placeholder="Reference e.g. A1B2C3"
          required
          className={field}
        />
        <input
          name="phone"
          defaultValue={phone}
          placeholder="Last 4 digits of phone"
          inputMode="numeric"
          required
          className={field}
        />
        <button className="w-full rounded-xl bg-accent-500 p-3 font-bold text-slate-950 hover:bg-accent-400">
          Check status
        </button>
      </form>

      {searched && !booking && (
        <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
          No request found. Check your reference and the last 4 digits of the
          phone number you used.
        </p>
      )}

      {booking && (
        <section className="mt-6">
          <p className="font-bold">{booking.service}</p>
          <p className="mb-4 text-sm text-slate-600">
            Received {booking.received}
          </p>
          <ol className="space-y-3">
            {steps.map(([key, label], i) => {
              const reached = i <= current;
              return (
                <li
                  key={key}
                  className={`flex items-center gap-3 rounded-xl p-3 ring-1 ${
                    reached
                      ? "bg-blue-50 font-semibold ring-blue-200"
                      : "bg-white text-slate-500 ring-slate-200"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                      reached ? "bg-blue-600 text-white" : "bg-slate-200"
                    }`}
                  >
                    {reached ? (
                      <Check aria-hidden className="h-4 w-4" />
                    ) : (
                      i + 1
                    )}
                  </span>
                  {label}
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </main>
  );
}
