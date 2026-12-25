import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import SocialIcons from "./SocialIcons";
import { site } from "@/lib/site";

const quickLinks = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Book a Repair", "/book"],
  ["Track Request", "/track"],
];

const link = "transition hover:text-accent-400";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-white">
            <Logo />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            AC installation, servicing and maintenance, plus fridge and washing
            machine repair.
          </p>
          <SocialIcons className="mt-5" />
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Quick links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Our services</h3>
          <ul className="space-y-2 text-sm">
            {site.services.map((s) => (
              <li key={s.title}>
                <Link href="/services" className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin
                aria-hidden
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
              />
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {site.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone
                aria-hidden
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
              />
              <a href={`tel:${site.phone}`} className={link}>
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle
                aria-hidden
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
              />
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex gap-3">
              <Clock
                aria-hidden
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
              />
              <span>
                {site.hours.map((h) => (
                  <span key={h} className="block">
                    {h}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 pb-24 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
        <span className="mx-2">·</span>
        <Link href="/privacy" className={link}>
          Privacy
        </Link>
      </div>

      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 font-semibold text-white shadow-lg hover:bg-green-600"
      >
        <MessageCircle aria-hidden className="h-5 w-5" />
        WhatsApp
      </a>
    </footer>
  );
}
