import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/content/site";
import { localBusinessJsonLdString } from "@/lib/jsonld";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = `${site.name} — Bengkel Motor ${site.address.city}`;
const description = `${site.shortDescription} Alamat: ${site.address.street}, ${site.address.village}, ${site.address.district}. Chat WhatsApp ${site.whatsapp.display}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  keywords: [
    `bengkel motor ${site.address.city}`,
    "bengkel motor Purwokerto",
    "servis motor Purwokerto",
    "ganti oli Purwokerto",
    "servis CVT Purwokerto",
    "tune up motor Purwokerto",
    "M2R Garage",
    "Mekanik Rasa-Rasa",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "automotive",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${chakra.variable} ${inter.variable}`}>
      <body className="min-h-dvh overflow-x-clip bg-ink font-sans text-white antialiased">
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>[data-reveal]{opacity:1!important;transform:none!important}</style>",
          }}
        />
        <a href="#konten" className="skip-link">
          Lewati ke konten
        </a>
        <MotionProvider>{children}</MotionProvider>
        {process.env.VERCEL ? <Analytics /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: localBusinessJsonLdString() }}
        />
      </body>
    </html>
  );
}
