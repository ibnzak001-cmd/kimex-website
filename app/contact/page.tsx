import { site } from "@/lib/site";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import MapEmbed from "@/components/MapEmbed";

export default function Contact() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-extrabold">Contact Us</h1>
      <p className="mb-6 mt-1 text-slate-600">
        Reach us the way that suits you.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <a
          href={`tel:${site.phone}`}
          className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Phone aria-hidden className="h-6 w-6" />
          </span>
          <h2 className="mt-2 font-bold">Call us</h2>
          <p className="text-blue-600">{site.phone}</p>
        </a>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <MessageCircle aria-hidden className="h-6 w-6" />
          </span>
          <h2 className="mt-2 font-bold">WhatsApp</h2>
          <p className="text-blue-600">Chat now</p>
        </a>
        <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <MapPin aria-hidden className="h-6 w-6" />
          </span>
          <h2 className="mt-2 font-bold">Visit us</h2>
          <p className="text-slate-600">{site.address}</p>
        </div>
      </div>
      <div className="mt-6">
        <MapEmbed className="h-80" />
        <p className="mt-2 text-slate-600">{site.address}</p>
      </div>
      <Link
        href="/book"
        className="mt-6 inline-block rounded-xl bg-accent-500 px-6 py-3 font-bold text-slate-950 shadow-lg hover:bg-accent-400"
      >
        Book a Repair
      </Link>
    </main>
  );
}
