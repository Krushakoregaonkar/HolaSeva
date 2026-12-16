import Link from "next/link";
import { Button, Card } from "@/components/ui";
import { SERVICES } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="rounded-3xl bg-linear-to-br from-green-950 to-green-700 px-6 py-14 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-5xl">Farm machinery, when your field needs it</h1>
        <p className="mt-3">Find, compare and book tractors, harvesters, sprayers and drones near your village.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="accent" href="/book">✨ Book with AI help</Button>
          <Button variant="accent" href="/providers">Browse providers</Button>
        </div>
      </section>
      <h2 className="mt-10 mb-4 text-2xl font-bold">Services</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {SERVICES.map((s) => (
          <Link key={s} href={`/providers?service=${encodeURIComponent(s)}`}>
            <Card className="h-full font-semibold hover:bg-green-50">{s}</Card>
          </Link>
        ))}
      </div>
    </>
  );
}
