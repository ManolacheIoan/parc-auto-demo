"use client";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { masini, type Masina, type Caroserie, type Combustibil, type Cutie } from "@/content/site";
import { euro, fmt } from "@/lib";
import { caroserii, marci } from "./Hero";
import { CarCard } from "./CarCard";

const STEP = 500;
const PMIN = Math.floor(Math.min(...masini.map((x) => x.pret)) / STEP) * STEP;
const PMAX = Math.ceil(Math.max(...masini.map((x) => x.pret)) / STEP) * STEP;
const ani = [...new Set(masini.map((x) => x.an))].sort((a, b) => b - a);
const kmOpt = [50000, 100000, 150000, 200000];
const combustibili: Combustibil[] = ["Benzină", "Diesel", "Hibrid", "Electric"];
const cutii: Cutie[] = ["Manuală", "Automată"];
const sorts = { noi: "Cele mai noi", "pret-asc": "Preț crescător", "pret-desc": "Preț descrescător", "an-desc": "An: cele mai noi modele", "km-asc": "Kilometraj: cel mai mic" } as const;
type Sort = keyof typeof sorts;

type F = { marca: string; pret: number; an: number; km: number; comb: Combustibil[]; cutie: Cutie | ""; car: Caroserie[]; sort: Sort };
const empty: F = { marca: "", pret: PMAX, an: 0, km: 0, comb: [], cutie: "", car: [], sort: "noi" };

function fromQuery(p: URLSearchParams | Record<string, string>): Partial<F> {
  const get = (k: string) => (p instanceof URLSearchParams ? p.get(k) : p[k]) ?? "";
  const out: Partial<F> = {};
  const marca = get("marca"); if (marci.includes(marca)) out.marca = marca;
  const b = Number(get("buget")); if (b > 0) out.pret = Math.min(PMAX, Math.max(PMIN, b));
  const c = get("caroserie") as Caroserie; if (caroserii.includes(c)) out.car = [c];
  return out;
}

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick}
      className={`min-h-10 rounded-full border px-3.5 text-[14px] font-medium transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/40"}`}>
      {children}
    </button>
  );
}

