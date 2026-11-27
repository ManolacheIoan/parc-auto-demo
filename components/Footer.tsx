import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { nav } from "@/content/nav";
import { T } from "./T";

export function Footer() {
  return (
    <footer className="on-dark bg-grafit pb-24 text-argint lg:pb-0">
      <div className="road h-[2px] w-full opacity-60" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed">Parc auto în Tecuci: mașini rulate verificate, finanțare, buy-back și acte. Clienți din tot județul Galați.</p>
          <p className="mt-5 inline-block rounded-lg border border-white/15 px-3 py-2 text-[13px] text-white/80">Site demonstrativ realizat de Manotek. Firma și datele sunt fictive.</p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">Pagini</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {nav.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">Program</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {site.program.map((p) => <li key={p.zile} className="flex gap-2"><Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /><span><span className="text-white">{p.zile}</span> · {p.ore}</span></li>)}
            <li className="text-[13px]"><T>{`Program ${site.programNota}`}</T></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            <li className="flex gap-2"><MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{site.adresa.afisat} (adresă fictivă)</li>
            <li><a className="flex gap-2 hover:text-white" href={site.telefon.href}><Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{site.telefon.afisat}</a></li>
            <li><a className="flex gap-2 hover:text-white" href={`mailto:${site.email}`}><Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 py-6 text-[13px] sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p><T>{`© 2026 ${site.legal.denumire} · CUI ${site.legal.cui} · Nr. Reg. Com. ${site.legal.regCom}`}</T></p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link className="hover:text-white" href="/confidentialitate/">Confidențialitate</Link></li>
            <li><Link className="hover:text-white" href="/cookies/">Cookies</Link></li>
            <li><a className="hover:text-white" href="https://anpc.ro" target="_blank" rel="noopener noreferrer">ANPC</a></li>
            <li><a className="hover:text-white" href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">SOL — soluționare online a litigiilor</a></li>
            <li>Realizat de Manotek</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
