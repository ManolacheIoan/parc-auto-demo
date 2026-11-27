"use client";
import { m } from "framer-motion";
import { pasi } from "@/content/site";
import { T } from "./T";

/** Timeline „Cum cumperi”: un drum care se desenează la scroll, cu 4 opriri. */
export function Steps() {
  return (
    <m.ol className="relative mt-12 grid gap-8 lg:grid-cols-4 lg:gap-6" initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -15% 0px" }}>
      <m.span aria-hidden="true" className="road absolute top-6 right-[12%] left-[12%] hidden h-[2px] origin-left lg:block"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1.4, ease: [0.22, 0.8, 0.24, 1] }} />
      <m.span aria-hidden="true" className="absolute top-6 bottom-6 left-6 w-[2px] origin-top bg-[linear-gradient(180deg,#2b59ff_0_60%,transparent_60%)] bg-[length:2px_22px] lg:hidden"
        variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }} transition={{ duration: 1.4, ease: [0.22, 0.8, 0.24, 1] }} />
      {pasi.map((p, i) => (
        <m.li key={p.titlu} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.6, delay: 0.25 + i * 0.18 }}>
          <span className="num relative z-[1] grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-cobalt bg-white font-display text-lg font-bold text-cobalt">{i + 1}</span>
          <div>
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] lg:mt-5">{p.titlu}</h3>
            <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted"><T>{p.text}</T></p>
          </div>
        </m.li>
      ))}
    </m.ol>
  );
}
