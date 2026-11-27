"use client";
import { useId, useRef, useState } from "react";
import { Check, Info, MessageCircle, Send } from "lucide-react";
import { site, wa } from "@/content/site";

export type Field = {
  name: string; label: string; type?: "text" | "tel" | "number" | "date" | "select" | "textarea";
  options?: string[]; required?: boolean; placeholder?: string; full?: boolean; autoComplete?: string; min?: number; max?: number; inputMode?: "numeric" | "tel"; defaultValue?: string;
};

const PLACEHOLDER = site.formspree.includes("DE_COMPLETAT");

/**
 * Formular cu validare accesibilă. Trimite la Formspree; cât timp endpoint-ul e placeholder,
 * afișează un mesaj demo și oferă varianta WhatsApp, cu mesajul precompletat din câmpuri.
 */
export function Form({ fields, subject, waIntro, submitLabel, dark = false }: {
  fields: Field[]; subject: string; waIntro: string; submitLabel: string; dark?: boolean;
}) {
  const id = useId();
  const ref = useRef<HTMLFormElement>(null);
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "demo" | "ok" | "fail">("idle");
  const [waText, setWaText] = useState(waIntro);

  const values = () => Object.fromEntries(new FormData(ref.current!).entries()) as Record<string, string>;
  const message = (v: Record<string, string>) =>
    [waIntro, ...fields.filter((f) => v[f.name]?.trim()).map((f) => `${f.label}: ${v[f.name].trim()}`)].join("\n");

  function validate(v: Record<string, string>) {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const val = (v[f.name] ?? "").trim();
      if (f.required && !val) e[f.name] = `Completează: ${f.label.toLowerCase()}.`;
      else if (f.type === "tel" && val && val.replace(/\D/g, "").length < 10) e[f.name] = "Numărul de telefon pare incomplet (minim 10 cifre).";
      else if (f.type === "number" && val && ((f.min !== undefined && Number(val) < f.min) || (f.max !== undefined && Number(val) > f.max))) e[f.name] = `Valoare între ${f.min} și ${f.max}.`;
    }
    if (!v.acord) e.acord = "Bifează acordul pentru prelucrarea datelor.";
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const v = values();
    const e = validate(v);
    setErr(e);
    setWaText(message(v));
    const first = Object.keys(e)[0];
    if (first) { ref.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    if (PLACEHOLDER) { setState("demo"); return; }
    setState("sending");
    try {
      const r = await fetch(site.formspree, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(ref.current!) });
      setState(r.ok ? "ok" : "fail");
      if (r.ok) ref.current?.reset();
    } catch { setState("fail"); }
  }

  const lbl = dark ? "text-white" : "";
  return (
    <form ref={ref} onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="_subject" value={subject} />
      {fields.map((f) => {
        const fid = `${id}-${f.name}`, eid = `${fid}-err`;
        const common = { id: fid, name: f.name, className: "input", "aria-invalid": err[f.name] ? true : undefined, "aria-describedby": err[f.name] ? eid : undefined, required: f.required, autoComplete: f.autoComplete };
        return (
          <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
            <label htmlFor={fid} className={`mb-1.5 block text-[13px] font-semibold ${lbl}`}>{f.label}{f.required && <span aria-hidden="true" className="text-cobalt"> *</span>}</label>
            {f.type === "select" ? (
              <select {...common} defaultValue=""><option value="">Alege…</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={3} placeholder={f.placeholder} className="input min-h-24 py-3" />
            ) : (
              <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} defaultValue={f.defaultValue} inputMode={f.inputMode} min={f.min} max={f.max} />
            )}
            {err[f.name] && <p id={eid} className={`field-err ${dark ? "!text-[#ffb4ab]" : ""}`}>{err[f.name]}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <label className={`flex items-start gap-3 text-[14px] leading-snug ${dark ? "text-argint" : "text-muted"}`}>
          <input type="checkbox" name="acord" value="da" className="mt-0.5 h-5 w-5 shrink-0 accent-[#2b59ff]" aria-invalid={err.acord ? true : undefined} aria-describedby={err.acord ? `${id}-acord` : undefined} />
          <span>Sunt de acord ca datele să fie folosite doar pentru a fi contactat(ă) în legătură cu această cerere.</span>
        </label>
        {err.acord && <p id={`${id}-acord`} className={`field-err ${dark ? "!text-[#ffb4ab]" : ""}`}>{err.acord}</p>}
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={state === "sending"}><Send aria-hidden="true" className="h-4 w-4" />{state === "sending" ? "Se trimite…" : submitLabel}</button>
        <a href={wa(waText)} target="_blank" rel="noopener noreferrer" className="btn btn-wa" onClick={(e) => { if (!ref.current) return; e.preventDefault(); const t = message(values()); setWaText(t); window.open(wa(t), "_blank", "noopener,noreferrer"); }}>
          <MessageCircle aria-hidden="true" className="h-4 w-4" />Trimite pe WhatsApp
        </a>
      </div>
      <div aria-live="polite" className="sm:col-span-2">
        {state === "demo" && (
          <p className="note-demo flex gap-3 rounded-xl border border-cobalt/40 bg-cobalt/8 p-4 text-[14px] leading-snug">
            <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
            <span className={dark ? "text-white" : "text-ink"}>Formular demonstrativ: datele nu au fost trimise nicăieri (endpoint Formspree de completat). Pe site-ul real, cererea ajunge pe e-mailul firmei. Poți folosi butonul WhatsApp, care are mesajul deja completat.</span>
          </p>
        )}
        {state === "ok" && <p className="flex gap-2 font-semibold text-[#128c4a]"><Check aria-hidden="true" className="h-5 w-5" />Mulțumim! Te sunăm în cel mai scurt timp.</p>}
        {state === "fail" && <p className="field-err">Nu am putut trimite. Încearcă din nou sau sună-ne la {site.telefon.afisat}.</p>}
      </div>
    </form>
  );
}
