import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { btnSecondary } from "@/components/ui/button-styles";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  WrenchIcon,
} from "@/components/ui/icons";

const reasons = [
  {
    number: "01",
    title: "Garansi servis",
    description:
      "Kalau hasilnya belum beres, balik lagi. Kami cek ulang tanpa biaya jasa.",
    Icon: ShieldCheckIcon,
  },
  {
    number: "02",
    title: "Sparepart asli",
    description:
      "Part yang dipasang jelas asal-usulnya. Tidak ada part abal-abal yang bikin motor cepat rusak lagi.",
    Icon: BadgeCheckIcon,
  },
  {
    number: "03",
    title: "Mekanik berpengalaman",
    description:
      "Terbiasa menangani motor harian, matic, bebek, sampai motor modifikasi kesayangan.",
    Icon: WrenchIcon,
  },
  {
    number: "04",
    title: "Transparansi harga",
    description:
      "Estimasi biaya disampaikan sebelum dikerjakan. Tidak ada biaya kejutan saat ambil motor.",
    Icon: ReceiptIcon,
  },
];

export function Why() {
  return (
    <section
      id="kenapa"
      className="scroll-mt-24 border-y border-white/10 bg-ink-2 py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Kenapa M2R Garage"
            title={
              <>
                Bukan cuma servis,
                <br />
                <span className="text-magenta">tapi rasa aman.</span>
              </>
            }
            description={`Motor Anda ditangani seperti motor sendiri. Itu standar yang kami pegang di ${site.name}.`}
          />
          <Reveal delay={0.08}>
            <a href="#lokasi" className={`${btnSecondary} mt-8`}>
              Lihat lokasi bengkel
              <ArrowRightIcon className="size-4" />
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 rounded-xl border border-white/10 bg-ink p-5">
              <p className="text-sm leading-relaxed text-fog">
                &ldquo;{site.slogan}.&rdquo;
              </p>
              <p className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
                — {site.altName}
              </p>
            </div>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2">
          {reasons.map(({ number, title, description, Icon }) => (
            <StaggerItem
              key={number}
              as="article"
              className="rounded-xl border border-white/10 bg-ink p-6 transition-colors hover:border-white/25"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-lg border border-magenta/20 bg-magenta/10 text-magenta">
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-xl font-bold text-white/15">
                  {number}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">
                {description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
