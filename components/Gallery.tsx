"use client";
import { AnimatePresence, m, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Art } from "@/content/site";
import { BASE, img, srcSet } from "@/lib";
import { CarArt } from "./CarArt";

export type Shot = { name: string | null; alt: string };

function Slide({ s, art, sizes, priority }: { s: Shot; art: Art; sizes: string; priority?: boolean }) {
  if (!s.name) return <CarArt art={art} label={s.alt} className="h-full w-full" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={img(s.name)} srcSet={srcSet(s.name)} sizes={sizes} alt={s.alt} width={2000} height={1333} draggable={false}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="h-full w-full object-cover select-none" />
  );
}

/** Galerie: poză mare cu swipe, miniaturi, lightbox cu tastatură (săgeți, Esc) și swipe. */
export function Gallery({ shots, art }: { shots: Shot[]; art: Art }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const n = shots.length;
  const go = useCallback((d: number) => { setDir(d); setI((x) => (x + d + n) % n); }, [n]);
  const onDrag = (_: unknown, p: PanInfo) => { if (p.offset.x < -60 || p.velocity.x < -400) go(1); else if (p.offset.x > 60 || p.velocity.x > 400) go(-1); };

  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, go]);

  const variants = { enter: (d: number) => ({ x: `${d * 8}%`, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: `${d * -8}%`, opacity: 0 }) };

  return (
    <div>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-grafit">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.div key={i} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}
            drag={n > 1 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25} onDragEnd={onDrag} className="absolute inset-0 cursor-grab active:cursor-grabbing">
            <Slide s={shots[i]} art={art} sizes="(min-width: 1024px) 60vw, 100vw" priority={i === 0} />
          </m.div>
        </AnimatePresence>
        <span className="photo-badge">Foto stock orientativă · exemplu</span>
        {n > 1 && (<>
          <button type="button" onClick={() => go(-1)} aria-label="Poza anterioară" className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white"><ChevronLeft aria-hidden="true" className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Poza următoare" className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white"><ChevronRight aria-hidden="true" className="h-5 w-5" /></button>
        </>)}
        <button ref={opener} type="button" onClick={() => setOpen(true)} className="absolute right-3 bottom-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-grafit/80 px-3.5 text-[13px] font-semibold text-white backdrop-blur transition hover:bg-grafit">
          <Expand aria-hidden="true" className="h-4 w-4" />Mărește<span className="num" aria-label={`, poza ${i + 1} din ${n}`}>· {i + 1}/{n}</span>
        </button>
      </div>

      <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="Miniaturi">
        {shots.map((s, k) => (
          <li key={k}>
            <button type="button" onClick={() => { setDir(k > i ? 1 : -1); setI(k); }} aria-label={`Arată poza ${k + 1}: ${s.alt}`} aria-current={k === i}
              className={`relative block aspect-[3/2] w-full overflow-hidden rounded-lg ring-2 transition ${k === i ? "ring-cobalt" : "opacity-70 ring-transparent hover:opacity-100"}`}>
              {s.name ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`${BASE}/images/${s.name}-240.webp`} alt="" width={240} height={160} loading="lazy" className="h-full w-full object-cover" />
              ) : <CarArt art={art} label="" className="h-full w-full [&_.photo-badge]:hidden" />}
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} aria-label="Galerie foto" onClose={() => { setOpen(false); opener.current?.focus(); }}
        className="m-0 h-full max-h-none w-full max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80">
        {open && (
          <figure className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3 sm:p-5">
              <figcaption className="num text-[14px] text-white/80">{i + 1} / {n} · {shots[i].alt}</figcaption>
              <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Închide galeria" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X aria-hidden="true" className="h-5 w-5" /></button>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <m.div key={i} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4 }}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.3} onDragEnd={onDrag} className="absolute inset-0 flex items-center justify-center px-2 sm:px-20">
                  <div className="aspect-[3/2] max-h-full w-full max-w-6xl overflow-hidden rounded-lg"><Slide s={shots[i]} art={art} sizes="100vw" priority /></div>
                </m.div>
              </AnimatePresence>
              <button type="button" onClick={() => go(-1)} aria-label="Poza anterioară" className="absolute top-1/2 left-3 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid"><ChevronLeft aria-hidden="true" className="h-6 w-6" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Poza următoare" className="absolute top-1/2 right-3 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid"><ChevronRight aria-hidden="true" className="h-6 w-6" /></button>
            </div>
            <p className="p-4 text-center text-[13px] text-white/60">Glisează sau folosește săgețile · Fotografii stock orientative, nu reprezintă mașina din anunț</p>
          </figure>
        )}
      </dialog>
    </div>
  );
}
