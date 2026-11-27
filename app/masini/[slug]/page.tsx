import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import { masini, site, wa, type Masina } from "@/content/site";
import { SITE_URL, carUrl, euro, fmt, img, og, srcSet, titlu } from "@/lib";
import { Gallery, type Shot } from "@/components/Gallery";
import { Calculator } from "@/components/Calculator";
import { Counter } from "@/components/Counter";
import { CarCard } from "@/components/CarCard";
import { Form, type Field } from "@/components/Form";
import { Reveal } from "@/components/Reveal";
import { T } from "@/components/T";
import { wrap } from "@/components/Section";

export const dynamicParams = false;
export function generateStaticParams() {
  return masini.map((m) => ({ slug: m.slug }));
}

const find = (slug: string) => masini.find((m) => m.slug === slug);
const name = (m: Masina) => `${titlu(m)} ${m.versiune}`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = find((await params).slug);
  if (!m) return {};
  const title = `${titlu(m)} ${m.an}, ${fmt(m.km)} km, ${euro(m.pret)}`;
  const description = `${name(m)}, ${m.an}, ${fmt(m.km)} km, ${m.combustibil.toLowerCase()}, cutie ${m.cutie.toLowerCase()}, ${m.cp} CP. Preț orientativ ${euro(m.pret)}. Parc auto DriveLine, Tecuci (site demonstrativ, mașină-exemplu).`;
  const image = m.foto ? `og/${m.foto}.jpg` : "og.jpg";
  return {
    title, description, alternates: { canonical: "./" },
    openGraph: og(title, description, "./", image, `${titlu(m)} — fotografie orientativă`),
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const testFields = (m: Masina): Field[] => [
  { name: "nume", label: "Nume", required: true, autoComplete: "name" },
  { name: "telefon", label: "Telefon", type: "tel", required: true, autoComplete: "tel", inputMode: "tel", placeholder: "07xx xxx xxx" },
  { name: "data", label: "Data preferată", type: "date", required: true },
  { name: "interval", label: "Interval", type: "select", required: true, options: ["9:00 – 11:00", "11:00 – 13:00", "13:00 – 15:00", "15:00 – 18:00"] },
  { name: "masina", label: "Mașina", full: true, defaultValue: `${name(m)}, ${m.an}` },
];

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const m = find((await params).slug);
  if (!m) notFound();
  const t = titlu(m);
  if (m.foto) preload(img(m.foto), { as: "image", imageSrcSet: srcSet(m.foto), imageSizes: "(min-width: 1024px) 60vw, 100vw", fetchPriority: "high" });
  const shots: Shot[] = [
    { name: m.foto, alt: `${t}, ${m.culoare.toLowerCase()}, exterior (fotografie orientativă)` },
    ...m.galerie.map((g) => ({ name: g, alt: { int1: "Interior: volan și bord", bord: "Bord și volan", volan: "Volan și instrumentele de bord", consola: "Consola centrală cu ecran", cutie: "Schimbătorul de viteze și consola", int2: "Scaune față din piele", far: "Detaliu far LED" }[g] ?? "Detaliu" })),
  ];
  const specs: [string, string][] = [
    ["Marcă", m.marca], ["Model", m.model], ["Versiune", m.versiune], ["An fabricație", String(m.an)], ["Kilometraj", `${fmt(m.km)} km`],
    ["Combustibil", m.combustibil], ["Cutie de viteze", m.cutie], ["Putere", `${m.cp} CP`],
    ...(m.capacitate ? [["Capacitate cilindrică", `${fmt(m.capacitate)} cm³`] as [string, string]] : []),
    ["Caroserie", m.caroserie], ["Culoare", m.culoare], ["Tracțiune", m.tractiune], ["Normă de poluare", m.norma],
    ["Număr de identificare (VIN)", "[se comunică la cerere]"],
  ];
  const waMsg = `Bună ziua! Mă interesează ${name(m)}, ${m.an}, ${fmt(m.km)} km, ${euro(m.pret)} (de pe site-ul DriveLine Auto): ${SITE_URL}${carUrl(m)}`;
  const similare = masini.filter((x) => x.slug !== m.slug).sort((a, b) => (a.caroserie === m.caroserie ? -1 : 0) - (b.caroserie === m.caroserie ? -1 : 0) || Math.abs(a.pret - m.pret) - Math.abs(b.pret - m.pret)).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Car", "Product"],
    name: `${name(m)} (${m.an})`,
    description: `${m.descriere.replace(/\s*\[[^\]]+\]/g, "")} Mașină-exemplu pe un site demonstrativ.`,
    brand: { "@type": "Brand", name: m.marca },
    model: m.model,
    vehicleModelDate: String(m.an),
    productionDate: String(m.an),
    bodyType: m.caroserie,
    color: m.culoare,
    fuelType: m.combustibil,
    vehicleTransmission: m.cutie,
    driveWheelConfiguration: m.tractiune,
    mileageFromOdometer: { "@type": "QuantitativeValue", value: m.km, unitCode: "KMT" },
    vehicleEngine: { "@type": "EngineSpecification", enginePower: { "@type": "QuantitativeValue", value: m.cp, unitText: "CP" }, ...(m.capacitate ? { engineDisplacement: { "@type": "QuantitativeValue", value: m.capacitate, unitCode: "CMQ" } } : {}) },
    itemCondition: "https://schema.org/UsedCondition",
    image: m.foto ? `${SITE_URL}/images/${m.foto}-1280.webp` : `${SITE_URL}/og.jpg`,
    url: `${SITE_URL}${carUrl(m)}`,
    offers: { "@type": "Offer", price: m.pret, priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `${SITE_URL}${carUrl(m)}`, seller: { "@type": "AutoDealer", name: site.nume } },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={`${wrap} pt-6 pb-16 sm:pt-8`}>
        <nav aria-label="Navigare" className="text-[14px] text-muted">
          <Link href="/#stoc" className="inline-flex min-h-10 items-center gap-2 font-semibold text-ink hover:text-cobalt"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Înapoi la stoc</Link>
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <Gallery shots={shots} art={m.art} />
          </div>

          <div>
            <div className="flex flex-wrap gap-1.5">
              {m.etichete.map((e) => <span key={e} className={`rounded-md px-2 py-1 text-[12px] font-semibold ${e === "Preț redus" ? "bg-cobalt text-white" : "bg-ceata text-ink"}`}>{e}</span>)}
              <span className="rounded-md border border-dashed border-muted/60 px-2 py-1 text-[12px] font-semibold text-muted">Mașină-exemplu</span>
            </div>
            <h1 className="mt-3 font-display text-4xl leading-[1.02] font-bold tracking-[-0.035em] sm:text-5xl">{t}</h1>
            <p className="mt-2 text-lg text-muted">{m.versiune}</p>

            <dl className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
              <div className="p-4"><dt className="text-[12px] font-semibold tracking-wide text-muted uppercase">An</dt><dd className="mt-1 font-display text-2xl font-bold"><Counter value={m.an} grouping={false} /></dd></div>
              <div className="p-4"><dt className="text-[12px] font-semibold tracking-wide text-muted uppercase">Km</dt><dd className="mt-1 font-display text-2xl font-bold"><Counter value={m.km} /></dd></div>
              <div className="p-4"><dt className="text-[12px] font-semibold tracking-wide text-muted uppercase">Putere</dt><dd className="mt-1 font-display text-2xl font-bold"><Counter value={m.cp} /> <span className="text-base">CP</span></dd></div>
            </dl>

            <div className="mt-6">
              {m.pretVechi && <p className="num text-muted line-through">{euro(m.pretVechi)}</p>}
              <p className="num font-display text-5xl font-bold tracking-[-0.04em] text-ink">{euro(m.pret)}</p>
              <p className="mt-1 text-[14px] text-muted">Preț orientativ, negociabil <span className="tbd">exemplu</span></p>
            </div>

            <div className="mt-6 grid gap-2.5">
              <a href={site.telefon.href} className="btn btn-dark"><Phone aria-hidden="true" className="h-4 w-4" />Sună: {site.telefon.afisat}</a>
              <a href={wa(waMsg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle aria-hidden="true" className="h-4 w-4" />WhatsApp despre această mașină</a>
              <a href="#test-drive" className="btn btn-primary">Programează test drive</a>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted"><T>{m.descriere}</T></p>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <div className="min-w-0 space-y-12">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Specificații</h2>
              <table className="mt-5 w-full overflow-hidden rounded-2xl text-left text-[15px]">
                <caption className="sr-only">Specificații {t}</caption>
                <tbody>
                  {specs.map(([k, v], i) => (
                    <tr key={k} className={i % 2 ? "bg-white" : "bg-ceata"}>
                      <th scope="row" className="w-1/2 px-4 py-3 font-medium text-muted">{k}</th>
                      <td className="num px-4 py-3 font-semibold"><T>{v}</T></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Dotări principale</h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-3">
                {([["Confort", m.dotari.confort], ["Siguranță", m.dotari.siguranta], ["Multimedia", m.dotari.multimedia]] as const).map(([h, list]) => (
                  <div key={h}>
                    <h3 className="border-b-2 border-cobalt pb-2 font-display text-lg font-semibold">{h}</h3>
                    <ul className="mt-3 space-y-2.5 text-[15px]">
                      {list.map((d) => <li key={d} className="flex gap-2.5"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" strokeWidth={2.5} />{d}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[13px] text-muted">Lista de dotări este un exemplu. Pe site-ul real se completează din fișa fiecărei mașini.</p>
            </Reveal>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Calculator rată">
            <Calculator pret={m.pret} />
          </aside>
        </div>

        <section id="test-drive" aria-labelledby="td-t" className="mt-16 scroll-mt-24 rounded-[1.75rem] bg-grafit p-5 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 id="td-t" className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">Programează test drive</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-argint">Alegi ziua și intervalul, iar noi te sunăm să confirmăm. Poți veni cu mecanicul tău sau putem merge la un service ales de tine.</p>
              <p className="mt-5 text-[14px] text-argint">Program: luni–vineri 9–18, sâmbătă 9–14 <span className="tbd">exemplu</span></p>
            </div>
            <div className="rounded-2xl bg-white p-5 sm:p-7">
              <Form fields={testFields(m)} subject={`Test drive: ${name(m)} (DriveLine demo)`} waIntro={`Bună ziua! Aș vrea un test drive pentru ${name(m)}, ${m.an}.`} submitLabel="Trimite cererea" />
            </div>
          </div>
        </section>

        <section aria-labelledby="sim-t" className="mt-20">
          <h2 id="sim-t" className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Mașini similare</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similare.map((x) => <li key={x.slug}><CarCard m={x} /></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
