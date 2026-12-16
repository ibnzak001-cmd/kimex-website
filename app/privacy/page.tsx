import { site } from "@/lib/site";

export const metadata = { title: `Privacy | ${site.name}` };

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl space-y-3 p-6">
      <h1 className="text-3xl font-bold">Privacy</h1>
      <p>
        When you send a booking request, {site.name} collects your name, phone
        number, address and message so we can contact you and carry out the
        repair.
      </p>
      <p>
        We do not sell your details. We keep them only as long as needed to
        serve you.
      </p>
      <p>To ask us to delete your details, call {site.phone}.</p>
    </main>
  );
}
