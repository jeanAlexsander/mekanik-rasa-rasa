/**
 * TODO: ulasan di bawah masih contoh.
 * Ganti dengan ulasan pelanggan asli, lalu hapus `placeholder: true`
 * agar label "Contoh ulasan" hilang dari halaman.
 */
export type Testimonial = {
  name: string;
  bike: string;
  quote: string;
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Pelanggan M2R",
    bike: "Honda Vario 125",
    quote:
      "Servis CVT-nya cepat dan hasilnya kerasa banget, motor jadi halus lagi. Harganya juga jelas di awal.",
    placeholder: true,
  },
  {
    name: "Pelanggan M2R",
    bike: "Yamaha NMAX",
    quote:
      "Datang pagi buat ganti oli, langsung dikerjakan. Mekaniknya ramah dan kasih saran tanpa maksa.",
    placeholder: true,
  },
  {
    name: "Pelanggan M2R",
    bike: "Honda Beat",
    quote:
      "Motor sering mati lampu, ternyata masalah kelistrikan. Dicek sampai ketemu penyebabnya, sekarang aman.",
    placeholder: true,
  },
];
