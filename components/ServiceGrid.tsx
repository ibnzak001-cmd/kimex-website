import Link from "next/link";
import { site } from "@/lib/site";
import Photo from "./Photo";
import {
  Snowflake,
  Wrench,
  Wind,
  WashingMachine,
  Refrigerator,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "AC Installation": Snowflake,
  "AC Maintenance": Wrench,
  "AC Servicing": Wind,
  "Washing Machine Repair": WashingMachine,
  "Fridge Repair": Refrigerator,
};

function ServiceIcon({ title }: { title: string }) {
  const Icon = icons[title] ?? Wrench;
  return (
    <Icon
      aria-hidden
      className="h-16 w-16 text-white drop-shadow-lg"
      strokeWidth={1.5}
    />
  );
}

export default function ServiceGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {site.services.map((s) => (
        <div
          key={s.title}
          className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <Photo
            src={site.images.services[s.title]}
            alt={s.title}
            className="h-44 w-full transition duration-300 group-hover:scale-105"
            fallback={<ServiceIcon title={s.title} />}
          />
          <div className="p-5">
            <h3 className="text-lg font-bold">{s.title}</h3>
            <p className="my-2 text-slate-600">{s.text}</p>
            <Link
              href="/book"
              className="font-semibold text-blue-600 hover:text-blue-500"
            >
              Book this service →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
