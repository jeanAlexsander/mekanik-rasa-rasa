export type ServiceIcon =
  | "oil"
  | "tune"
  | "cvt"
  | "brake"
  | "electric";

export type Service = {
  slug: string;
  name: string;
  description: string;
  /** TODO: harga masih contoh. Ganti dengan estimasi harga asli bengkel. */
  price: number;
  icon: ServiceIcon;
  popular?: boolean;
};

export const services: Service[] = [
  {
    slug: "ganti-oli",
    name: "Ganti Oli",
    description:
      "Oli mesin dan oli gardan dengan pilihan oli sesuai tipe dan kebutuhan motor Anda.",
    price: 50000,
    icon: "oil",
    popular: true,
  },
  {
    slug: "tune-up",
    name: "Tune Up",
    description:
      "Setel ulang performa mesin, bersihkan injektor atau karburator, motor kembali responsif.",
    price: 75000,
    icon: "tune",
    popular: true,
  },
  {
    slug: "servis-cvt",
    name: "Servis CVT",
    description:
      "Cek roller, v-belt, dan kampas ganda. Motor matic kembali halus dan tidak bergetar.",
    price: 65000,
    icon: "cvt",
    popular: true,
  },
  {
    slug: "servis-rem",
    name: "Servis Rem",
    description:
      "Ganti kampas, bleed rem, dan pastikan pengereman pakem serta aman dipakai harian.",
    price: 40000,
    icon: "brake",
  },
  {
    slug: "kelistrikan",
    name: "Kelistrikan",
    description:
      "Aki, lampu, starter, dan kabel. Diagnosa kelistrikan supaya motor tidak mogok mendadak.",
    price: 40000,
    icon: "electric",
  },
];

export function formatPrice(price: number) {
  return `Rp ${price.toLocaleString("id-ID")}`;
}
