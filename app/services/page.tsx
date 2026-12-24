import ServiceGrid from "@/components/ServiceGrid";
import CtaBanner from "@/components/CtaBanner";

export default function Services() {
  return (
    <>
      <main className="mx-auto max-w-5xl p-6">
        <h1 className="mb-4 text-3xl font-bold">Services</h1>
        <ServiceGrid />
      </main>
      <CtaBanner />
    </>
  );
}
