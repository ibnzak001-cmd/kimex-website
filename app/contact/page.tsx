import { site } from "@/lib/site";

export default function Contact() {
  return (
    <main className="mx-auto max-w-2xl space-y-3 p-6">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p>{site.address}</p>
      <p>
        <a href={`tel:${site.phone}`} className="text-blue-600 underline">
          {site.phone}
        </a>
      </p>
      <p>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          className="text-blue-600 underline"
        >
          Chat on WhatsApp
        </a>
      </p>
    </main>
  );
}
