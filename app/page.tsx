import Link from "next/link";
import ServiceGrid from "@/components/ServiceGrid";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <section className="bg-blue-700 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold">
          Stay cool. Keep your appliances working.
        </h1>
        <p className="mx-auto my-4 max-w-xl">
          {site.name} handles AC installation, servicing and repairs for fridges
          and washing machines.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/book"
            className="rounded-lg bg-white px-5 py-3 font-semibold text-blue-700"
          >
            Book a Repair
          </Link>
          <a
            href={`tel:${site.phone}`}
            className="rounded-lg border border-white px-5 py-3"
          >
            Call Us
          </a>
        </div>
      </section>
      <section className="mx-auto max-w-5xl p-6">
        <h2 className="mb-4 text-2xl font-bold">Our Services</h2>
        <ServiceGrid />
      </section>
    </main>
  );
}
