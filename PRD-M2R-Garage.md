# PRD: Website M2R Garage

Tanggal: 2026-12-10
Status: Draft

## 1. Latar belakang dan tujuan bisnis

M2R Garage ("Mekanik Rasa-Rasa") adalah bengkel motor dengan tagline "Menerima segala rasa-rasa motor Anda". Bengkel belum punya website, padahal calon pelanggan mencari bengkel lewat Google dan media sosial, lalu menghubungi lewat WhatsApp.

Tujuan website:

- Memperkenalkan M2R Garage dan layanannya dengan tampilan yang sesuai karakter logo.
- Mengarahkan pengunjung ke WhatsApp sebagai satu-satunya jalur kontak.
- Muncul di pencarian lokal ("bengkel motor [nama kota]").
- Membangun kepercayaan lewat foto asli, testimoni, dan transparansi harga.

Bukan tujuan MVP: booking online, jual sparepart/aksesori online, akun pelanggan.

## 2. Target pengguna

| Segmen | Kebutuhan utama |
| --- | --- |
| Pemilik motor harian | Servis rutin cepat, harga jelas, lokasi mudah ditemukan |
| Pengemudi ojol | Servis cepat agar motor tidak lama off, harga terjangkau |
| Komunitas/hobi modifikasi | Melihat hasil pengerjaan, gaya bengkel, dan portofolio |

Hampir semua pengunjung diperkirakan membuka website lewat HP.

## 3. Brand guideline

Diambil dari logo M2R Garage (gaya racing/sticker bomb, outline hitam tebal, biru elektrik, pink/magenta bertekstur).

**Palet warna**

| Peran | Warna | Kode |
| --- | --- | --- |
| Latar utama | Hitam/charcoal gelap | #0B0B0F |
| Aksen utama | Biru elektrik | #0A6CC4 |
| Aksen sekunder (CTA, highlight) | Pink/magenta | #F07CFF |
| Teks utama | Putih | #FFFFFF |
| Teks sekunder | Abu-abu muda | - |

**Tipografi**

- Heading: font miring/italic tebal bergaya racing (Orbitron, Russo One, atau Chakra Petch).
- Body: font bersih dan mudah dibaca (Inter atau Poppins).

**Nuansa visual**

- Bentuk heksagon dan garis diagonal dari logo sebagai pembatas antar section.
- Tekstur grunge tipis di latar hero.
- Foto asli bengkel dan mekanik, bukan stock photo.
- Gaya bahasa santai dan akrab, selaras dengan tagline.

## 4. Fitur: MVP dan fase berikutnya

### MVP

| Fitur | Keterangan |
| --- | --- |
| Tombol WhatsApp melayang | Tampil di semua halaman, membuka chat dengan pesan awal terisi |
| Hero | Logo, tagline, satu tombol utama "Chat WhatsApp" |
| Daftar layanan | Ganti oli, tune up, servis CVT, rem, kelistrikan, dll., dengan estimasi harga |
| Kenapa M2R Garage | Garansi servis, sparepart asli, mekanik berpengalaman, transparansi harga |
| Galeri | Foto before/after dan hasil pengerjaan |
| Testimoni | Ulasan pelanggan |
| Lokasi dan jam buka | Google Maps dan tombol rute |
| Footer | Kontak, Instagram/TikTok, WhatsApp |
| Mobile-first | Layout dirancang untuk HP lebih dulu |
| SEO lokal | Metadata, schema LocalBusiness, Google Business Profile |

Tidak ada booking online. Semua tombol ajakan (hero, layanan, footer) mengarah ke WhatsApp.

### Fase 2

- **Cek status servis**: pelanggan memasukkan plat nomor untuk melihat progres motornya. Membutuhkan database dan halaman admin sederhana.
- **Pengingat servis berkala** lewat WhatsApp.

## 5. Sitemap dan alur pengguna

**Sitemap MVP**

