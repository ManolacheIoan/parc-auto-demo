"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { site, wa } from "@/content/site";
import { Logo } from "./Logo";

import { nav } from "@/content/nav";

export function DemoBand() {
  return (
    <div className="bg-cobalt text-center text-[13px] font-semibold text-white">
      <p className="mx-auto max-w-[1320px] px-4 py-2">Site demonstrativ realizat de Manotek — firmă fictivă</p>
    </div>
  );
}

export function Header() {
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${small || open ? "border-line bg-white/92 backdrop-blur-md" : "border-transparent bg-white"}`}>
      <div className={`bar mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 transition-[height] duration-300 sm:px-8 ${small ? "h-16" : "h-[4.75rem]"}`}>
        <Link href="/" aria-label="DriveLine Auto — prima pagină" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="rounded-lg px-3 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-ceata hover:text-ink">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.telefon.href} className="btn btn-primary hidden !min-h-11 sm:inline-flex"><Phone aria-hidden="true" className="h-4 w-4" />{site.telefon.afisat}</a>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-line lg:hidden" aria-expanded={open} aria-controls="meniu-mobil"
            aria-label={open ? "Închide meniul" : "Deschide meniul"} onClick={() => setOpen((o) => !o)}>
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <nav id="meniu-mobil" aria-label="Meniu mobil" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <ul className="mx-auto max-w-[1320px] px-5 py-3 sm:px-8">
          {nav.map((n) => (
            <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-line/70 font-display text-lg font-semibold">{n.label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/** Bara fixă de jos pe mobil: Sună + WhatsApp. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 backdrop-blur-md lg:hidden" style={{ paddingBottom: "max(.625rem, env(safe-area-inset-bottom))" }}>
      <a href={site.telefon.href} className="btn btn-dark"><Phone aria-hidden="true" className="h-4 w-4" />Sună</a>
      <a href={wa("Bună ziua! Vă scriu de pe site-ul DriveLine Auto.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle aria-hidden="true" className="h-4 w-4" />WhatsApp</a>
    </div>
  );
}
