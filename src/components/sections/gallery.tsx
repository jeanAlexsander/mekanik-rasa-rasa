"use client";

import Image from "next/image";
import { m } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, type GalleryItem } from "@/content/gallery";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { BeforeAfter } from "@/components/ui/before-after";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ImageIcon,
} from "@/components/ui/icons";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const IMAGE_SIZES = "(max-width: 1024px) 50vw, 33vw";

function isCompare(item: GalleryItem) {
  return Boolean(item.before && item.after);
}

function hasPhoto(item: GalleryItem) {
  return Boolean(item.src || isCompare(item));
}

function ratioClass(item: GalleryItem) {
  return item.ratio === "3/4" ? "aspect-[3/4]" : "aspect-[4/5]";
}

const singlePhotos = gallery.filter(
  (item) => Boolean(item.src) && !isCompare(item),
);

export function Gallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const activeIndex = activeId
    ? singlePhotos.findIndex((item) => item.id === activeId)
    : -1;
  const active = activeIndex >= 0 ? singlePhotos[activeIndex] : null;

  const showPrevious = useCallback(() => {
    if (singlePhotos.length < 2) return;
    setActiveId((current) => {
      const index = singlePhotos.findIndex((item) => item.id === current);
      if (index < 0) return current;
      return singlePhotos[(index - 1 + singlePhotos.length) % singlePhotos.length].id;
    });
  }, []);

  const showNext = useCallback(() => {
    if (singlePhotos.length < 2) return;
    setActiveId((current) => {
      const index = singlePhotos.findIndex((item) => item.id === current);
      if (index < 0) return current;
      return singlePhotos[(index + 1) % singlePhotos.length].id;
    });
  }, []);

  useEffect(() => {
    if (!active) return;

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [active, showNext, showPrevious]);

  return (
    <section id="galeri" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galeri"
          title={
            <>
              Hasil kerja,
              <br />
              <span className="text-magenta">bukan sekadar janji.</span>
            </>
          }
          description="Foto asli pengerjaan di M2R Garage — dari servis harian sampai perbaikan yang lebih serius."
        />

        <StaggerGroup className="mt-10 gap-x-4 columns-2 lg:columns-3">
          {gallery.map((item) => {
            const compare = isCompare(item);
            const photo = hasPhoto(item);

            return (
              <StaggerItem
                key={item.id}
                className="mb-4 break-inside-avoid"
              >
                <article className="group overflow-hidden rounded-xl border border-white/10 bg-ink-2 transition-colors duration-300 hover:border-white/25">
                  {compare ? (
                    <>
                      <BeforeAfter
                        before={item.before!}
                        after={item.after!}
                        alt={item.alt}
                        sizes={IMAGE_SIZES}
                      />
                      <div className="flex justify-end border-t border-white/5 px-4 py-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-fog/50">
                          Geser
                        </span>
                      </div>
                    </>
                  ) : photo ? (
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-label={`Perbesar foto: ${item.alt}`}
                      className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-magenta"
                    >
                      <div className={`relative w-full ${ratioClass(item)}`}>
                        <Image
                          src={item.src!}
                          alt={item.alt}
                          fill
                          sizes={IMAGE_SIZES}
                          className="object-cover transition-[scale,filter] duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
                        />
                      </div>
                    </button>
                  ) : (
                    <>
                      <div
                        className={`relative flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-ink-3 to-ink-2 ${ratioClass(item)}`}
                      >
                        <span className="flex size-11 items-center justify-center rounded-full border border-white/5 bg-white/[0.02] text-fog/35">
                          <ImageIcon className="size-5" />
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-fog/50">
                          Foto segera hadir
                        </span>
                      </div>
                      <div className="border-t border-white/5 px-4 py-3">
                        <p className="text-sm leading-snug text-white/90">
                          {item.caption}
                        </p>
                      </div>
                    </>
                  )}
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <p className="mt-6 text-sm leading-relaxed text-fog">
            Ingin lihat hasil terbaru? Cek{" "}
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-magenta transition-colors hover:text-white"
            >
              Instagram
            </a>{" "}
            kami, atau tanya langsung lewat WhatsApp.
          </p>
        </Reveal>
      </div>

      {active ? (
        <m.div
          data-reveal=""
          role="dialog"
          aria-modal="true"
          aria-label={`Foto: ${active.alt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 p-4 backdrop-blur sm:p-8"
          onClick={() => setActiveId(null)}
        >
          <div className="flex items-center gap-4">
            {singlePhotos.length > 1 ? (
              <p className="text-xs text-fog">
                {activeIndex + 1} / {singlePhotos.length}
              </p>
            ) : null}
            <button
              ref={closeRef}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActiveId(null);
              }}
              aria-label="Tutup foto"
              className="ml-auto inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-magenta/60 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <div
            className="relative mt-4 min-h-0 flex-1"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={active.src!}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {singlePhotos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-white backdrop-blur transition-colors hover:border-magenta/60 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta sm:left-4"
                >
                  <ChevronLeftIcon className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="absolute right-2 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-white backdrop-blur transition-colors hover:border-magenta/60 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta sm:right-4"
                >
                  <ChevronRightIcon className="size-5" />
                </button>
              </>
            ) : null}
          </div>
        </m.div>
      ) : null}
    </section>
  );
}
