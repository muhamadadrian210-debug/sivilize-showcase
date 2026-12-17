'use client';

import Link from 'next/link';
import { ExternalLink, MapPin } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';

interface DemoHeaderProps {
  slug: string;
  brandName: string;
  subtitle: string;
  serviceTabLabel: string;
  page: DemoSubpage;
  logo: React.ReactNode;
  headerClassName: string;
  titleClassName: string;
  subtitleClassName: string;
  activeTabClassName: string;
  inactiveTabClassName: string;
  ctaClassName: string;
}

export function DemoHeader({
  slug,
  brandName,
  subtitle,
  serviceTabLabel,
  page,
  logo,
  headerClassName,
  titleClassName,
  subtitleClassName,
  activeTabClassName,
  inactiveTabClassName,
  ctaClassName,
}: DemoHeaderProps) {
  const navItems: { key: DemoSubpage; href: string; label: string }[] = [
    { key: 'beranda', href: `/demo/${slug}`, label: 'Beranda' },
    { key: 'layanan', href: `/demo/${slug}/layanan`, label: serviceTabLabel },
    { key: 'kontak', href: `/demo/${slug}/kontak`, label: 'Profil & Kontak' },
  ];

  return (
    <header className={`sticky top-0 z-20 border-b backdrop-blur-md ${headerClassName}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/demo/${slug}`} className="flex items-center gap-3 min-w-0">
          {logo}
          <div className="min-w-0">
            <div className={`leading-tight truncate ${titleClassName}`}>{brandName}</div>
            <div className={`text-xs truncate ${subtitleClassName}`}>{subtitle}</div>
          </div>
        </Link>

        <nav aria-label={`Navigasi ${brandName}`} className="flex flex-wrap items-center gap-1.5">
          {navItems.map((item) => {
            const active = page === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
                  active ? activeTabClassName : inactiveTabClassName
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={`/demo/${slug}/layanan`}
            className={`hidden md:inline-flex min-h-[44px] items-center rounded-lg px-4 text-sm font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ml-1 ${ctaClassName}`}
          >
            Buka Layanan
          </Link>
        </nav>
      </div>
    </header>
  );
}

interface DemoFooterProps {
  slug: string;
  brandName: string;
  address: string;
  mapsQuery: string;
  serviceTabLabel: string;
  footerClassName: string;
  linkClassName: string;
  mutedClassName: string;
}

export function DemoFooter({
  slug,
  brandName,
  address,
  mapsQuery,
  serviceTabLabel,
  footerClassName,
  linkClassName,
  mutedClassName,
}: DemoFooterProps) {
  return (
    <footer className={`border-t pb-24 ${footerClassName}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-6 space-y-2">
          <div className="text-base font-bold">{brandName}</div>
          <p className={`text-sm flex items-start gap-2 ${mutedClassName}`}>
            <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{address}</span>
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold underline underline-offset-4 ${linkClassName}`}
          >
            <span>Lihat Lokasi di Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="md:col-span-3 space-y-1.5 text-sm">
          <div className="font-semibold mb-2">Peta Halaman</div>
          <div className="flex flex-col gap-1">
            <Link href={`/demo/${slug}`} className={`hover:underline ${mutedClassName}`}>
              Beranda
            </Link>
            <Link href={`/demo/${slug}/layanan`} className={`hover:underline ${mutedClassName}`}>
              {serviceTabLabel}
            </Link>
            <Link href={`/demo/${slug}/kontak`} className={`hover:underline ${mutedClassName}`}>
              Profil & Kontak
            </Link>
          </div>
        </div>

        <div className="md:col-span-3 space-y-2 text-xs leading-relaxed">
          <div className="font-semibold text-sm">Keterangan Konsep</div>
          <p className={mutedClassName}>
            Website ini adalah konsep redesain multi-halaman buatan PT Sivilize Corp Indonesia
            menggunakan referensi nama usaha lokal di Kota Kupang, bukan situs resmi pemilik
            usaha tersebut.
          </p>
        </div>
      </div>
    </footer>
  );
}
