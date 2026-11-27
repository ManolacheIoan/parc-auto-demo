"use client";
import { LazyMotion, MotionConfig } from "framer-motion";
// Funcțiile de animație se încarcă asincron, după prima afișare (nu blochează încărcarea paginii).
const features = () => import("./motion-features").then((r) => r.default);
/** reducedMotion="user" respectă prefers-reduced-motion în tot site-ul. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
