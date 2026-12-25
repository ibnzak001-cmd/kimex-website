import { site } from "@/lib/site";

export default function MapEmbed({
  className = "h-72",
}: {
  className?: string;
}) {
  return (
    <iframe
      title={`Map showing ${site.name} at ${site.address}`}
      src={site.mapEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={`w-full rounded-2xl border-0 ${className}`}
    />
  );
}
