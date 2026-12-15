"use client";

import Image from "next/image";
import { useState } from "react";
import { CompareIcon } from "@/components/ui/icons";

type BeforeAfterProps = {
  before: string;
  after: string;
  alt: string;
  sizes: string;
};

export function BeforeAfter({ before, after, alt, sizes }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-3">
      <Image
        src={after}
        alt={`Sesudah: ${alt}`}
        fill
        sizes={sizes}
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={before}
          alt={`Sebelum: ${alt}`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-ink/75 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
        Sebelum
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-ink/75 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
        Sesudah
      </span>

      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${position}%` }}
      >
        <div className="absolute inset-y-0 w-px -translate-x-1/2 bg-white/80" />
        <div className="absolute top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/80 text-white backdrop-blur transition-colors group-hover:border-magenta/70 group-hover:text-magenta">
          <CompareIcon className="size-4" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Geser untuk membandingkan sebelum dan sesudah: ${alt}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}
