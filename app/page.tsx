import { preload } from "react-dom";
import { img, srcSet } from "@/lib";
import { Clock, ExternalLink, Mail, MapPin, Phone, Star } from "lucide-react";
import { deCe, servicii, site } from "@/content/site";
import { Hero } from "@/components/Hero";
import { Stock } from "@/components/Stock";
import { Heading, wrap } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Steps } from "@/components/Steps";
import { Faq } from "@/components/Faq";
import { Form, type Field } from "@/components/Form";
import { MapEmbed } from "@/components/MapEmbed";
import { Photo } from "@/components/Photo";
import { T } from "@/components/T";

const vindeFields: Field[] = [
  { name: "marca", label: "Marcă", required: true, placeholder: "ex. Volkswagen" },
  { name: "model", label: "Model", required: true, placeholder: "ex. Passat" },
  { name: "an", label: "An fabricație", type: "number", required: true, min: 1990, max: 2026, inputMode: "numeric", placeholder: "ex. 2016" },
  { name: "km", label: "Kilometraj", type: "number", required: true, min: 0, max: 1000000, inputMode: "numeric", placeholder: "ex. 180000" },
  { name: "stare", label: "Stare", type: "select", required: true, options: ["Foarte bună", "Bună", "Are nevoie de reparații", "Avariată"] },
  { name: "telefon", label: "Telefon", type: "tel", required: true, autoComplete: "tel", inputMode: "tel", placeholder: "07xx xxx xxx" },
  { name: "detalii", label: "Detalii (opțional)", type: "textarea", full: true, placeholder: "Dotări, istoric service, ce știi despre mașină" },
];

