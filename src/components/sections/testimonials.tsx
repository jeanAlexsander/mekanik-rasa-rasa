import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { btnSecondary } from "@/components/ui/button-styles";
import { ArrowUpRightIcon, StarIcon } from "@/components/ui/icons";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export function Testimonials() {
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
          description="Ringkasan dari beberapa ulasan pelanggan di Google Maps."
        />

        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map(({ title, summary }) => (
            <StaggerItem
              key={title}
              as="article"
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

              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">{summary}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-8 text-center">
          <a
            href={site.maps.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={btnSecondary}
          >
            Lihat semua ulasan di Google Maps
            <ArrowUpRightIcon className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
