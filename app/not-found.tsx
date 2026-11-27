import type { Metadata } from "next";
import Link from "next/link";
import { CarArt } from "@/components/CarArt";

export const metadata: Metadata = { title: "Pagina nu există", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
      <div>
        <p className="num font-display text-7xl font-bold tracking-[-0.05em] text-cobalt">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em]">Drumul ăsta nu duce nicăieri</h1>
        <p className="mt-4 text-lg text-muted">Pagina nu există sau mașina a fost vândută și scoasă din stoc.</p>
        <Link href="/#stoc" className="btn btn-primary mt-8">Înapoi la stoc</Link>
      </div>
      <CarArt art="coupe" label="Ilustrație: siluetă de mașină" className="aspect-[3/2] rounded-2xl" />
    </section>
  );
}
