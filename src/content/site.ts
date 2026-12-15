/**
 * Data inti M2R Garage.
 * Bagian bertanda TODO perlu diganti dengan data asli dari pemilik bengkel.
 */
export const site = {
  name: "M2R Garage",
  altName: "Mekanik Rasa-Rasa",
  slogan: "Menerima segala rasa-rasa motor Anda",
  shortDescription:
    "Bengkel motor M2R Garage di Purwokerto. Servis rutin, ganti oli, tune up, servis CVT, rem, dan kelistrikan dengan harga transparan.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://m2rgarage.vercel.app",
  whatsapp: {
    number: "6282313522628",
    display: "+62 823-1352-2628",
    defaultMessage: "Halo M2R Garage, saya mau servis motor...",
  },
  address: {
    street: "Jl. Martadireja 1 No.99B",
    village: "Arcawinangun",
    district: "Kec. Purwokerto Timur",
    regency: "Kabupaten Banyumas",
    province: "Jawa Tengah",
    postalCode: "53111",
    city: "Purwokerto",
    country: "ID",
  },
  geo: {
    // Koordinat diambil dari tautan Google Maps bengkel.
    latitude: -7.4218807,
    longitude: 109.2568284,
  },
  maps: {
    shortUrl: "https://maps.app.goo.gl/unBZUM6cCsA3xxh29",
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent(
        "Jl. Martadireja 1 No.99B, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah 53111",
      ) +
      "&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(
        "Jl. Martadireja 1 No.99B, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah 53111",
      ),
  },
  // TODO: jam buka masih contoh. Sesuaikan dengan jam operasional asli.
  hours: [
    {
      label: "Senin – Sabtu",
      time: "08.00 – 20.00",
      opens: "08:00",
      closes: "20:00",
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
    },
    {
      label: "Minggu",
      time: "09.00 – 16.00",
      opens: "09:00",
      closes: "16:00",
      days: ["Sunday"],
    },
  ],
  social: {
    instagram: "https://www.instagram.com/mekanik_rasarasa",
    instagramLabel: "@mekanik_rasarasa",
    tiktok: "https://www.tiktok.com/@jeje_onic",
    tiktokLabel: "@M2RGarage",
  },
} as const;

export const fullAddress = [
  site.address.street,
  site.address.village,
  site.address.district,
  site.address.regency,
  `${site.address.province} ${site.address.postalCode}`,
].join(", ");

export const navLinks = [
  { href: "#layanan", label: "Layanan" },
  { href: "#kenapa", label: "Kenapa Kami" },
  { href: "#galeri", label: "Galeri" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#lokasi", label: "Lokasi" },
] as const;
