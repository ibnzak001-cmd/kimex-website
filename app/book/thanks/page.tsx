import Link from "next/link";
import { site } from "@/lib/site";

export default async function Thanks({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; service?: string }>;
}) {
  const { ref = "", service = "" } = await searchParams;
  const text = `Hello ${site.name}, I just booked ${service.slice(0, 60)} on your website. Ref: ${ref.slice(0, 10)}.`;

  return (
    <main className="mx-auto max-w-lg space-y-4 p-6 text-center">
      <h1 className="text-3xl font-bold">Request received</h1>
      <p>
        Your reference is <strong>{ref}</strong>. We will contact you shortly.
      </p>
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`}
        className="block rounded-lg bg-green-700 p-3 font-semibold text-white"
      >
        Send details on WhatsApp
      </a>
      <Link
        href={`/track?ref=${encodeURIComponent(ref)}`}
        className="block rounded-lg border border-blue-600 p-3 font-semibold text-blue-600"
      >
        Track your request
      </Link>
      <Link href="/" className="underline">
        Back to home
      </Link>
    </main>
  );
}
