import { testimonials } from "@/content/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarIcon } from "@/components/ui/icons";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export function Testimonials() {
  const hasPlaceholder = testimonials.some((item) => item.placeholder);

  return (
    <section id="testimoni" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Testimoni"
          title={
            <>
              Kata mereka yang
              <br />
              <span className="text-magenta">sudah mampir.</span>
            </>
          }
          description="Pengalaman pelanggan adalah hasil kerja yang paling jujur."
        />

        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <StaggerItem
              key={`${item.name}-${index}`}
              as="figure"
              className="flex h-full flex-col rounded-xl border border-white/10 bg-ink-2 p-6 transition-colors hover:border-white/25"
            >
              <div
                className="flex gap-1 text-magenta"
                role="img"
                aria-label="5 dari 5 bintang"
              >
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <StarIcon key={starIndex} className="size-3.5" />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-fog">
                {item.quote}
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-display text-sm font-bold text-magenta">
                  {item.name.charAt(0)}
                </span>
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-wide text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-fog/70">{item.bike}</p>
                </div>
              </figcaption>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {hasPlaceholder ? (
          <p className="mt-8 text-center text-xs leading-relaxed text-fog/80">
            * Ulasan di atas masih contoh. Akan diperbarui dengan ulasan
            pelanggan asli M2R Garage.
          </p>
        ) : null}
      </div>
    </section>
  );
}
