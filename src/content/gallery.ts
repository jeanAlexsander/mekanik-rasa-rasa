/**
 * Slot galeri.
 *
 * Cara menambah foto:
 * 1. Simpan file portrait ke `public/images/galeri/` (format .jpg/.webp, ideal 1200×1500).
 * 2. Isi properti `src` dengan path-nya, contoh: "/images/galeri/servis-cvt-1.jpg".
 * 3. Untuk foto before/after, isi `before` dan `after` (boleh juga `src` sebagai fallback).
 *    Komponen galeri akan otomatis menampilkan slider geser.
 *
 * `ratio` mengatur tinggi kartu di masonry. Selama `src`/`before`/`after` kosong,
 * kartu placeholder netral akan tampil otomatis.
 */
export type GalleryRatio = "4/5" | "3/4";

export type GalleryItem = {
  id: string;
  caption: string;
  alt: string;
  /** Rasio portrait kartu. Default 4/5. */
  ratio?: GalleryRatio;
  src?: string;
  before?: string;
  after?: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "foto-1",
    caption: "Pengerjaan motor",
    alt: "Mekanik mengerjakan motor matik merah muda di M2R Garage",
    ratio: "3/4",
    src: "/images/foto1.jpeg",
  },
  {
    id: "foto-2",
    caption: "Pengerjaan motor sport",
    alt: "Mekanik mengerjakan motor sport hitam dengan sebagian bodi dilepas",
    ratio: "3/4",
    src: "/images/foto2.jpeg",
  },
  {
    id: "foto-3",
    caption: "Rangka motor saat pengerjaan",
    alt: "Tampak dekat rangka dan komponen motor saat panel bodinya dilepas",
    ratio: "3/4",
    src: "/images/foto3.jpeg",
  },
  {
    id: "foto-4",
    caption: "Pengecekan mesin motor",
    alt: "Mesin motor dengan alat ukur terpasang di area kerja bengkel",
    ratio: "3/4",
    src: "/images/foto4.jpeg",
  },
  {
    id: "foto-5",
    caption: "Servis CVT motor matik",
    alt: "Rumah CVT motor matik terbuka dengan v-belt dan pulley di lantai bengkel",
    ratio: "3/4",
    src: "/images/foto5.jpeg",
  },
  {
    id: "foto-6",
    caption: "Suasana bengkel M2R Garage",
    alt: "Beberapa motor matik dan peralatan servis di dalam M2R Garage",
    ratio: "3/4",
    src: "/images/foto6.jpeg",
  },
];
