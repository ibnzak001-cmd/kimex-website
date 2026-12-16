import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: `Pricing | ${site.name}` };

export default function Pricing() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-2 text-3xl font-bold">Pricing</h1>
      <p className="mb-6">
        Final prices are confirmed after we understand the job. Send a request
        for a clear quote.
      </p>
      <ul className="divide-y divide-gray-300 rounded-xl border border-gray-300">
        {site.services.map((s) => (
          <li
            key={s.title}
            className="flex items-center justify-between gap-4 p-4"
          >
            <span className="font-semibold">{s.title}</span>
            <span>{site.prices[s.title] || "Request a quote"}</span>
          </li>
        ))}
      </ul>
      <Link
        href="/book"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
      >
        Get a Quote
      </Link>
    </main>
  );
}