export default function Home() {
  preload(img("hero"), { as: "image", imageSrcSet: srcSet("hero"), imageSizes: "100vw", fetchPriority: "high" });
  return (
    <>
      <Hero />

      <section id="stoc" aria-labelledby="stoc-t" className="scroll-mt-16 py-20 sm:py-24">
        <div className={wrap}>
          <Heading id="stoc-t" eyebrow="Stoc" title="Mașinile din parc" intro="Toate mașinile sunt exemple pentru acest site demonstrativ. Prețurile sunt orientative, pentru piața din România." />
          <Stock />
        </div>
      </section>

      <section id="de-ce-noi" aria-labelledby="dece-t" className="on-dark relative overflow-hidden bg-grafit py-20 sm:py-24">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className={`${wrap} relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center`}>
          <div>
            <Heading id="dece-t" dark eyebrow="De ce noi" title="Știi exact ce cumperi" intro="Fără promisiuni mari. Îți arătăm ce am verificat la fiecare mașină și te lăsăm să verifici și tu." />
            <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {deCe.map((d, i) => (
                <Reveal as="li" key={d.titlu} delay={i * 0.08}>
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-cobalt text-white"><Icon name={d.icon} /></span>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-white">{d.titlu}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-argint">{d.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="relative" y={40}>
            <Photo name="parcare" alt="Parcare cu multe autoturisme, văzută de sus" sizes="(min-width: 1024px) 50vw, 100vw" className="[&>.photo-badge]:!top-3 [&>.photo-badge]:!bottom-auto aspect-[4/5] rounded-[1.5rem] sm:aspect-[4/3] lg:aspect-[4/5]" />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-5 text-ink shadow-xl sm:left-8">
              <p className="text-[13px] font-semibold text-muted">Verificare înainte de vânzare</p>
              <p className="mt-1 font-display text-lg font-bold">Diagnoză · Elevator · Test pe drum</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="servicii" aria-labelledby="serv-t" className="bg-ceata py-20 sm:py-24">
        <div className={wrap}>
          <Heading id="serv-t" eyebrow="Servicii" title="Tot ce ține de mașină, într-un singur loc" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {servicii.map((s, i) => (
              <Reveal as="li" id={s.id} key={s.id} delay={i * 0.06} className={`group flex h-full flex-col ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} rounded-2xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_20px_40px_-28px_rgb(20_23_26/.5)] sm:p-7`}>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ceata text-cobalt transition group-hover:bg-cobalt group-hover:text-white"><Icon name={s.icon} /></span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em]">{s.titlu}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted"><T>{s.text}</T></p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="cum-cumperi" aria-labelledby="cum-t" className="py-20 sm:py-24">
        <div className={wrap}>
          <Heading id="cum-t" eyebrow="Cum cumperi" title="Patru pași până pleci acasă" />
          <Steps />
        </div>
      </section>

      <section id="vinde" aria-labelledby="vinde-t" className="px-3 sm:px-5">
        <div className="on-dark relative overflow-hidden rounded-[1.75rem] bg-grafit py-16 sm:py-20">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <div className={`${wrap} relative grid gap-10 lg:grid-cols-[.9fr_1.1fr]`}>
            <div>
              <Heading id="vinde-t" dark eyebrow="Vinde-ne mașina ta" title="Preluăm mașina ta, cu plata pe loc sau la schimb"
                intro="Completează datele de bază și te sunăm cu o primă estimare. Prețul final îl stabilim după ce vedem mașina." />
              <ul className="mt-8 space-y-3 text-[15px] text-argint">
                {["Evaluare gratuită, fără obligații", "Buy-back: valoarea se scade din prețul noii mașini", "Ne ocupăm noi de acte"].map((t) => (
                  <li key={t} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-[2px] w-4 shrink-0 bg-cobalt-l" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-5 sm:p-7">
              <Form fields={vindeFields} subject="Vinde-ne mașina ta (DriveLine demo)" waIntro="Bună ziua! Vreau să vând mașina:" submitLabel="Cere evaluarea" />
            </div>
          </div>
        </div>
      </section>

      <section id="recenzii" aria-labelledby="rec-t" className="py-20 sm:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <Heading id="rec-t" eyebrow="Recenzii" title="Ce spun clienții" intro="Recenziile reale se văd pe Google. Pe acest site demonstrativ nu afișăm citate inventate." />
            <Reveal className="mt-8 rounded-2xl border border-line p-6">
              <div className="flex items-center gap-4">
                <p className="num font-display text-5xl font-bold tracking-[-0.04em]">{site.google.nota}</p>
                <div>
                  <div className="flex gap-0.5 text-cobalt" aria-hidden="true">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="h-5 w-5 fill-current" />)}</div>
                  <p className="mt-1 text-[14px] text-muted">Nota pe Google <span className="tbd">exemplu</span></p>
                </div>
              </div>
              <p className="mt-4 text-[14px] text-muted"><T>{`Număr de recenzii: ${site.google.recenzii}`}</T></p>
              <a href={site.google.link} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-5">Vezi recenziile pe Google<ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
            </Reveal>
          </div>
          <div id="intrebari" className="scroll-mt-24">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Întrebări frecvente</h2>
            <div className="mt-6"><Faq /></div>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-t" className="bg-ceata py-20 sm:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.3fr]`}>
          <div>
            <Heading id="contact-t" eyebrow="Contact" title="Vino să vezi mașinile" intro="Te așteptăm în Tecuci, pe DN25. Sună înainte, ca mașina dorită să fie pregătită pentru test drive." />
            <ul className="mt-8 space-y-5 text-[16px]">
              <li className="flex gap-4"><MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" /><span><strong className="block font-semibold">Adresă</strong>{site.adresa.afisat} <span className="tbd">adresă fictivă</span></span></li>
              <li className="flex gap-4"><Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" /><span><strong className="block font-semibold">Telefon</strong><a className="underline-offset-4 hover:underline" href={site.telefon.href}>{site.telefon.afisat}</a> <span className="tbd">placeholder</span></span></li>
              <li className="flex gap-4"><Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" /><span><strong className="block font-semibold">E-mail</strong><a className="underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a></span></li>
              <li className="flex gap-4"><Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" /><span><strong className="block font-semibold">Program <span className="tbd">exemplu</span></strong>
                <span className="num block">{site.program.map((p) => <span key={p.zile} className="block">{p.zile}: {p.ore}</span>)}</span></span></li>
            </ul>
          </div>
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
