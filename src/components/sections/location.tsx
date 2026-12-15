import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { ArrowUpRightIcon, ClockIcon, MapPinIcon } from "@/components/ui/icons";

export function Location() {
  return (
    <section
      id="lokasi"
      className="scroll-mt-24 border-t border-white/10 bg-ink-2 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Lokasi & Jam Buka"
          title={
            <>
              Mampir, motor
              <br />
              <span className="text-magenta">langsung dicek.</span>
            </>
          }
          description={`Bengkel kami ada di ${site.address.city}. Tanpa booking, datang langsung dan ceritakan keluhan motor Anda.`}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <StaggerGroup className="flex flex-col gap-4">
            <StaggerItem className="rounded-xl border border-white/10 bg-ink p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-magenta/20 bg-magenta/10 text-magenta">
                  <MapPinIcon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                    Alamat Bengkel
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fog">
                    {site.address.street}, {site.address.village},{" "}
                    {site.address.district}, {site.address.regency},{" "}
                    {site.address.province} {site.address.postalCode}
                  </p>
                  <a
                    href={site.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-magenta transition-colors hover:text-white"
                  >
                    Buka rute di Google Maps
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="rounded-xl border border-white/10 bg-ink p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-magenta/20 bg-magenta/10 text-magenta">
                  <ClockIcon className="size-5" />
                </span>
                <div className="w-full">
                  <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                    Jam Buka
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-fog">
                    {site.hours.map((entry) => (
                      <li
                        key={entry.label}
                        className="flex items-center justify-between gap-4 border-b border-white/5 pb-2 last:border-0 last:pb-0"
                      >
                        <span>{entry.label}</span>
                        <span className="font-medium text-white">{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-relaxed text-fog/80">
                    Jam dapat berubah pada hari libur. Konfirmasi via WhatsApp
                    sebelum datang.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>

          <Reveal
            delay={0.12}
            className="relative min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-ink sm:min-h-[420px] lg:min-h-full"
          >
            <iframe
              src={site.maps.embedUrl}
              title={`Peta lokasi ${site.name} di ${site.address.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full grayscale-[0.35] contrast-[1.05]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
