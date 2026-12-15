import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { btnPrimary, btnSecondary } from "@/components/ui/button-styles";
import { WaButton } from "@/components/ui/wa-button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const marqueeText =
  "M2R GARAGE ✦ MEKANIK RASA-RASA ✦ MENERIMA SEGALA RASA-RASA MOTOR ANDA ✦ ";

const motorcycleBrands = [
  { name: "Yamaha", logo: "/images/brands/yamaha.svg" },
  { name: "Honda", logo: "/images/brands/honda.svg" },
  { name: "Vespa", logo: "/images/brands/vespa.svg" },
  { name: "Suzuki", logo: "/images/brands/suzuki.svg" },
  { name: "Kawasaki", logo: "/images/brands/kawasaki.svg" },
];

const brandSequence = Array.from({ length: 8 }, () => motorcycleBrands).flat();

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-magenta/[0.07] blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-24">
        <StaggerGroup onLoad stagger={0.09}>
          <StaggerItem>
            <h1 className="font-display text-4xl font-bold uppercase italic leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-6xl">
              Menerima segala
              <br />
              <span className="text-magenta">rasa-rasa</span>
              <br />
              motor Anda
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
              Servis rutin, ganti oli, tune up, CVT, rem, sampai kelistrikan.
              Mekanik berpengalaman, sparepart jelas, dan harga disepakati sebelum
              dikerjakan.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WaButton location="hero" className={btnPrimary}>
                Chat WhatsApp
              </WaButton>
              <a href="#layanan" className={btnSecondary}>
                Lihat Layanan
                <ArrowRightIcon className="size-4" />
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-8 text-sm text-fog">
              Garansi servis
              <span aria-hidden="true" className="mx-2 text-white/25">
                ·
              </span>
              Tanpa booking
              <span aria-hidden="true" className="mx-2 text-white/25">
                ·
              </span>
              Harga transparan
            </p>
          </StaggerItem>
        </StaggerGroup>

        <Reveal onLoad distance={16} scale={0.94} delay={0.12}>
          <div className="group relative mx-auto w-60 animate-float sm:w-72 lg:w-80">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-magenta/20 blur-3xl transition-colors duration-500 group-hover:bg-magenta/30"
            />
            <div className="hex-clip relative aspect-[0.92] bg-gradient-to-br from-magenta via-electric to-magenta p-[3px] drop-shadow-[0_0_35px_rgba(10,108,196,0.45)] transition-[scale,filter] duration-500 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_50px_rgba(240,124,255,0.5)]">
              <div className="hex-clip flex h-full w-full items-center justify-center bg-ink p-7 sm:p-9">
                <Image
                  src="/images/logo.png"
                  alt="Logo M2R Garage, mekanik rasa-rasa"
                  width={512}
                  height={512}
                  priority
                  sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 320px"
                  fetchPriority="high"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="relative overflow-hidden border-y border-white/10 bg-ink-2/50 py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="marquee flex w-max animate-marquee gap-10">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 gap-10">
              <span className="whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-fog/60">
                {marqueeText.repeat(3)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden border-b border-white/10 bg-ink-2/50 py-3">
        <div className="motion-safe:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="motorcycle-brand-track flex w-max motion-reduce:w-full">
            {[false, true].map((isCopy) => (
              <ul
                key={isCopy ? "copy" : "original"}
                aria-label="Merek motor"
                aria-hidden={isCopy || undefined}
                className={`flex shrink-0 items-center gap-x-5 px-2.5 sm:gap-x-7 sm:px-3.5 motion-safe:min-w-screen motion-safe:justify-between motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 ${isCopy ? "motion-reduce:hidden" : ""}`}
              >
                {brandSequence.map(({ name, logo }, index) => {
                  const isRepeat = index >= motorcycleBrands.length;

                  return (
                    <li
                      key={`${name}-${index}`}
                      aria-hidden={isRepeat || undefined}
                      className={`flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xs font-semibold uppercase tracking-wider text-fog sm:text-sm ${isRepeat ? "motion-reduce:hidden" : ""}`}
                    >
                      <Image
                        src={logo}
                        alt=""
                        width={38}
                        height={22}
                        loading="eager"
                        className="h-[22px] w-[38px] object-contain"
                      />
                      {name}
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
