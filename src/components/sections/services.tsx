import { formatPrice, services, type ServiceIcon } from "@/content/services";
import { serviceWaMessage } from "@/lib/wa";
import { SectionHeading } from "@/components/ui/section-heading";
import { WaButton } from "@/components/ui/wa-button";
import { btnSmall } from "@/components/ui/button-styles";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import {
  BrakeIcon,
  CvtIcon,
  ElectricIcon,
  OilIcon,
  TuneIcon,
} from "@/components/ui/icons";

const iconMap: Record<ServiceIcon, typeof OilIcon> = {
  oil: OilIcon,
  tune: TuneIcon,
  cvt: CvtIcon,
  brake: BrakeIcon,
  electric: ElectricIcon,
};

export function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Layanan"
          title={
            <>
              Motor apa pun,
              <br />
              <span className="text-magenta">rasanya kami tangani.</span>
            </>
          }
          description="Dari servis harian sampai perbaikan yang bikin motor rewel. Harga di bawah adalah estimasi awal, konfirmasi tipe motor Anda via WhatsApp."
        />

        <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <StaggerItem key={service.slug} className="h-full">
                <article className="flex h-full flex-col rounded-xl border border-white/10 bg-ink-2 p-6 transition-colors duration-300 hover:border-white/25">
                  <span className="flex size-11 items-center justify-center rounded-lg border border-magenta/20 bg-magenta/10 text-magenta">
                    <Icon className="size-5" />
                  </span>

                  <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight text-white">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fog/70">
                        Mulai dari
                      </p>
                      <p className="font-display text-lg font-bold text-white">
                        {formatPrice(service.price)}
                      </p>
                    </div>
                    <WaButton
                      location={`layanan:${service.slug}`}
                      message={serviceWaMessage(service.name)}
                      ariaLabel={`Tanya layanan ${service.name} via WhatsApp`}
                      className={btnSmall}
                    >
                      Tanya
                    </WaButton>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-white/10 bg-ink-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-fog">
            Butuh servis besar, ganti ban, atau motor modifikasi? Ceritakan
            keluhannya, kami cek dulu.
          </p>
          <WaButton
            location="layanan:lainnya"
            message={serviceWaMessage("layanan lainnya")}
            className={`${btnSmall} shrink-0`}
          >
            Tanya via WhatsApp
          </WaButton>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-fog/80">
          * Harga estimasi dapat berubah tergantung tipe motor dan sparepart yang
          dipakai. Estimasi final disampaikan sebelum pengerjaan.
        </p>
      </div>
    </section>
  );
}
