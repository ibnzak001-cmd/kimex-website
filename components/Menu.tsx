"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Track", "/track"],
  ["Book Now", "/book"],
];

export default function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="rounded border px-3 py-1 sm:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      <div
        className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 sm:flex sm:w-auto sm:flex-row`}
      >
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={
              href === "/book"
                ? "rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow hover:bg-blue-500"
                : "py-2 hover:text-blue-600"
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}
