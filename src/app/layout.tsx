import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_INFO } from "@/data/site";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.domain),
  title: {
    default: `${SITE_INFO.name} – ${SITE_INFO.tagline}`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "Pragati Pratishthan has served tribal communities across Palghar District, Jawhar, and Mokhada since 1972 through inclusive education, clean tap water, watershed agriculture, solar microgrids, and youth skill development.",
  keywords: [
    "Pragati Pratishthan",
    "Palghar NGO",
    "Jawhar Hearing Impaired School",
    "Tribal Empowerment Maharashtra",
    "Mokhada Hostel",
    "CSR Partner NGO Maharashtra",
    "Water Management Jawhar",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_INFO.domain,
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} – ${SITE_INFO.tagline}`,
    description:
      "Striving towards collective integrated development in Palghar District since 1972 across education, clean water, sustainable agriculture, and vocational skills.",
    images: [
      {
        url: "/images/programs/hero-school.jpg",
        width: 1200,
        height: 630,
        alt: "Pragati Pratishthan Hearing Impaired School in Jawhar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} – ${SITE_INFO.tagline}`,
    description:
      "Serving tribal communities in Palghar District since 1972.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakarta.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
