'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone, Search, X } from 'lucide-react';
import { SHOWCASES, ShowcaseCategory } from '@/data/showcases';
import { HERO_BY_SLUG } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';

const CATEGORIES: ('Semua' | ShowcaseCategory)[] = [
  'Semua',
  'Pariwisata & F&B',
  'Konstruksi & Properti',
  'Kesehatan & Profesional',
  'Logistik & Otomotif',
];

export function CatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ShowcaseCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const featured = SHOWCASES[0];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHOWCASES.filter((item) => {
      const catOk = selectedCategory === 'Semua' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.brandName.toLowerCase().includes(q) ||
        item.industryTag.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111111] selection:bg-blue-700 selection:text-white">
      {/* Masthead Editorial */}
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-[#F7F6F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo slug="sivilize-corp" size={40} className="ring-1 ring-stone-300" />
            <div>
              <div className="text-sm font-bold leading-tight text-[#111111]">
                PT Sivilize Corp Indonesia
              </div>
              <div className="text-xs text-stone-700">
                Arsip Karya Digital Kota Kupang, NTT
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-5 text-sm">
            <a
              href="https://sivilize.space"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-1 font-medium text-stone-800 hover:text-blue-700 transition-colors duration-150"
            >
              <span>sivilize.space</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://wa.me/6281338219957?text=Halo%20PT%20Sivilize%20Corp%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20untuk%20bisnis%20saya."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#111111] px-4 text-xs sm:text-sm font-semibold text-[#F7F6F2] hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Hubungi Studio</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 space-y-12">
        {/* Asymmetric Hero Spread */}
        <section className="grid grid-cols-1 gap-8 border-b border-stone-300 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 text-xs font-medium text-stone-700">
              <span>Indeks Karya Web Kupang</span>
              <span aria-hidden="true">/</span>
              <span className="font-mono tabular-nums text-blue-700">10 Bisnis Aktif</span>
              <span aria-hidden="true">/</span>
              <span className="font-mono tabular-nums">50 Halaman Terbangun</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#111111] sm:text-6xl text-balance">
              Arsip rancangan web untuk perusahaan nyata di Kota Kupang.
            </h1>

            <p className="max-w-[60ch] text-base leading-relaxed text-stone-700 sm:text-lg">
              Setiap situs di bawah ini dirancang terpisah mengikuti karakter industrinya, bukan
              template seragam. Masing-masing memiliki lima halaman fungsional lengkap dari
              halaman utama, profil perusahaan, kalkulator atau layanan, galeri teknis, hingga
              halaman pemesanan berlokasi Google Maps.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-stone-800 border-t border-stone-300/80">
              <div>
                <div className="text-xs text-stone-600">Domisili Studio</div>
                <div className="font-semibold">Fatululi, Oebobo, Kota Kupang</div>
              </div>
              <div>
                <div className="text-xs text-stone-600">Fokus Sektor</div>
                <div className="font-semibold">Otomotif, Wisata, Sipil, Klinik, F&amp;B</div>
              </div>
              <div>
                <div className="text-xs text-stone-600">Arsitektur</div>
                <div className="font-semibold">App Router Multi-Halaman</div>
              </div>
            </div>
          </div>

          {/* Featured Spotlight Plate */}
          <div className="lg:col-span-5">
            <article className="border border-stone-300 bg-white">
              <Link href={`/demo/${featured.slug}`} className="group block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200 ring-1 ring-inset ring-black/10">
                  <img
                    src={HERO_BY_SLUG[featured.slug]}
                    alt={`${featured.brandName} - Foto utama`}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </Link>
              <div className="p-5 space-y-3 border-t border-stone-300">
                <div className="flex items-center justify-between text-xs text-stone-600">
                  <span>Karya Unggulan No. {featured.yearLabel}</span>
                  <span>{featured.industryTag}</span>
                </div>
                <div className="flex items-center gap-3">
                  <BrandLogo slug={featured.slug} size={36} className="ring-1 ring-stone-200" />
                  <h2 className="font-serif text-2xl font-semibold text-[#111111]">
                    {featured.brandName}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-stone-700">
                  {featured.tagline}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-stone-200">
                  <span className="text-xs font-medium text-stone-700">
                    {featured.designDirection}
                  </span>
                  <Link
                    href={`/demo/${featured.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline underline-offset-4 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    <span>Buka Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Architectural Underline Filter + Search Bar */}
        <section aria-label="Filter dan Pencarian Karya" className="space-y-4">
          <div className="flex flex-col gap-4 border-b border-stone-300 pb-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[44px] border-b-2 text-sm font-medium transition-colors duration-150 active:scale-[0.96] ${
                      isActive
                        ? 'border-blue-700 text-blue-700 font-semibold'
                        : 'border-transparent text-stone-700 hover:text-[#111111]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-600" />
              <input
                type="search"
                aria-label="Cari bisnis atau industri di Kupang"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari bisnis, layanan, atau jalan..."
                className="min-h-[44px] w-full border-b border-stone-400 bg-transparent pl-7 pr-9 text-sm text-[#111111] placeholder:text-stone-500 focus:border-blue-700 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Kosongkan pencarian"
                  className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-stone-600 hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-stone-600">
            <span className="tabular-nums">
              Menampilkan {filtered.length} dari {SHOWCASES.length} perusahaan
            </span>
            <span>Klik tautan halaman di bawah tiap entri untuk masuk langsung</span>
          </div>
        </section>

        {/* 2-Column Hairline-Ruled Architectural Index Grid */}
        {filtered.length === 0 ? (
          <div className="border border-stone-300 bg-white p-10 text-center space-y-3">
            <p className="text-base font-medium text-[#111111]">
              Tidak ditemukan perusahaan yang cocok dengan kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="inline-flex min-h-[44px] items-center border border-[#111111] px-5 text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              Tampilkan Semua Bisnis
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col border-t-2 border-[#111111] pt-5 space-y-4"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-2.5 text-xs text-stone-700">
                    <span className="font-mono font-bold tabular-nums text-[#111111]">
                      {item.yearLabel}
                    </span>
                    <span>/</span>
                    <span className="font-medium">{item.industryTag}</span>
                  </div>
                  <div className="flex items-center gap-1.5" aria-label="Palet warna situs">
                    {item.palette.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-3 w-3 border border-stone-400"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <Link href={`/demo/${item.slug}`} className="group block">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-200 ring-1 ring-inset ring-black/10">
                    <img
                      src={HERO_BY_SLUG[item.slug]}
                      alt={`${item.brandName} - Foto utama`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <BrandLogo slug={item.slug} size={36} className="ring-1 ring-stone-200" />
                      <h2 className="font-serif text-2xl font-semibold text-[#111111] leading-snug">
                        <Link
                          href={`/demo/${item.slug}`}
                          className="hover:text-blue-700 transition-colors duration-150"
                        >
                          {item.brandName}
                        </Link>
                      </h2>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-stone-600 pt-1">
                      {item.designDirection}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-stone-700">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-stone-700" />
                      {item.address}
                    </span>
                    <span className="text-stone-400">|</span>
                    <span className="font-medium text-stone-800">{item.interactiveFeature}</span>
                  </div>
                </div>

                {/* 5 Real Pages Direct Navigation Bar */}
                <div className="mt-auto border-t border-stone-300 pt-3 flex flex-wrap items-center justify-between gap-2">
                  <nav aria-label={`Halaman ${item.brandName}`} className="flex flex-wrap items-center gap-1.5">
                    <Link
                      href={`/demo/${item.slug}`}
                      className="inline-flex min-h-[38px] items-center bg-[#111111] px-3 text-xs font-semibold text-[#F7F6F2] hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Beranda
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/tentang`}
                      className="inline-flex min-h-[38px] items-center border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-800 hover:border-[#111111] hover:text-[#111111] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      {item.navLabels.tentang}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/layanan`}
                      className="inline-flex min-h-[38px] items-center border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-800 hover:border-[#111111] hover:text-[#111111] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      {item.navLabels.layanan}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/galeri`}
                      className="inline-flex min-h-[38px] items-center border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-800 hover:border-[#111111] hover:text-[#111111] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      {item.navLabels.galeri}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/kontak`}
                      className="inline-flex min-h-[38px] items-center border border-blue-700/40 bg-blue-50 px-2.5 text-xs font-semibold text-blue-800 hover:bg-blue-700 hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      {item.navLabels.kontak}
                    </Link>
                  </nav>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <footer className="border-t border-stone-300 bg-[#EFECE6]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 text-sm text-stone-700">
          <div className="flex items-center gap-3">
            <BrandLogo slug="sivilize-corp" size={32} className="ring-1 ring-stone-300" />
            <div>
              <div className="font-semibold text-[#111111]">PT Sivilize Corp Indonesia</div>
              <div className="text-xs text-stone-600 mt-0.5">
                Fatululi, Kec. Oebobo, Kota Kupang, Nusa Tenggara Timur 85111
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a
              href="https://sivilize.space"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 underline underline-offset-4"
            >
              sivilize.space
            </a>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 underline underline-offset-4"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
