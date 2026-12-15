import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Header() {
  return (
    <header className="border-b border-gray-300">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 p-4">
        <Link href="/" className="mr-auto text-2xl font-bold text-blue-600">
          {site.name}
        </Link>
        {links.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <Link
          href="/book"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Book Now
        </Link>
      </nav>
    </header>
  );
}
