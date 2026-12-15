"use client";

import Image from "next/image";
import { m } from "motion/react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/content/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <m.header
      data-reveal=""
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={512}
            height={512}
            priority
            sizes="48px"
            className="h-10 w-10 object-contain transition-[scale] duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <span className="leading-none">
            <span className="block font-display text-lg font-bold italic tracking-wide text-white sm:text-xl">
              M2R <span className="text-magenta">GARAGE</span>
            </span>
            <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.26em] text-fog sm:text-[10px]">
              Mekanik Rasa-Rasa
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-xs font-bold uppercase tracking-[0.14em] text-fog transition hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition hover:border-magenta/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta lg:hidden"
        >
          {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>

      {open ? (
        <m.div
          data-reveal=""
          id="menu-mobile"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="flex max-h-[calc(100dvh-4rem)] min-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-white/10 bg-ink px-4 pb-8 pt-3 sm:max-h-[calc(100dvh-5rem)] sm:min-h-[calc(100dvh-5rem)] lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Navigasi seluler">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-white/5 hover:text-magenta"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <p className="px-2 font-display text-[10px] font-bold uppercase tracking-[0.24em] text-fog/80">
              Hubungi Kami
            </p>
            <a
              href={`tel:+${site.whatsapp.number}`}
              className="mt-2 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-fog transition hover:text-magenta"
            >
              <PhoneIcon className="size-4 text-magenta" />
              {site.whatsapp.display}
            </a>
          </div>
        </m.div>
      ) : null}
    </m.header>
  );
}
