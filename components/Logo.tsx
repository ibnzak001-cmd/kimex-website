import { site } from "@/lib/site";

export default function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-2xl font-extrabold text-white">
        {site.name[0]}
      </span>
      <span className="text-xl font-bold tracking-tight">{site.name}</span>
    </span>
  );
}
