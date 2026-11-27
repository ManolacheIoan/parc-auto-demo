"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fmt } from "@/lib";

/** Contor animat (km, an, CP). Fără animație cu prefers-reduced-motion; valoarea reală e mereu în HTML. */
export function Counter({ value, from, grouping = true }: { value: number; from?: number; grouping?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const show = (n: number) => (grouping ? fmt(n) : String(Math.round(n)));
  const [txt, setTxt] = useState(show(value));
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(from ?? (grouping ? 0 : value - 12), value, { duration: 1.2, ease: [0.22, 0.8, 0.24, 1], onUpdate: (v) => setTxt(show(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);
  return <span ref={ref} className="num">{txt}</span>;
}
