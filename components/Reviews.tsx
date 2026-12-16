import { site } from "@/lib/site";

export default function Reviews() {
  if (site.reviews.length === 0) return null;

  return (
    <section className="mx-auto max-w-5xl p-6">
      <h2 className="mb-4 text-2xl font-bold">What Customers Say</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {site.reviews.map((r) => (
          <figure
            key={r.name}
            className="rounded-xl border border-gray-300 p-5"
          >
            <blockquote>{r.text}</blockquote>
            <figcaption className="mt-3 font-semibold">{r.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
