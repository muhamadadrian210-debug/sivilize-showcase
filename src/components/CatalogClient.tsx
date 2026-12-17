'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  ExternalLink,
  Layers,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { SHOWCASES, ShowcaseCategory, ShowcaseItem } from '@/data/showcases';
import { HERO_BY_SLUG } from '@/data/demo-images';

const CATEGORIES: ('Semua' | ShowcaseCategory)[] = [
  'Semua',
  'Pariwisata & F&B',
  'Konstruksi & Properti',
  'Kesehatan & Profesional',
  'Logistik & Otomotif',
];

function CardPhoto({ item }: { item: ShowcaseItem }) {
  const imageSrc = HERO_BY_SLUG[item.slug];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-900 ring-1 ring-inset ring-black/10">
      <img
        src={imageSrc}
        alt={`${item.brandName} di ${item.address}`}
        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
      <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2 text-white">
        <div className="min-w-0">
          <span className="inline-block rounded bg-white/15 backdrop-blur-sm border border-white/20 px-2 py-0.5 text-xs font-medium text-white">
            {item.industryTag}
          </span>
          <p className="mt-1 text-base font-bold leading-tight text-white truncate">
            {item.brandName}
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-slate-200 shrink-0 tabular-nums">
          3 Hal.
        </span>
      </div>
    </div>
  );
}

export function CatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ShowcaseCategory>('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOWCASES.filter((item) => {
      const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.brandName.toLowerCase().includes(q) ||
        item.industryTag.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Header Korporat */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
              <svg aria-hidden="true" viewBox="0 0 32 32" className="h-6 w-6" fill="none">
                <rect x="4" y="4" width="10" height="10" fill="currentColor" />
                <rect x="18" y="4" width="10" height="10" stroke="currentColor" strokeWidth="2.5" />
                <rect x="4" y="18" width="24" height="10" fill="#2563EB" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-slate-950 truncate">
                PT Sivilize Corp Indonesia
              </div>
              <div className="text-xs text-slate-600 truncate">
                Katalog Redesain Web Usaha Kota Kupang
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="https://sivilizecorp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-50 active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              <span>Web Induk</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/6281338219957?text=Halo%20PT%20Sivilize%20Corp%2C%20saya%20baru%20melihat%20Katalog%20Redesain%20Kupang%20dan%20ingin%20konsultasi%20pembuatan%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              <span>Konsultasi Proyek</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Galeri */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 mb-5">
              <Layers className="h-3.5 w-3.5 text-blue-600" />
              <span>10 Konsep Redesain Usaha Kupang, Total 30 Halaman Live</span>
            </div>
            <h1 className="font-space text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12] text-balance break-words min-w-0">
              Konsep website multi-halaman untuk usaha nyata di Kota Kupang.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-[65ch] text-pretty">
              Setiap studi kasus berikut memiliki 3 halaman penuh (Beranda, Layanan/Katalog, dan
              Kontak) serta kalkulator atau pemesanan yang berfungsi. Seluruh halaman merupakan
              konsep redesain portofolio oleh PT Sivilize Corp Indonesia, bukan situs resmi
              pemilik usaha terkait.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Usaha Kupang', value: '10 Studi Kasus' },
              { label: 'Halaman Live', value: '30 Halaman Aktif' },
              { label: 'Sumber Visual', value: '100% Foto Asli' },
              { label: 'Fitur Interaktif', value: 'Siap Uji Coba' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-medium text-slate-600">{stat.label}</div>
                <div className="mt-1 text-lg font-bold text-slate-950 tabular-nums">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori industri">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] rounded-lg px-3.5 py-2 text-sm font-medium active:scale-[0.96] transition-transform duration-150 ease-out ${
                    active
                      ? 'bg-slate-950 text-white'
                      : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Cari usaha Kupang, jalan, atau industri
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari rental, hotel, klinik, jalan..."
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <p className="text-base font-semibold text-slate-900">
              Tidak ada konsep usaha yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-slate-950 px-4 text-sm font-medium text-white active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-slate-300 transition-shadow duration-200 min-w-0"
              >
                <Link href={`/demo/${item.slug}`} className="block focus:outline-none">
                  <CardPhoto item={item} />
                </Link>

                <div className="flex flex-1 flex-col p-5 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-600 mb-2">
                    <span className="font-semibold text-blue-700">{item.industryTag}</span>
                    <span className="font-mono">{item.yearLabel}</span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-950 tracking-tight break-words">
                    {item.brandName}
                  </h2>

                  <div className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-600">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500 mt-0.5" />
                    <span>{item.address}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-700 leading-relaxed flex-1 text-pretty">
                    {item.summary}
                  </p>

                  <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800 flex items-start gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Fitur:</strong> {item.interactiveFeature}
                    </span>
                  </div>

                  {/* Akses 3 Halaman Langsung */}
                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-1.5">
                    <Link
                      href={`/demo/${item.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-slate-950 px-2 text-xs font-semibold text-white hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Beranda
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/layanan`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 active:scale-[0.96] transition-transform duration-150 ease-out text-center"
                    >
                      Layanan
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/kontak`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Kontak
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Footer Resmi PT Sivilize Corp */}
      <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-base font-bold text-white">
              <Building2 className="h-5 w-5 text-blue-400" />
              <span>PT Sivilize Corp Indonesia</span>
            </div>
            <p className="text-sm text-slate-300">
              Kelurahan Fatululi, Kecamatan Oebobo, Kota Kupang, Nusa Tenggara Timur | NIB:
              0207260103661
            </p>
            <p className="text-xs text-slate-400">
              Seluruh halaman di katalog ini adalah konsep desain dan prototipe proposal oleh PT
              Sivilize Corp Indonesia menggunakan nama usaha lokal Kota Kupang sebagai referensi
              studi kasus, bukan situs web resmi dari masing-masing badan usaha tersebut.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://sivilizecorp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              <span>Kunjungi sivilizecorp.com</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-500 active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              <span>WhatsApp +62 813-3821-9957</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
