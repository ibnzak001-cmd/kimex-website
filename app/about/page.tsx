import ServiceGrid from "@/components/ServiceGrid";
import Photo from "@/components/Photo";
import { site } from "@/lib/site";

export default function Services() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-3xl font-bold">Services</h1>
      <Photo
        src={site.images.about}
        alt={`${site.name} team at work`}
        className="mb-4 h-60 w-full rounded-xl"
      />
      <ServiceGrid />
    </main>
  );
}