export function Stock() {
  const [f, setF] = useState<F>(empty);
  const [panel, setPanel] = useState(false);
  const set = (p: Partial<F>) => setF((o) => ({ ...o, ...p }));

  useEffect(() => {
    // filtre din URL (?marca=…&buget=…&caroserie=…) — sincronizare cu adresa, la montare
    const q = fromQuery(new URLSearchParams(location.search));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (Object.keys(q).length) setF({ ...empty, ...q });
    const on = (e: Event) => setF({ ...empty, ...fromQuery((e as CustomEvent<Record<string, string>>).detail) });
    window.addEventListener("stoc:filtre", on);
    return () => window.removeEventListener("stoc:filtre", on);
  }, []);

  useEffect(() => {
    if (!panel) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setPanel(false);
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [panel]);

  const list = useMemo(() => {
    const r = masini.filter((x) =>
      (!f.marca || x.marca === f.marca) && x.pret <= f.pret && (!f.an || x.an >= f.an) && (!f.km || x.km <= f.km) &&
      (!f.comb.length || f.comb.includes(x.combustibil)) && (!f.cutie || x.cutie === f.cutie) && (!f.car.length || f.car.includes(x.caroserie)));
    const s = {
      noi: (a: Masina, b: Masina) => b.adaugata.localeCompare(a.adaugata),
      "pret-asc": (a: Masina, b: Masina) => a.pret - b.pret,
      "pret-desc": (a: Masina, b: Masina) => b.pret - a.pret,
      "an-desc": (a: Masina, b: Masina) => b.an - a.an || a.km - b.km,
      "km-asc": (a: Masina, b: Masina) => a.km - b.km,
    }[f.sort];
    return [...r].sort(s);
  }, [f]);

  const active = (f.marca ? 1 : 0) + (f.pret < PMAX ? 1 : 0) + (f.an ? 1 : 0) + (f.km ? 1 : 0) + f.comb.length + (f.cutie ? 1 : 0) + f.car.length;
  const pct = ((f.pret - PMIN) / (PMAX - PMIN)) * 100;

  const filters = (
    <div className="space-y-6">
      <label className="field"><span>Marcă</span>
        <select className="input" value={f.marca} onChange={(e) => set({ marca: e.target.value })}>
          <option value="">Toate mărcile</option>{marci.map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <div>
        <label htmlFor="f-pret" className="flex items-baseline justify-between text-[13px] font-semibold">Preț maxim<span className="num font-display text-base">{f.pret >= PMAX ? "orice preț" : euro(f.pret)}</span></label>
        <input id="f-pret" type="range" className="range mt-3" min={PMIN} max={PMAX} step={STEP} value={f.pret} style={{ "--p": `${pct}%` } as React.CSSProperties}
          aria-valuetext={f.pret >= PMAX ? "orice preț" : `până la ${euro(f.pret)}`} onChange={(e) => set({ pret: Number(e.target.value) })} />
        <div className="num mt-1.5 flex justify-between text-[12px] text-muted"><span>{euro(PMIN)}</span><span>{euro(PMAX)}</span></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="field"><span>An minim</span>
          <select className="input" value={f.an} onChange={(e) => set({ an: Number(e.target.value) })}>
            <option value={0}>Oricare</option>{ani.map((a) => <option key={a} value={a}>din {a}</option>)}
          </select>
        </label>
        <label className="field"><span>Km maxim</span>
          <select className="input" value={f.km} onChange={(e) => set({ km: Number(e.target.value) })}>
            <option value={0}>Oricât</option>{kmOpt.map((k) => <option key={k} value={k}>sub {fmt(k)}</option>)}
          </select>
        </label>
      </div>
      <fieldset><legend className="text-[13px] font-semibold">Combustibil</legend>
        <div className="mt-2 flex flex-wrap gap-2">{combustibili.map((c) => <Chip key={c} on={f.comb.includes(c)} onClick={() => set({ comb: toggle(f.comb, c) })}>{c}</Chip>)}</div>
      </fieldset>
      <fieldset><legend className="text-[13px] font-semibold">Cutie de viteze</legend>
        <div className="mt-2 flex flex-wrap gap-2">{cutii.map((c) => <Chip key={c} on={f.cutie === c} onClick={() => set({ cutie: f.cutie === c ? "" : c })}>{c}</Chip>)}</div>
      </fieldset>
      <fieldset><legend className="text-[13px] font-semibold">Caroserie</legend>
        <div className="mt-2 flex flex-wrap gap-2">{caroserii.map((c) => <Chip key={c} on={f.car.includes(c)} onClick={() => set({ car: toggle(f.car, c) })}>{c}</Chip>)}</div>
      </fieldset>
      <button type="button" onClick={() => setF({ ...empty, sort: f.sort })} disabled={!active}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg pr-2 text-[14px] font-semibold text-cobalt disabled:text-muted/70"><RotateCcw aria-hidden="true" className="h-4 w-4" />Resetează filtrele</button>
    </div>
  );

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[290px_1fr] xl:gap-10">
      <aside aria-label="Filtre stoc" className="hidden lg:block">
        <div className="sticky top-24 rounded-2xl border border-line bg-white p-5">{filters}</div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] text-muted" aria-live="polite"><strong className="num font-display text-xl text-ink">{list.length}</strong> {list.length === 1 ? "mașină găsită" : "mașini găsite"}</p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-ghost !min-h-11 lg:hidden" aria-expanded={panel} aria-controls="filtre-mobil" onClick={() => setPanel(true)}>
              <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />Filtre{active ? <span className="num grid h-5 min-w-5 place-items-center rounded-full bg-cobalt px-1 text-[12px] text-white">{active}</span> : null}
            </button>
            <label className="sr-only" htmlFor="sort">Sortează</label>
            <select id="sort" className="input !min-h-11 !w-auto text-[15px]" value={f.sort} onChange={(e) => set({ sort: e.target.value as Sort })}>
              {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
        </div>

        <m.ul layout className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((x) => (
              <m.li key={x.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 0.8, 0.24, 1] }}>
                <CarCard m={x} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
        {!list.length && (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center">
            <p className="font-display text-xl font-semibold">Nicio mașină pentru filtrele alese</p>
            <p className="mt-2 text-muted">Lărgește bugetul sau scoate un filtru. Sau spune-ne ce cauți și te anunțăm când intră în stoc.</p>
            <button type="button" className="btn btn-dark mt-5" onClick={() => setF({ ...empty, sort: f.sort })}>Arată tot stocul</button>
          </div>
        )}
      </div>

      {/* panou filtre pe mobil */}
      <AnimatePresence>
        {panel && (
          <m.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Închide filtrele" className="absolute inset-0 bg-grafit/60" onClick={() => setPanel(false)} />
            <m.div id="filtre-mobil" role="dialog" aria-modal="true" aria-label="Filtre stoc" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}

              className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-8">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-display text-2xl font-bold">Filtre</p>
                <button type="button" autoFocus aria-label="Închide filtrele" className="grid h-11 w-11 place-items-center rounded-xl border border-line" onClick={() => setPanel(false)}><X aria-hidden="true" className="h-5 w-5" /></button>
              </div>
              {filters}
              <button type="button" className="btn btn-primary mt-6 w-full" onClick={() => setPanel(false)}>Vezi {list.length} {list.length === 1 ? "mașină" : "mașini"}</button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