```
/                 Halaman utama (semua section di atas)
/layanan          Detail layanan dan estimasi harga (opsional, bisa tetap satu halaman)
/galeri           Galeri lengkap (opsional)
```

MVP bisa dimulai sebagai satu halaman (single page) dengan anchor per section. Halaman terpisah ditambahkan bila konten bertambah.

**Alur utama: kontak lewat WhatsApp**

1. Pengunjung membuka website (dari Google, Instagram, atau TikTok).
2. Pengunjung melihat layanan, galeri, dan testimoni.
3. Pengunjung menekan tombol "Chat WhatsApp".
4. WhatsApp terbuka dengan pesan awal terisi (misalnya sapaan, tipe motor, keluhan).
5. Pengunjung mengirim pesan, lalu admin bengkel membalas dan mengatur jadwal servis.

## 6. Kebutuhan non-fungsional

- **Performa**: halaman cepat dimuat di jaringan seluler; gambar dioptimasi dan memakai lazy loading.
- **Responsif**: mobile-first, diuji di layar HP kecil sampai desktop.
- **SEO lokal**: judul, deskripsi, Open Graph, schema LocalBusiness, sitemap.xml, robots.txt.
- **Aksesibilitas**: kontras teks cukup di atas latar gelap, ukuran tombol nyaman disentuh.
- **Keamanan**: HTTPS (otomatis dari Vercel); tidak ada data pelanggan yang disimpan di MVP.
- **Kemudahan ubah konten**: harga layanan, jam buka, dan galeri bisa diubah tanpa mengubah kode berlebihan.

## 7. Metrik keberhasilan

| Metrik | Cara ukur | Target |
| --- | --- | --- |
| Klik tombol WhatsApp | Event analytics | TBD |
| Jumlah chat masuk per bulan | Hitungan manual admin | TBD |
| Kunjungan dari pencarian lokal | Google Search Console | TBD |
| Waktu muat halaman (mobile) | Lighthouse / Vercel Speed Insights | TBD |

Target angka ditentukan bersama pemilik bengkel setelah ada data bulan pertama.

## 8. Timeline dan stack teknologi

**Stack**

| Lapisan | Pilihan |
| --- | --- |
| Framework | Next.js (App Router), TypeScript |
| Styling | Tailwind CSS |
| Font dan gambar | `next/font`, `next/image` |
| Hosting dan deploy | Vercel (deploy otomatis dari Git) |
| Analytics | Vercel Analytics, Google Search Console |
| Peta | Google Maps embed |
| Kontak | Link `wa.me` dengan pesan awal terisi |
| Konten | File di repo (JSON/MDX) untuk layanan, harga, dan testimoni |
| Fase 2 | Database (misalnya Postgres di Vercel/Neon) untuk status servis |

**Timeline usulan** (disesuaikan dengan ketersediaan desainer dan developer)

| Fase | Isi | Estimasi |
| --- | --- | --- |
| 1. Persiapan | Kumpulkan foto, daftar layanan dan harga, nomor WhatsApp, lokasi | 1 minggu |
| 2. Desain | Wireframe dan desain mobile + desktop | 1 minggu |
| 3. Pengembangan | Setup Next.js, bangun section, integrasi WhatsApp dan peta | 1-2 minggu |
| 4. Uji dan rilis | Uji di HP, SEO, domain, deploy ke Vercel, Google Business Profile | 1 minggu |
| 5. Fase 2 | Cek status servis dan pengingat servis | Setelah MVP berjalan |

## Pertanyaan terbuka

- [ ] Layanan apa saja yang ditawarkan, dan berapa estimasi harganya?
- [ ] Nomor WhatsApp dan isi pesan awal yang dipakai tombol kontak?
- [ ] Apakah ada rencana jual sparepart/aksesori online di kemudian hari?
- [ ] Lokasi bengkel dan target kota untuk SEO lokal?
- [ ] Domain apa yang akan dipakai (misalnya m2rgarage.com)?
- [ ] Siapa yang mengambil foto bengkel dan hasil pengerjaan?
