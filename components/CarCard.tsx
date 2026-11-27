import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Masina } from "@/content/site";
import { carUrl, euro, fmt, titlu } from "@/lib";
import { Photo } from "./Photo";

export function Tags({ m }: { m: Masina }) {
  if (!m.etichete.length) return null;
  return (
    <div className="absolute top-3 left-3 z-[2] flex flex-wrap gap-1.5">
      {m.etichete.map((e) => (
        <span key={e} className={`rounded-md px-2 py-1 text-[12px] font-semibold ${e === "Preț redus" ? "bg-cobalt text-white" : "bg-white text-ink"}`}>{e}</span>
      ))}
    </div>
  );
}

export function CarCard({ m, priority = false }: { m: Masina; priority?: boolean }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgb(20_23_26/.45)]">
      <div className="card-img relative">
        <Photo name={m.foto} art={m.art} alt={`${titlu(m)} ${m.an}, ${m.culoare.toLowerCase()} (fotografie orientativă)`} className="aspect-[3/2]"
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 100vw" priority={priority} />
        <Tags m={m} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-tight font-bold tracking-[-0.02em]">
          <Link href={carUrl(m)} className="after:absolute after:inset-0 after:z-[3] after:content-[''] focus-visible:outline-none">{titlu(m)}</Link>
        </h3>
        <p className="mt-1 text-[14px] text-muted">{m.versiune}</p>
        <p className="num mt-3 flex flex-wrap gap-x-2 text-[14px] font-medium text-ink/80">
          <span>{m.an}</span><span aria-hidden="true">·</span><span>{fmt(m.km)} km</span><span aria-hidden="true">·</span><span>{m.combustibil}</span><span aria-hidden="true">·</span><span>{m.cutie}</span>
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            {m.pretVechi && <p className="num text-[13px] text-muted line-through" aria-label={`Preț anterior ${euro(m.pretVechi)}`}>{euro(m.pretVechi)}</p>}
            <p className="num font-display text-[1.9rem] leading-none font-bold tracking-[-0.03em]">{euro(m.pret)}</p>
            <p className="mt-1 text-[12px] text-muted">preț orientativ</p>
          </div>
          <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-ceata text-ink transition duration-300 group-hover:bg-cobalt group-hover:text-white">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
      {/* inelul de focus pentru tot cardul */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] rounded-2xl ring-cobalt ring-offset-2 group-has-[a:focus-visible]:ring-3" />
    </article>
  );
}
