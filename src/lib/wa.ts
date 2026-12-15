import { site } from "@/content/site";

/** Membuat tautan WhatsApp dengan pesan awal terisi. */
export function waLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Pesan WhatsApp untuk layanan tertentu. */
export function serviceWaMessage(serviceName: string) {
  return `Halo M2R Garage, saya mau tanya layanan ${serviceName}. Motor saya: `;
}
