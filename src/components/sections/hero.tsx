import Image from "next/image";
import { site } from "@/content/site";
import { ArrowRightIcon } from "@/components/ui/icons";
import { btnPrimary, btnSecondary } from "@/components/ui/button-styles";
import { WaButton } from "@/components/ui/wa-button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const marqueeText =
  "M2R GARAGE ✦ MEKANIK RASA-RASA ✦ MENERIMA SEGALA RASA-RASA MOTOR ANDA ✦ ";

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
              Bengkel Motor
              <br />
              <span className="text-magenta">di Purwokerto Timur</span>
            </h1>
            <p className="mt-4 font-display text-base font-semibold text-white sm:text-lg">
              {site.slogan}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
              M2R Garage melayani servis rutin, ganti oli, tune up, servis CVT,
              rem, dan kelistrikan di Arcawinangun. Biaya dikonfirmasi sebelum
              pengerjaan.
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
    </section>
  );
}
