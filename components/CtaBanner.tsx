import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="px-6 pb-14">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 rounded-3xl bg-gradient-to-r from-blue-950 via-blue-700 to-blue-500 p-8 text-center text-white shadow-xl sm:flex-row sm:text-left">
        <div className="sm:mr-auto">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            AC or fridge down? We'll get it cooling again.
          </h2>
          <p className="mt-1 text-blue-100">
            Send a request in a minute. We confirm on WhatsApp.
          </p>
        </div>
        <Link
          href="/book"
          className="rounded-xl bg-accent-500 px-6 py-3 font-bold text-slate-950 shadow-lg transition hover:bg-accent-400"
        >
          Book a Repair
        </Link>
      </div>
    </section>
  );
}
