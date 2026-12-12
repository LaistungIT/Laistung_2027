import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  DesktopCursorGlow,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { OFFICE_LOCATIONS, SITE_META } from "@/data/site";

const exo = localFont({
  src: "./fonts/exo-latin.woff2",
  variable: "--font-exo",
  weight: "400 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: {
    default: SITE_META.title,
    template: "%s | Laistung Solutions",
  },
  description: SITE_META.description,
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    url: SITE_META.url,
    siteName: SITE_META.brandName,
    images: [{ url: SITE_META.ogImage, width: 1200, height: 630, alt: "Laistung Solutions" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
    images: [SITE_META.ogImage],
  },
  icons: {
    icon: SITE_META.favicon,
  },
  alternates: {
    canonical: SITE_META.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_META.legalName,
    url: SITE_META.url,
    logo: `${SITE_META.url}${SITE_META.logoWhite}`,
    description: SITE_META.description,
    email: SITE_META.emails.info,
    telephone: SITE_META.primaryPhone,
    location: OFFICE_LOCATIONS.map((o) => ({
      "@type": "Place",
      name: o.entity,
      address: o.address,
      telephone: o.phone,
    })),
  };

  return (
    <html
      lang="en"
      className={`${exo.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-white selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ScrollProgressBar />
        <DesktopCursorGlow />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
