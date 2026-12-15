import Link from "next/link";
import { site } from "@/lib/site";

export default function ServiceGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {site.services.map((s) => (
        <div key={s.title} className="rounded-xl border border-gray-300 p-5">
          <h3 className="text-lg font-semibold">{s.title}</h3>
          <p className="my-2">{s.text}</p>
          <Link href="/book" className="text-blue-600 underline">
            Book this service
          </Link>
        </div>
      ))}
    </div>
  );
}
