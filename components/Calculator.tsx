"use client";
import { useId, useState } from "react";
import { calculator } from "@/content/site";
import { euro, fmt, rata } from "@/lib";

/** Rată lunară ORIENTATIVĂ (anuitate). Dobânda e un exemplu editabil, nu o ofertă. */
export function Calculator({ pret }: { pret: number }) {
  const id = useId();
  const [avans, setAvans] = useState(Math.round((pret * calculator.avansProcent) / 100 / 100) * 100);
  const [luni, setLuni] = useState(calculator.luni);
  const [dob, setDob] = useState(calculator.dobanda);
  const a = Math.min(Math.max(avans, 0), pret);
  const r = rata(pret - a, Math.max(0, dob), luni);
  const total = r * luni + a;
  const pct = (a / pret) * 100;

  return (
    <div className="rounded-2xl border border-line bg-ceata/60 p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold tracking-[-0.02em]">Rată lunară orientativă</h2>
      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor={`${id}-a`} className="flex items-baseline justify-between text-[13px] font-semibold">Avans<span className="num font-display text-base">{euro(a)} <span className="text-muted">({Math.round(pct)}%)</span></span></label>
          <input id={`${id}-a`} type="range" className="range mt-3" min={0} max={Math.round(pret * 0.7 / 100) * 100} step={100} value={a}
            style={{ "--p": `${(a / (pret * 0.7)) * 100}%` } as React.CSSProperties} aria-valuetext={euro(a)} onChange={(e) => setAvans(Number(e.target.value))} />
        </div>
        <fieldset>
          <legend className="text-[13px] font-semibold">Perioadă</legend>
          <div className="mt-2 grid grid-cols-5 gap-1.5">
            {calculator.perioade.map((p) => (
              <button key={p} type="button" aria-pressed={luni === p} onClick={() => setLuni(p)}
                className={`num min-h-10 rounded-lg border text-[14px] font-semibold transition ${luni === p ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/40"}`}>{p} luni</button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${id}-d`} className="text-[13px] font-semibold">Dobândă anuală (%) <span className="tbd">exemplu</span></label>
          <input id={`${id}-d`} type="number" inputMode="decimal" min={0} max={30} step={0.1} value={dob} onChange={(e) => setDob(Number(e.target.value))} className="input num mt-1.5 !w-32" />
        </div>
      </div>
      <div aria-live="polite" className="mt-6 rounded-xl bg-grafit p-5 text-white">
        <p className="text-[13px] text-argint">Rată estimată</p>
        <p className="num font-display text-4xl font-bold tracking-[-0.03em]">{euro(r)}<span className="text-lg font-semibold text-argint"> / lună</span></p>
        <p className="num mt-2 text-[13px] text-argint">Finanțat {euro(pret - a)} · {luni} luni · total estimat {fmt(total)} €</p>
      </div>
      <p className="mt-3 text-[13px] leading-snug text-muted">Calcul orientativ, oferta reală vine de la firma de leasing. Nu include costuri de asigurare, comisioane sau DAE.</p>
    </div>
  );
}
