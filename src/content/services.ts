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
  icon: ServiceIcon;
  popular?: boolean;
};

export const services: Service[] = [
  {
    slug: "ganti-oli",
    name: "Ganti Oli",
    description:
      "Oli mesin dan oli gardan dengan pilihan oli sesuai tipe dan kebutuhan motor Anda.",
    icon: "oil",
    popular: true,
  },
  {
    slug: "tune-up",
    name: "Tune Up",
    description:
      "Setel ulang performa mesin, bersihkan injektor atau karburator, motor kembali responsif.",
    icon: "tune",
    popular: true,
  },
  {
    slug: "servis-cvt",
    name: "Servis CVT",
    description:
      "Cek roller, v-belt, dan kampas ganda. Motor matic kembali halus dan tidak bergetar.",
    icon: "cvt",
    popular: true,
  },
  {
    slug: "servis-rem",
    name: "Servis Rem",
    description:
      "Ganti kampas, bleed rem, dan pastikan pengereman pakem serta aman dipakai harian.",
    icon: "brake",
  },
  {
    slug: "kelistrikan",
    name: "Kelistrikan",
    description:
      "Aki, lampu, starter, dan kabel. Diagnosa kelistrikan supaya motor tidak mogok mendadak.",
    icon: "electric",
  },
];
