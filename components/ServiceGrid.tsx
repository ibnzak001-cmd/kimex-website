import Link from "next/link";
import { site } from "@/lib/site";
import Photo from "./Photo";

export default function ServiceGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {site.services.map((s) => (
        <div
          key={s.title}
          className="overflow-hidden rounded-xl border border-gray-300"
        >
          <Photo
            src={site.images.services[s.title]}
            alt={s.title}
            className="h-40 w-full"
          />
          <div className="p-5">
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="my-2">{s.text}</p>
            <p className="text-xl font-bold text-green-600">
              {site.prices[s.title]}
            </p>
            <Link href="/book" className="text-blue-600 underline">
              Book this service
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
