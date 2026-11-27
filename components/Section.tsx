import { Reveal } from "./Reveal";
export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] uppercase ${dark ? "text-cobalt-l" : "text-cobalt"}`}>
      <span aria-hidden="true" className="road inline-block h-[2px] w-10" />{children}
    </p>
  );
}
export function Heading({ eyebrow, title, intro, dark = false, id }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; dark?: boolean; id?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`mt-4 font-display text-[2.1rem] leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-5xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-argint" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}
export const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
