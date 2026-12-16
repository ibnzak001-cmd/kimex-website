import Link from "next/link";
import ServiceGrid from "@/components/ServiceGrid";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden text-white">
        <Photo
          src={site.images.hero}
          alt=""
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-blue-900/70" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Cool home. Working appliances. No stress.
          </h1>
          <p className="mx-auto my-5 max-w-xl text-lg">
            AC installation, servicing and repairs for fridges and washing
            machines in {site.address}.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/book"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700"
            >
              Book a Repair
            </Link>
            <a
              href={`tel:${site.phone}`}
              className="rounded-lg border border-white px-6 py-3"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-300">
        <ul className="mx-auto grid max-w-5xl gap-2 p-4 text-center font-semibold sm:grid-cols-3">
          <li>Book online in a minute</li>
          <li>Confirmation on WhatsApp</li>
          <li>Follow-up on every request</li>
        </ul>
      </section>
      <section className="mx-auto max-w-5xl p-6">
        <h2 className="mb-4 text-2xl font-bold">Our Services</h2>
        <ServiceGrid />
      </section>
      <Reviews />
    </main>
  );
}
