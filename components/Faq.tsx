import { Plus } from "lucide-react";
import { faq } from "@/content/site";
import { T } from "./T";

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {faq.map((f, i) => (
        <details key={f.q} className="group px-5 sm:px-6" name="faq">
          <summary id={`faq-${i}`} className="flex min-h-16 items-center justify-between gap-4 py-4 font-display text-[17px] font-semibold tracking-[-0.01em] sm:text-lg">
            {f.q}
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ceata transition duration-300 group-open:rotate-45 group-open:bg-cobalt group-open:text-white"><Plus className="h-4 w-4" /></span>
          </summary>
          <p className="max-w-2xl pb-5 text-[16px] leading-relaxed text-muted"><T>{f.a}</T></p>
        </details>
      ))}
    </div>
  );
}
