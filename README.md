# Website M2R Garage

Website satu halaman untuk **M2R Garage — Mekanik Rasa-Rasa**, bengkel motor di Purwokerto.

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
| Daftar layanan | `src/content/services.ts` |
| Slot foto galeri | `src/content/gallery.ts` + `public/images/galeri/` |
| Testimoni | `src/content/testimonials.ts` |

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

Edit `src/content/testimonials.ts` untuk memperbarui ringkasan ulasan Google Maps. Tautan profil bengkel ada di `site.maps.shortUrl` pada `src/content/site.ts`.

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
3. Di pengaturan Production, set `NEXT_PUBLIC_SITE_URL` ke `https://mekanik-rasa-rasa.vercel.app` atau domain resmi penggantinya. Kode memakai alamat Vercel tersebut jika variabel tidak disetel.
4. Deploy. HTTPS aktif otomatis.

## Checklist setelah rilis

- [ ] Cek ulang jam buka pada halaman Lokasi jika jadwal bengkel berubah.
- [ ] Unggah foto galeri asli.
- [ ] Set `NEXT_PUBLIC_SITE_URL` ke domain final.
- [ ] Verifikasi URL produksi di Google Search Console, kirim `sitemap.xml`, lalu gunakan Inspeksi URL untuk meminta pengindeksan beranda.
- [ ] Buat/perbarui Google Business Profile (alamat, jam, foto, tautan website).
- [ ] Uji hasil schema `AutoRepair` di Rich Results Test.
- [ ] Cek Lighthouse mobile (target performa & aksesibilitas tinggi).
- [ ] Aktifkan Vercel Analytics dan pantau event `wa_click`.

## Fase 2 (belum termasuk)

- Cek status servis berdasarkan plat nomor (butuh database + admin).
- Pengingat servis berkala via WhatsApp.
