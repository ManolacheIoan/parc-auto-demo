"use client";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone, Search } from "lucide-react";
import { masini, site } from "@/content/site";
import { img, srcSet, fmt } from "@/lib";

export const marci = [...new Set(masini.map((x) => x.marca))].sort((a, b) => a.localeCompare(b, "ro"));
export const caroserii = [...new Set(masini.map((x) => x.caroserie))];
const bugete = [10000, 15000, 20000, 25000, 30000];

/** Trimite filtrele din căutarea rapidă către lista de stoc (aceeași pagină). */
export function sendFilters(f: Record<string, string>) {
  const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
  history.replaceState(null, "", `${location.pathname}${q ? "?" + q : ""}#stoc`);
  window.dispatchEvent(new CustomEvent("stoc:filtre", { detail: f }));
  document.getElementById("stoc")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    sendFilters({ marca: String(d.get("marca") ?? ""), buget: String(d.get("buget") ?? ""), caroserie: String(d.get("caroserie") ?? "") });
  }

  return (
    <section ref={ref} aria-labelledby="hero-titlu" className="relative px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="on-dark relative isolate overflow-hidden rounded-[1.75rem] bg-grafit">
        {/* poza: mașina intră discret în cadru, apoi parallax la scroll */}
        <m.div style={{ y }} className="absolute inset-0 -z-10">
          <m.div initial={{ x: "-7%", scale: 1.06 }} animate={{ x: "0%", scale: 1 }} transition={{ duration: 1.6, ease: [0.16, 0.84, 0.24, 1] }} className="h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("hero")} srcSet={srcSet("hero")} sizes="100vw" alt="SUV argintiu parcat lateral, în lumină de zi"
              width={2000} height={1325} fetchPriority="high" decoding="sync"
              className="h-full w-full object-cover object-[72%_60%] sm:object-[70%_62%]" />
          </m.div>
        </m.div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(18_20_23/.86)_0%,rgb(18_20_23/.55)_45%,rgb(18_20_23/.25)_70%,rgb(18_20_23/.85)_100%)] lg:bg-[linear-gradient(90deg,rgb(18_20_23/.92)_0%,rgb(18_20_23/.72)_35%,rgb(18_20_23/.1)_65%,rgb(18_20_23/.35)_100%)]" />
        <span className="photo-badge !bottom-auto !left-auto top-3 right-3">Foto stock · exemplu</span>

        <m.div style={{ y: textY }} className="mx-auto flex min-h-[38rem] max-w-[1320px] flex-col justify-between px-5 pt-14 pb-6 sm:min-h-[40rem] sm:px-10 sm:pt-20 lg:min-h-[44rem] lg:pt-24">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-cobalt-l uppercase">
              <span aria-hidden="true" className="road inline-block h-[2px] w-10" />Parc auto · Tecuci, jud. Galați
            </p>
            <h1 id="hero-titlu" className="mt-5 font-display text-[2.7rem] leading-[0.98] font-bold tracking-[-0.04em] text-balance text-white sm:text-6xl lg:text-[5.2rem]">
              Mașini rulate verificate, gata de drum
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80 sm:text-lg">
              {masini.length} mașini-exemplu în stoc, verificate tehnic, cu istoric și acte clare. Test drive, finanțare și buy-back pe loc.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#stoc" className="btn btn-primary">Vezi stocul<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
              <a href={site.telefon.href} className="btn btn-glass"><Phone aria-hidden="true" className="h-4 w-4" />Sună acum</a>
            </div>
          </div>

          <form onSubmit={submit} role="search" aria-label="Căutare rapidă în stoc"
            className="mt-12 grid gap-3 rounded-2xl bg-white p-3 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/.6)] sm:grid-cols-2 sm:p-4 lg:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="field"><span>Marcă</span>
              <select name="marca" className="input" defaultValue=""><option value="">Toate mărcile</option>{marci.map((x) => <option key={x}>{x}</option>)}</select>
            </label>
            <label className="field"><span>Buget maxim</span>
              <select name="buget" className="input" defaultValue=""><option value="">Orice buget</option>{bugete.map((b) => <option key={b} value={b}>până la {fmt(b)} €</option>)}</select>
            </label>
            <label className="field"><span>Caroserie</span>
              <select name="caroserie" className="input" defaultValue=""><option value="">Toate</option>{caroserii.map((x) => <option key={x}>{x}</option>)}</select>
            </label>
            <button type="submit" className="btn btn-dark self-end sm:col-span-2 lg:col-span-1 lg:!min-h-[2.9rem]"><Search aria-hidden="true" className="h-4 w-4" />Caută</button>
          </form>
        </m.div>
      </div>
    </section>
  );
}
