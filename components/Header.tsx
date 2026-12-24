import Link from "next/link";
import { site } from "@/lib/site";
import Menu from "./Menu";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 p-4">
        <Link href="/" className="mr-auto">
          <Logo />
        </Link>
        <Menu />
      </nav>
    </header>
  );
}
