import { createBooking } from "@/app/book/actions";
import { site } from "@/lib/site";

const field =
  "w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default function BookingForm() {
  return (
    <form action={createBooking} className="space-y-3">
      <input name="name" placeholder="Your name" required className={field} />
      <input
        name="phone"
        type="tel"
        placeholder="Phone number"
        required
        className={field}
      />
      <select name="service" required defaultValue="" className={field}>
        <option value="" disabled>
          Select a service
        </option>
        {site.services.map((s) => (
          <option key={s.title} value={s.title}>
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
        rows={3}
        className={field}
      />
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />
      <button className="w-full rounded-xl bg-accent-500 p-3 font-bold text-slate-950 shadow-lg transition hover:bg-accent-400">
        Send Request
      </button>
    </form>
  );
}
