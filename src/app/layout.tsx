import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  Cormorant_Garamond,
  Space_Grotesk,
  IBM_Plex_Mono,
  Fraunces,
  Merriweather,
  Syne,
} from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const space = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-fraunces',
});

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-merriweather',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-syne',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sivilize-showcase.vercel.app'),
  title: {
    default: 'Sivilize Showcase | 28 Portofolio & Company Profile Bisnis | PT Sivilize Corp Indonesia',
    template: '%s | Sivilize Showcase',
  },
  description:
    'Arsip terpusat 28 portofolio website perusahaan & sistem operasional multi-halaman (50+ halaman aktif) lintas sektor bisnis nyata, dirancang oleh PT Sivilize Corp Indonesia (NIB 0207260103661).',
  icons: {
    icon: [
      { url: '/icon.png?v=20261221', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico?v=20261221', sizes: 'any' },
    ],
    apple: [{ url: '/icon.png?v=20261221', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico?v=20261221',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Sivilize Showcase | 28 Portofolio & Company Profile Lintas Industri',
    description:
      'Arsip karya rekayasa web multi-halaman PT Sivilize Corp Indonesia: Otomotif, Konstruksi Sipil, Perhotelan, Wisata Bahari, Klinik Medis, Firma Hukum, Kargo Laut & Arsitektur.',
    url: 'https://sivilize-showcase.vercel.app',
    siteName: 'Sivilize Showcase - PT Sivilize Corp Indonesia',
    images: [
      {
        url: '/og-image.png?v=20261221',
        width: 1200,
        height: 630,
        alt: 'Sivilize Showcase - 28 Portofolio & Company Profile Bisnis PT Sivilize Corp Indonesia',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sivilize Showcase | 28 Portofolio Web Bisnis PT Sivilize Corp Indonesia',
    description:
      '50+ halaman company profile & sistem operasional multi-industri dengan identitas visual terpisah per sektor bisnis.',
    images: ['/og-image.png?v=20261221'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${playfair.variable} ${cormorant.variable} ${space.variable} ${mono.variable} ${fraunces.variable} ${merriweather.variable} ${syne.variable}`}
    >
      <body className="font-jakarta antialiased bg-white text-slate-900 overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
