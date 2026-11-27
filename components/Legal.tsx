import { legal } from "@/content/site";
import { T } from "./T";

export function Legal({ titlu, children }: { titlu: string; children: React.ReactNode }) {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-grafit pt-16 pb-12 text-white sm:pt-20">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="font-display text-5xl font-bold tracking-[-0.04em] sm:text-6xl">{titlu}</h1>
          <p className="mt-4 inline-block rounded-lg border border-cobalt-l/60 px-3 py-1.5 text-sm font-semibold text-cobalt-l">Text exemplu — de verificat de un specialist înainte de folosire</p>
        </div>
      </section>
      <article className="legal mx-auto max-w-3xl px-5 py-14 text-[16px] leading-relaxed text-muted sm:px-8">
        <p className="!mt-0 text-sm">Ultima actualizare: <T>{legal.actualizat}</T> · Operator: <T>{legal.operator}</T></p>
        {children}
      </article>
    </>
  );
}
