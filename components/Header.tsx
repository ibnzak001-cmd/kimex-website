import Link from "next/link";
import { site } from "@/lib/site";
import Menu from "./Menu";

export default function Header() {
  return (
    <header className="border-b border-gray-300">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 p-4">
        <Link href="/" className="mr-auto text-2xl font-bold text-blue-600">
          {site.name}
        </Link>
        <Menu />
      </nav>
    </header>
  );
}
