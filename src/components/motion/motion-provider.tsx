"use client";

import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Memuat fitur animasi motion secara lazy (domAnimation) supaya bundle tetap
 * kecil. `strict` memaksa pemakaian `m` dan mencegah import `motion` penuh.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
