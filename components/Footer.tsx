import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-gray-300 p-6 pb-24 text-center text-sm">
      <p>
        {site.name} · {site.address} · {site.phone}
      </p>
      <a href="/privacy" className="underline">
        Privacy
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 rounded-full bg-green-700 px-5 py-3 font-semibold text-white shadow-lg"
      >
        WhatsApp Us
      </a>
    </footer>
  );
}
