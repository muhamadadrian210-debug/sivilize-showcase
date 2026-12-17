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

const SPOTLIGHT_SLUGS = [
  'lsj-express-kupang',
  'naka-hotel-kupang',
  'studio-gio-architect',
  'papy-rent-car',
] as const;

export function CatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ShowcaseCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewSlug, setPreviewSlug] = useState<string>(SPOTLIGHT_SLUGS[0]);

  const activePreview =
    SHOWCASES.find((s) => s.slug === previewSlug) ?? SHOWCASES[0];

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
        item.address.toLowerCase().includes(q) ||
        item.designDirection.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-[#111214] selection:bg-blue-700 selection:text-white">
      {/* Masthead Editorial */}
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-[#F4F3EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 border-x border-stone-300 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo slug="sivilize-corp" size={40} />
            <div>
              <div className="text-sm font-bold leading-tight text-[#111214]">
                PT Sivilize Corp Indonesia
              </div>
              <div className="text-xs text-stone-700">
                Studio Rekayasa Web &amp; Identitas Perusahaan, Kota Kupang
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 text-sm">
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
              href="https://wa.me/6281338219957?text=Halo%20PT%20Sivilize%20Corp%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20company%20profile."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111214] px-4 text-xs sm:text-sm font-semibold text-[#F4F3EE] hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Hubungi Studio</span>
            </a>
          </div>
        </div>
      </header>

      {/* Outer Framed Rail Container */}
      <main className="mx-auto max-w-7xl border-x border-stone-300 px-4 py-8 sm:px-8 sm:py-12 space-y-12 relative">
        {/* Corner Rail Markers */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-[3px] top-0 h-1.5 w-1.5 bg-[#111214]" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-[3px] top-0 h-1.5 w-1.5 bg-[#111214]" />

        {/* Nested Dark Feature Shell Inside Light Paper Frame */}
        <section className="rounded-3xl bg-[#111214] text-[#F4F3EE] p-6 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-300">
                <span className="font-mono text-blue-400">Kupang Web Archive</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">10 Perusahaan Aktif</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">50 Halaman Terbangun</span>
              </div>

              <h1 className="font-serif text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl text-balance">
                Company profile perusahaan nyata di Kupang dengan sistem visual terpisah per industri.
              </h1>

              <p className="max-w-[58ch] text-sm leading-relaxed text-stone-300 sm:text-base">
                Sepuluh perusahaan lintas otomotif, konstruksi sipil, penginapan, wisata, klinik gigi,
                properti, kedai sangrai kopi, firma hukum, kargo laut, dan arsitektur. Setiap entri
                memiliki struktur tata letak, tipografi, logo resmi, serta 5 halaman operasional tersendiri.
              </p>

              {/* Interactive Featured Switcher */}
              <div className="space-y-2 pt-2">
                <div className="text-xs text-stone-400">Pratinjau Cepat Karya:</div>
                <div className="flex flex-wrap gap-2">
                  {SPOTLIGHT_SLUGS.map((slug) => {
                    const item = SHOWCASES.find((s) => s.slug === slug)!;
                    const active = slug === activePreview.slug;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => setPreviewSlug(slug)}
                        className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold border active:scale-[0.96] transition-transform duration-150 ease-out ${
                          active
                            ? 'border-blue-500 bg-blue-600 text-white'
                            : 'border-stone-700 bg-stone-900 text-stone-300 hover:border-stone-500 hover:text-white'
                        }`}
                      >
                        {item.brandName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Crisp Rounded Inner Stage */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-stone-800 bg-stone-950 overflow-hidden">
                <Link href={`/demo/${activePreview.slug}`} className="group block">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-900 ring-1 ring-inset ring-white/10">
                    <img
                      src={HERO_BY_SLUG[activePreview.slug]}
                      alt={activePreview.brandName}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>
                <div className="p-5 space-y-3 border-t border-stone-800">
                  <div className="flex flex-wrap items-center gap-3">
                    <BrandLogo slug={activePreview.slug} size={34} />
                    <div>
                      <div className="font-serif text-lg font-semibold text-white">
                        {activePreview.brandName}
                      </div>
                      <div className="text-xs text-stone-400">{activePreview.designDirection}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-stone-400">{activePreview.industryTag}</span>
                    <Link
                      href={`/demo/${activePreview.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4"
                    >
                      <span>Buka Company Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Underline Category Filter + Search Bar */}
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
                        : 'border-transparent text-stone-700 hover:text-[#111214]'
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
                placeholder="Cari bisnis, layanan, atau arsitektur..."
                className="min-h-[44px] w-full border-b border-stone-400 bg-transparent pl-7 pr-9 text-sm text-[#111214] placeholder:text-stone-500 focus:border-blue-700 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Kosongkan pencarian"
                  className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-stone-600 hover:text-[#111214]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
            <span className="tabular-nums">
              Menampilkan {filtered.length} dari {SHOWCASES.length} company profile
            </span>
            <span>Seluruh tombol navigasi membuka halaman penuh masing-masing perusahaan</span>
          </div>
        </section>

        {/* Full-Width Numbered Hairline Ledger (Editorial Row Architecture) */}
        {filtered.length === 0 ? (
          <div className="border border-stone-300 bg-white p-10 text-center space-y-3 rounded-xl">
            <p className="text-base font-medium text-[#111214]">
              Tidak ditemukan perusahaan yang cocok dengan kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="inline-flex min-h-[44px] items-center border border-[#111214] px-5 text-sm font-semibold text-[#111214] hover:bg-[#111214] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              Tampilkan Semua Bisnis
            </button>
          </div>
        ) : (
          <section className="divide-y divide-stone-300 border-y border-stone-300">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Cols 1-2: Ledger Metadata & Swatches */}
                <div className="lg:col-span-2 space-y-2">
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#111214]">
                    {item.yearLabel}
                  </div>
                  <div className="text-xs font-semibold text-stone-700">{item.industryTag}</div>
                  <div className="text-xs text-stone-600">{item.designDirection}</div>
                  <div className="flex items-center gap-1.5 pt-1" aria-label="Palet warna">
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

                {/* Cols 3-6: Uncropped Photo Plate */}
                <div className="lg:col-span-4">
                  <Link href={`/demo/${item.slug}`} className="group block">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-stone-200 ring-1 ring-inset ring-black/10">
                      <img
                        src={HERO_BY_SLUG[item.slug]}
                        alt={`${item.brandName} - Foto utama`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </div>

                {/* Cols 7-12: Official Brand Lockup + Summary + 5 Route Links */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <BrandLogo slug={item.slug} size={36} />
                    <h2 className="font-serif text-2xl font-semibold text-[#111214] leading-snug">
                      <Link
                        href={`/demo/${item.slug}`}
                        className="hover:text-blue-700 transition-colors duration-150"
                      >
                        {item.brandName}
                      </Link>
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-stone-700 max-w-[62ch]">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-stone-700" />
                      {item.address}
                    </span>
                    <span className="text-stone-400">|</span>
                    <span className="font-medium text-stone-800">{item.interactiveFeature}</span>
                  </div>

                  <nav aria-label={`Halaman ${item.brandName}`} className="flex flex-wrap items-center gap-1.5 pt-1">
                    <Link
                      href={`/demo/${item.slug}`}
                      className="inline-flex min-h-[38px] items-center rounded-md bg-[#111214] px-3 text-xs font-semibold text-[#F4F3EE] hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Beranda
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/tentang`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-800 hover:border-[#111214] hover:text-[#111214]"
                    >
                      {item.navLabels.tentang}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/layanan`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-800 hover:border-[#111214] hover:text-[#111214]"
                    >
                      {item.navLabels.layanan}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/galeri`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-800 hover:border-[#111214] hover:text-[#111214]"
                    >
                      {item.navLabels.galeri}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/kontak`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-blue-700/40 bg-blue-50 px-2.5 text-xs font-semibold text-blue-800 hover:bg-blue-700 hover:text-white"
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

      <footer className="border-t border-stone-300 bg-[#EAE8E1]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-x border-stone-300 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 text-sm text-stone-700">
          <div className="flex items-center gap-3">
            <BrandLogo slug="sivilize-corp" size={34} />
            <div>
              <div className="font-semibold text-[#111214]">PT Sivilize Corp Indonesia</div>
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
