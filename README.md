# Website M2R Garage

Website satu halaman untuk **M2R Garage — Mekanik Rasa-Rasa**, bengkel motor di Purwokerto. Dibangun sesuai `PRD-M2R-Garage.md`: mobile-first, CTA utama ke WhatsApp, SEO lokal, dan konten yang mudah diubah tanpa menyentuh komponen.

## Menjalankan

```bash
npm install
npm run dev
```

Buka <http://localhost:3000>.

Perintah lain:

```bash
npm run build   # build produksi
npm run start   # jalankan hasil build
npm run lint    # cek ESLint
```

## Mengubah konten

| Yang diubah | File |
| --- | --- |
| Nama, WhatsApp, alamat, jam buka, sosial media, link Maps | `src/content/site.ts` |
| Daftar layanan & estimasi harga | `src/content/services.ts` |
| Slot foto galeri | `src/content/gallery.ts` + `public/images/galeri/` |
| Testimoni | `src/content/testimonials.ts` |

> Bagian `TODO` di file konten masih memakai data contoh (harga layanan, jam buka, testimoni). Ganti sebelum situs dipublikasikan.

### Menambah foto galeri

1. Simpan foto ke `public/images/galeri/` (disarankan `.webp` atau `.jpg`, lebar ±1200px).
2. Buka `src/content/gallery.ts`, isi `src` pada item yang sesuai:
   ```ts
   {
     id: "ganti-oli",
     caption: "Ganti oli & servis rutin",
     alt: "Proses ganti oli motor di M2R Garage",
     src: "/images/galeri/ganti-oli-1.jpg",
   }
   ```
3. Untuk before/after, isi `before` dan `after`.

Selama `src` kosong, kotak placeholder "Foto segera hadir" akan tampil.

### Mengganti testimoni

Edit `src/content/testimonials.ts`, isi ulasan asli, lalu hapus `placeholder: true` agar label "Contoh ulasan" hilang.

### Logo

Logo asli ada di `public/images/logo-asli.jpeg`. Versi transparan dan ikon aplikasi dibuat dengan:

```bash
node scripts/make-logo.mjs
```

Menghasilkan `public/images/logo.png`, `src/app/icon.png`, dan `src/app/apple-icon.png`.

## Struktur

```
src/app          layout, halaman utama, metadata, sitemap, robots, OG image
src/components   navbar, footer, tombol WA melayang, section
src/content      data situs (mudah diubah)
src/lib          helper WhatsApp & JSON-LD
public/images    logo & foto galeri
scripts          pengolah logo
```

## Deploy ke Vercel

1. Push repo ke GitHub.
2. Import repo di Vercel — framework terdeteksi otomatis (Next.js).
3. Set environment variable `NEXT_PUBLIC_SITE_URL` ke domain final, contoh `https://m2rgarage.com`.
4. Deploy. HTTPS aktif otomatis.

## Checklist setelah rilis

- [ ] Ganti harga layanan dengan harga asli.
- [ ] Isi jam buka asli dan cek ulang halaman Lokasi.
- [ ] Unggah foto galeri asli.
- [ ] Ganti testimoni contoh dengan ulasan pelanggan asli.
- [ ] Set `NEXT_PUBLIC_SITE_URL` ke domain final.
- [ ] Daftarkan situs di Google Search Console.
- [ ] Buat/perbarui Google Business Profile (alamat, jam, foto, tautan website).
- [ ] Uji hasil schema `AutoRepair` di Rich Results Test.
- [ ] Cek Lighthouse mobile (target performa & aksesibilitas tinggi).
- [ ] Aktifkan Vercel Analytics dan pantau event `wa_click`.

## Fase 2 (belum termasuk)

- Cek status servis berdasarkan plat nomor (butuh database + admin).
- Pengingat servis berkala via WhatsApp.
