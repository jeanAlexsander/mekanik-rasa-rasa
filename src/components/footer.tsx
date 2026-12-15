import Image from "next/image";
import { navLinks, site } from "@/content/site";
import {
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  TiktokIcon,
} from "@/components/ui/icons";
import { btnPrimary, btnSecondary } from "@/components/ui/button-styles";
import { WaButton } from "@/components/ui/wa-button";
import { Reveal } from "@/components/motion/reveal";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-ink-2">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <Reveal className="rounded-2xl border border-white/10 bg-ink p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-magenta">
                Motor rewel?
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-tight text-white sm:text-3xl">
                Chat dulu, kami bantu cek.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-fog sm:text-base">
                Tanya keluhan, estimasi biaya, atau ketersediaan sparepart. Balasan
                langsung dari mekanik M2R Garage.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <WaButton location="footer-cta" className={`${btnPrimary} w-full sm:w-auto`}>
                Chat WhatsApp
              </WaButton>
              <a
                href={site.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnSecondary} w-full sm:w-auto`}
              >
                <MapPinIcon className="size-5" />
                Rute ke Bengkel
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#beranda" className="group inline-flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Logo M2R Garage"
                width={512}
                height={512}
                className="h-12 w-12 object-contain transition-[scale] duration-300 group-hover:scale-105"
              />
              <span className="font-display text-lg font-bold italic tracking-wide text-white">
                M2R <span className="text-magenta">GARAGE</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog">
              {site.slogan}. Bengkel motor di {site.address.city} dengan harga
              transparan dan mekanik berpengalaman.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram M2R Garage ${site.social.instagramLabel}`}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-fog transition-colors hover:border-magenta/60 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok M2R Garage ${site.social.tiktokLabel}`}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-fog transition-colors hover:border-magenta/60 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
              >
                <TiktokIcon className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-fog transition-colors hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-white">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-fog">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-fog/60" />
                <span>
                  {site.address.street}, {site.address.village}, {site.address.district}
                  , {site.address.regency}, {site.address.province}{" "}
                  {site.address.postalCode}
                </span>
              </li>
              <li>
                <a
                  href={`tel:+${site.whatsapp.number}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <PhoneIcon className="size-4 shrink-0 text-fog/60" />
                  {site.whatsapp.display}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-white">
              Jam Buka
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-fog">
              {site.hours.map((entry) => (
                <li key={entry.label} className="flex items-center gap-2.5">
                  <ClockIcon className="size-4 shrink-0 text-fog/60" />
                  <span>
                    {entry.label}: {entry.time}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-fog/70">
              Jam dapat berubah pada hari libur. Konfirmasi via WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-fog/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. Semua hak dilindungi.
          </p>
          <p className="font-display uppercase tracking-[0.2em] text-fog/80">
            {site.altName} · {site.address.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
