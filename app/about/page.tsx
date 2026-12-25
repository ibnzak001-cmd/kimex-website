import Link from "next/link";
import {
  ClipboardCheck,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import Photo from "@/components/Photo";
import { site } from "@/lib/site";

const points = [
  {
    icon: ClipboardCheck,
    title: "Simple booking",
    text: "Send a request online in a minute and track it with your reference.",
  },
  {
    icon: MessageCircle,
    title: "Clear communication",
    text: "We confirm your visit on WhatsApp and follow up on every request.",
  },
  {
    icon: ShieldCheck,
    title: "Care for your appliances",
    text: "Installation, servicing and repair for ACs, fridges and washing machines.",
  },
  { icon: MapPin, title: "Local to you", text: `Find us at ${site.address}.` },
];

export default function About() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 p-6">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold">About {site.name}</h1>
          <p className="mt-4 text-lg text-slate-600">
            {site.name} installs, services and repairs air conditioners, fridges
            and washing machines. We keep things simple: tell us what is wrong,
            we confirm a visit, and we keep you updated until the job is done.
          </p>
          <Link
            href="/book"
            className="mt-6 inline-block rounded-xl bg-accent-500 px-6 py-3 font-bold text-slate-950 shadow-lg hover:bg-accent-400"
          >
            Book a Repair
          </Link>
        </div>
        <Photo
          src={site.images.about}
          alt={`${site.name} at work`}
          className="h-72 w-full rounded-3xl shadow-xl"
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {points.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Icon aria-hidden className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-lg font-bold">{title}</h2>
            <p className="text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
