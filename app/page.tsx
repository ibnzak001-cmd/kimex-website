import Link from "next/link";
import ServiceGrid from "@/components/ServiceGrid";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import Reviews from "@/components/Reviews";
import CtaBanner from "@/components/CtaBanner";
import { BellRing, MessageCircle, Zap } from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-900 to-blue-600 text-white">
        {site.images.hero && (
          <Photo
            src={site.images.hero}
            alt=""
            className="absolute inset-0 h-full w-full opacity-30"
          />
        )}
        <div className="animate-float pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
        <div className="animate-float pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-blue-400/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-28 pt-16 lg:grid-cols-2 lg:pt-24">
          <div>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-medium ring-1 ring-white/20">
              AC &amp; appliance repair
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">
              Cool home.{" "}
              <span className="bg-gradient-to-r from-amber-300 to-accent-500 bg-clip-text text-transparent">
                Working appliances.
              </span>{" "}
              No stress.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-blue-100">
              AC installation, servicing and repairs for fridges and washing
              machines at {site.address}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="rounded-xl bg-accent-500 px-6 py-3 font-bold text-slate-950 shadow-lg transition hover:bg-accent-300"
              >
                Book a Repair
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-700 px-6 py-3 font-bold text-white shadow-lg transition hover:bg-green-600"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${site.phone}`}
                className="rounded-xl px-6 py-3 font-semibold ring-1 ring-white/40 transition hover:bg-white/10"
              >
                Call {site.phone}
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 p-6 shadow-2xl ring-1 ring-white/20 backdrop-blur">
            <h2 className="text-xl font-bold">What we fix</h2>
            <ul className="mt-4 space-y-3">
              {site.services.map((s) => (
                <li
                  key={s.title}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                  {s.title}
                </li>
              ))}
            </ul>
            <Link
              href="/book"
              className="mt-5 block rounded-xl bg-white py-3 text-center font-semibold text-blue-700"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-5xl px-6">
        <ul className="grid gap-3 rounded-2xl bg-white p-4 text-center font-semibold shadow-xl ring-1 ring-slate-200 sm:grid-cols-3">
          <li className="flex items-center justify-center gap-2">
            <Zap aria-hidden className="h-5 w-5 text-accent-500" />
            Book online in a minute
          </li>
          <li className="flex items-center justify-center gap-2">
            <MessageCircle aria-hidden className="h-5 w-5 text-accent-500" />
            Confirmation on WhatsApp
          </li>
          <li className="flex items-center justify-center gap-2">
            <BellRing aria-hidden className="h-5 w-5 text-accent-500" />
            Follow-up on every request
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14">
        <h2 className="text-3xl font-extrabold">Our Services</h2>
        <p className="mb-6 mt-1 text-slate-600">
          Pick what you need, and we'll take it from there.
        </p>
        <ServiceGrid />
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
              <li
                key={step}
                className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200"
              >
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
      <CtaBanner />
    </main>
  );
}
