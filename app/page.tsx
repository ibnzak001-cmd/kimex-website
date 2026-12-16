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
      <section className="mx-auto max-w-5xl p-6">
        <h2 className="mb-4 text-2xl font-bold">How It Works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {["Send your request", "We contact you", "We handle the job"].map(
            (step, i) => (
              <li key={step} className="rounded-xl border border-gray-300 p-5">
                <span className="text-3xl font-bold text-blue-600">
                  {i + 1}
                </span>
                <p>{step}</p>
              </li>
            ),
          )}
        </ol>
      </section>

      {site.gallery.length > 0 && (
        <section className="mx-auto max-w-5xl p-6">
          <h2 className="mb-4 text-2xl font-bold">Our Work</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {site.gallery.map((src) => (
              <Photo
                key={src}
                src={src}
                alt={`Work by ${site.name}`}
                className="aspect-square w-full rounded-lg"
              />
            ))}
          </div>
        </section>
      )}

      <Reviews />

      <section className="mx-auto max-w-3xl p-6">
        <h2 className="mb-4 text-2xl font-bold">Questions</h2>
        {site.faqs.map((f) => (
          <details key={f.q} className="border-b border-gray-300 py-3">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2">{f.a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
