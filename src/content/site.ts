/** Data inti M2R Garage. */
export const site = {
  name: "M2R Garage",
  altName: "Mekanik Rasa-Rasa",
  slogan: "Menerima segala rasa-rasa motor Anda",
  shortDescription:
    "M2R Garage adalah bengkel motor di Arcawinangun, Purwokerto Timur. Servis CVT, ganti oli, tune up, rem, dan kelistrikan. Tanya estimasi via WhatsApp.",
  url: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://mekanik-rasa-rasa.vercel.app",
  ).origin,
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
    shortUrl: "https://maps.app.goo.gl/D6XostALmyyr3h4x6",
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
  hours: [
    {
      label: "Senin – Sabtu",
      time: "10.00 – 20.00",
      opens: "10:00",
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
      time: "13.30 – 20.00",
      opens: "13:30",
      closes: "20:00",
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
