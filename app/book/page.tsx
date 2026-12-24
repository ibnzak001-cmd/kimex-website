import { site } from "@/lib/site";
import { createBooking } from "./actions";

const field =
  "w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const { sent, error } = await searchParams;

  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="mb-4 text-3xl font-bold">Book a Repair</h1>
      {sent && (
        <p className="mb-4 text-green-600">
          Request received. We will contact you.
        </p>
      )}
      {error && (
        <p className="mb-4 text-red-600">Enter your name, phone and service.</p>
      )}

      <form action={createBooking} className="space-y-3">
        <input name="name" placeholder="Your name" required className={field} />
        <input
          name="phone"
          type="tel"
          placeholder="Phone number"
          required
          className={field}
        />
        <select name="service" required className={field}>
          {site.services.map((s) => (
            <option key={s.title} className="text-black">
              {s.title}
            </option>
          ))}
        </select>
        <input name="address" placeholder="Address" className={field} />
        <input
          name="date"
          type="date"
          aria-label="Preferred date"
          className={field}
        />
        <textarea
          name="message"
          placeholder="Describe the problem"
          rows={4}
          className={field}
        />
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
        />
        <button
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white"
          bg-accent-500
          p-3
          font-bold
          text-slate-950
          hover:bg-accent-400
        >
          Send Request
        </button>
      </form>
    </main>
  );
}
