"use client";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";
/** Framer Motion încărcat „lazy”; reducedMotion="user" respectă prefers-reduced-motion în tot site-ul. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
