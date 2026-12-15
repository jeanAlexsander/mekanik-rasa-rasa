"use client";

import { m } from "motion/react";
import type { ElementType, ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT_MARGIN = "-10% 0px -10% 0px";

type MotionTag = "div" | "article" | "figure" | "section" | "ul" | "li";

const tagMap = {
  div: m.div,
  article: m.article,
  figure: m.figure,
  section: m.section,
  ul: m.ul,
  li: m.li,
};

type BaseProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTag;
  delay?: number;
};

type RevealProps = BaseProps & {
  /** Animasi saat mount (untuk konten above the fold) alih-alih saat scroll. */
  onLoad?: boolean;
  /** Jarak gerak vertikal dalam piksel. */
  distance?: number;
  /** Skala awal opsional, misalnya 0.94 untuk logo. */
  scale?: number;
  once?: boolean;
};

/**
 * Fade-up sederhana saat elemen masuk viewport (atau saat load).
 * Hanya memakai opacity/transform agar tidak memicu layout shift.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  onLoad = false,
  distance = 18,
  scale,
  once = true,
}: RevealProps) {
  const Component = tagMap[as] as ElementType;

  const hidden = {
    opacity: 0,
    y: distance,
    ...(scale !== undefined ? { scale } : null),
  };
  const visible = {
    opacity: 1,
    y: 0,
    ...(scale !== undefined ? { scale: 1 } : null),
  };
  const transition = { duration: 0.65, delay, ease: EASE };

  if (onLoad) {
    return (
      <Component
        data-reveal=""
        className={className}
        initial={hidden}
        animate={visible}
        transition={transition}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      data-reveal=""
      className={className}
      initial={hidden}
      whileInView={visible}
      viewport={{ once, margin: VIEWPORT_MARGIN }}
      transition={transition}
    >
      {children}
    </Component>
  );
}

type StaggerGroupProps = BaseProps & {
  /** Animasi saat mount (untuk konten above the fold) alih-alih saat scroll. */
  onLoad?: boolean;
  /** Jeda antar anak dalam detik. */
  stagger?: number;
};

/** Wadah yang mengatur kemunculan anak-anaknya secara berurutan. */
export function StaggerGroup({
  children,
  className,
  as = "div",
  delay = 0,
  onLoad = false,
  stagger = 0.07,
}: StaggerGroupProps) {
  const Component = tagMap[as] as ElementType;

  const variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  if (onLoad) {
    return (
      <Component
        data-reveal=""
        className={className}
        initial="hidden"
        animate="visible"
        variants={variants}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      data-reveal=""
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: VIEWPORT_MARGIN }}
      variants={variants}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTag;
  distance?: number;
};

/** Anak dari StaggerGroup yang ikut animasi berurutan. */
export function StaggerItem({
  children,
  className,
  as = "div",
  distance = 18,
}: StaggerItemProps) {
  const Component = tagMap[as] as ElementType;

  const variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  };

  return (
    <Component data-reveal="" className={className} variants={variants}>
      {children}
    </Component>
  );
}
