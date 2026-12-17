'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone, Search, X } from 'lucide-react';
import { SHOWCASES, ShowcaseCategory } from '@/data/showcases';
import { HERO_BY_SLUG } from '@/data/demo-images';
import {
  MIGRATED_CATEGORIES,
  MIGRATED_PORTFOLIOS,
  MigratedCategory,
} from '@/data/migrated-portfolios';
import { BrandLogo } from '@/components/BrandLogo';

const CATEGORIES: ('Semua' | ShowcaseCategory)[] = [
  'Semua',
  'Pariwisata & F&B',
  'Konstruksi & Properti',
  'Kesehatan & Profesional',
  'Logistik & Otomotif',
];

const SPOTLIGHT_ITEMS: { slug: string; shortName: string }[] = [
  { slug: 'lsj-express-kupang', shortName: 'LSJ Express' },
  { slug: 'naka-hotel-kupang', shortName: 'Naka Hotel' },
  { slug: 'studio-gio-architect', shortName: 'Studio Gio' },
  { slug: 'papy-rent-car', shortName: 'Papy Rent Car' },
];

export function CatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ShowcaseCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewSlug, setPreviewSlug] = useState<string>(SPOTLIGHT_ITEMS[0].slug);
  const [migratedCat, setMigratedCat] = useState<'Semua' | MigratedCategory>('Semua');

  const activePreview =
    SHOWCASES.find((s) => s.slug === previewSlug) ?? SHOWCASES[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: SHOWCASES.length };
    for (const item of SHOWCASES) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const migratedCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: MIGRATED_PORTFOLIOS.length };
    for (const item of MIGRATED_PORTFOLIOS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredMigrated = useMemo(
    () =>
      migratedCat === 'Semua'
        ? MIGRATED_PORTFOLIOS
        : MIGRATED_PORTFOLIOS.filter((item) => item.category === migratedCat),
    [migratedCat]
  );

  const visualMigrated = useMemo(
    () => filteredMigrated.filter((item) => Boolean(item.previewImage)),
    [filteredMigrated]
  );

  const ledgerMigrated = useMemo(
    () => filteredMigrated.filter((item) => !item.previewImage),
    [filteredMigrated]
  );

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
    <div className="min-h-screen bg-white font-jakarta text-[#0D0E10] selection:bg-[#0B47D6] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4E2] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <BrandLogo slug="sivilize-corp" size={36} />
            <div className="min-w-0">
              <div className="truncate font-space text-sm font-bold leading-tight text-[#0D0E10]">
                PT Sivilize Corp Indonesia
              </div>
              <div className="truncate text-xs text-[#666A73]">
                Kota Kupang, NTT
              </div>
            </div>
          </Link>

          <nav aria-label="Navigasi Utama" className="flex items-center gap-2 sm:gap-5 text-sm">
            <a
              href="#katalog"
              className="hidden sm:inline-flex min-h-[44px] items-center px-1 font-medium text-[#4B4E54] hover:text-[#0D0E10] transition-colors duration-150"
            >
              Company Profile
            </a>
            <a
              href="#proyek-klien"
              className="hidden sm:inline-flex min-h-[44px] items-center px-1 font-medium text-[#4B4E54] hover:text-[#0D0E10] transition-colors duration-150"
            >
              Proyek Klien
            </a>
            <a
              href="https://sivilizecorp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-1 px-1 font-medium text-[#4B4E54] hover:text-[#0B47D6] transition-colors duration-150"
            >
              <span>sivilizecorp.com</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://wa.me/6281338219957?text=Halo%20PT%20Sivilize%20Corp%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20company%20profile."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D0E10] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#0B47D6] active:scale-[0.97] transition-colors duration-150"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>Konsultasi Proyek</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-[#E4E4E2] bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Copy & Metrics */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#0B47D6]">
                Pusat Portofolio Resmi PT Sivilize Corp Indonesia
              </p>

              <h1 className="font-space text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0D0E10] sm:text-[42px] text-balance">
                Standar website bisnis dan company profile untuk perusahaan di Kupang.
              </h1>

              <p className="max-w-[54ch] text-sm leading-relaxed text-[#4B4E54] sm:text-base">
                Dikembangkan oleh PT Sivilize Corp Indonesia untuk perusahaan lintas otomotif,
                perhotelan, konstruksi, klinik, kargo, hingga proyek sistem instansi BMKG, APERSI,
                dan portal klien terpasang.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#katalog"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0D0E10] px-5 text-sm font-semibold text-white hover:bg-[#0B47D6] active:scale-[0.97] transition-colors duration-150"
                >
                  Lihat 28 Portofolio
                </a>
                <Link
                  href={`/demo/${activePreview.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4D4D0] bg-white px-4 text-sm font-semibold text-[#0D0E10] hover:border-[#0D0E10] transition-colors duration-150"
                >
                  <span>Buka {activePreview.brandName}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>

              <dl className="grid grid-cols-3 gap-4 border-t border-[#E4E4E2] pt-5">
                <div>
                  <dt className="font-space text-2xl font-bold tabular-nums text-[#0D0E10]">28</dt>
                  <dd className="text-xs text-[#666A73]">Total Portofolio</dd>
                </div>
                <div>
                  <dt className="font-space text-2xl font-bold tabular-nums text-[#0D0E10]">10</dt>
                  <dd className="text-xs text-[#666A73]">Company Profile 5-Hal</dd>
                </div>
                <div>
                  <dt className="font-space text-2xl font-bold tabular-nums text-[#0D0E10]">18</dt>
                  <dd className="text-xs text-[#666A73]">Proyek Klien &amp; Instansi</dd>
                </div>
              </dl>
            </div>

            {/* Right Interactive Browser Preview */}
            <div className="lg:col-span-6 space-y-3">
              <div className="overflow-hidden rounded-xl border border-[#DFDFDC] bg-white">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[#E4E4E2] bg-[#F6F6F5] px-3.5 py-2">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#D0D0CC]" />
                    <span className="h-2 w-2 rounded-full bg-[#D0D0CC]" />
                    <span className="h-2 w-2 rounded-full bg-[#D0D0CC]" />
                  </div>
                  <div className="truncate font-mono text-[11px] text-[#666A73]">
                    sivilize-showcase.vercel.app/demo/{activePreview.slug}
                  </div>
                  <Link
                    href={`/demo/${activePreview.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0B47D6] hover:underline underline-offset-4"
                  >
                    <span>Buka</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Uncropped 16:10 Image Plate */}
                <Link href={`/demo/${activePreview.slug}`} className="group block">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F6F5]">
                    <img
                      src={HERO_BY_SLUG[activePreview.slug]}
                      alt={`${activePreview.brandName} - Pratinjau visual`}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                {/* Preview Card Footer */}
                <div className="flex items-center justify-between gap-3 border-t border-[#E4E4E2] bg-white px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandLogo slug={activePreview.slug} size={30} />
                    <div className="min-w-0">
                      <div className="truncate font-space text-sm font-bold text-[#0D0E10]">
                        {activePreview.brandName}
                      </div>
                      <div className="truncate text-xs text-[#666A73]">
                        {activePreview.industryTag}
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/demo/${activePreview.slug}`}
                    className="shrink-0 text-xs font-semibold text-[#0B47D6] hover:underline underline-offset-4"
                  >
                    Buka Situs
                  </Link>
                </div>
              </div>

              {/* Single-Row 4-Item Compact Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Pilih pratinjau cepat karya">
                {SPOTLIGHT_ITEMS.map(({ slug, shortName }) => {
                  const active = slug === activePreview.slug;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => setPreviewSlug(slug)}
                      aria-pressed={active}
                      className={`min-h-[40px] rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors duration-150 active:scale-[0.97] ${
                        active
                          ? 'border-[#0B47D6] bg-[#EEF3FF] text-[#0B47D6]'
                          : 'border-[#E4E4E2] bg-white text-[#4B4E54] hover:border-[#0D0E10] hover:text-[#0D0E10]'
                      }`}
                    >
                      <span className="block truncate">{shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Catalog Filter + 2-Column Editorial Portfolio Grid + CTA Banner */}
      <main id="katalog" className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12 space-y-10">
        {/* Catalog Header + Filters + Search */}
        <section aria-label="Filter dan Pencarian Karya" className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-space text-2xl font-bold tracking-[-0.02em] text-[#0D0E10] sm:text-3xl">
                Daftar Portofolio Perusahaan
              </h2>
              <p className="mt-1 text-sm text-[#666A73] tabular-nums">
                Menampilkan {filtered.length} dari {SHOWCASES.length} situs
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b border-[#E4E4E2] pb-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count = categoryCounts[category] ?? 0;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 border-b-2 text-sm transition-colors duration-150 ${
                      isActive
                        ? 'border-[#0B47D6] text-[#0B47D6] font-semibold'
                        : 'border-transparent text-[#4B4E54] font-medium hover:text-[#0D0E10]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="font-mono text-xs tabular-nums opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666A73]" />
              <input
                type="search"
                aria-label="Cari bisnis atau industri di Kupang"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari bisnis, industri, atau fitur..."
                className="min-h-[44px] w-full rounded-lg border border-[#D4D4D0] bg-white pl-9 pr-9 text-base sm:text-sm text-[#0D0E10] placeholder:text-[#666A73] focus:border-[#0B47D6] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Kosongkan pencarian"
                  className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[#666A73] hover:text-[#0D0E10]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 2-Column Editorial Portfolio Gallery Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#E4E4E2] bg-[#F6F6F5] p-10 text-center space-y-4">
            <p className="text-base font-medium text-[#0D0E10]">
              Tidak ditemukan perusahaan yang cocok dengan kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0D0E10] px-5 text-sm font-semibold text-white hover:bg-[#0B47D6] active:scale-[0.97] transition-colors duration-150"
            >
              Tampilkan Semua Portofolio
            </button>
          </div>
        ) : (
          <section
            aria-label="Galeri Company Profile Kupang"
            className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
          >
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col border-t border-[#0D0E10] pt-4"
              >
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between gap-2 pb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold tabular-nums text-[#0B47D6]">
                      {item.yearLabel}
                    </span>
                    <span className="truncate text-xs font-medium text-[#4B4E54]">
                      {item.industryTag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0" aria-label="Palet warna">
                    {item.palette.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-2.5 w-2.5 border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Uncropped 16:10 Photo Plate */}
                <Link href={`/demo/${item.slug}`} className="group block">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E4E4E2] bg-[#F6F6F5]">
                    <img
                      src={HERO_BY_SLUG[item.slug]}
                      alt={`${item.brandName} - Foto utama`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                {/* Content Block */}
                <div className="flex flex-1 flex-col justify-between gap-4 pt-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <BrandLogo slug={item.slug} size={34} />
                      <h2 className="font-space text-xl font-bold tracking-[-0.02em] text-[#0D0E10]">
                        <Link
                          href={`/demo/${item.slug}`}
                          className="hover:text-[#0B47D6] transition-colors duration-150"
                        >
                          {item.brandName}
                        </Link>
                      </h2>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4B4E54]">
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#666A73]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4B4E54]" />
                        <span>{item.address}</span>
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-medium text-[#0D0E10]">{item.interactiveFeature}</span>
                    </div>
                  </div>

                  {/* 5-Page Route Bar */}
                  <nav
                    aria-label={`Halaman ${item.brandName}`}
                    className="flex flex-wrap items-center gap-1.5 border-t border-[#E4E4E2] pt-3"
                  >
                    <Link
                      href={`/demo/${item.slug}`}
                      className="inline-flex min-h-[38px] items-center rounded-md bg-[#0D0E10] px-3 text-xs font-semibold text-white hover:bg-[#0B47D6] transition-colors duration-150"
                    >
                      Beranda
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/tentang`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-[#DFDFDC] bg-white px-2.5 text-xs font-medium text-[#2B2D31] hover:border-[#0D0E10] transition-colors duration-150"
                    >
                      {item.navLabels.tentang}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/layanan`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-[#DFDFDC] bg-white px-2.5 text-xs font-medium text-[#2B2D31] hover:border-[#0D0E10] transition-colors duration-150"
                    >
                      {item.navLabels.layanan}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/galeri`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-[#DFDFDC] bg-white px-2.5 text-xs font-medium text-[#2B2D31] hover:border-[#0D0E10] transition-colors duration-150"
                    >
                      {item.navLabels.galeri}
                    </Link>
                    <Link
                      href={`/demo/${item.slug}/kontak`}
                      className="inline-flex min-h-[38px] items-center rounded-md border border-[#0B47D6]/30 bg-[#EEF3FF] px-2.5 text-xs font-semibold text-[#0B47D6] hover:bg-[#0B47D6] hover:text-white transition-colors duration-150"
                    >
                      {item.navLabels.kontak}
                    </Link>
                  </nav>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Section B: 18 Migrated Institutional, Client & SiWeb Division Portfolios */}
        <section id="proyek-klien" aria-label="Proyek Instansi, Klien Live dan Arsip Divisi" className="border-t border-[#E4E4E2] pt-12 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#0B47D6]">
                  Arsip Proyek Web Induk PT Sivilize Corp
                </p>
                <h2 className="mt-1 font-space text-2xl font-bold tracking-[-0.02em] text-[#0D0E10] sm:text-3xl">
                  Proyek Instansi, Klien Live &amp; Arsip Divisi
                </h2>
                <p className="mt-1 text-sm text-[#666A73] tabular-nums">
                  Menampilkan {filteredMigrated.length} dari {MIGRATED_PORTFOLIOS.length} proyek
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-[#E4E4E2] pb-2">
              {MIGRATED_CATEGORIES.map((category) => {
                const isActive = migratedCat === category;
                const count = migratedCounts[category] ?? 0;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setMigratedCat(category)}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 border-b-2 text-sm transition-colors duration-150 ${
                      isActive
                        ? 'border-[#0B47D6] text-[#0B47D6] font-semibold'
                        : 'border-transparent text-[#4B4E54] font-medium hover:text-[#0D0E10]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="font-mono text-xs tabular-nums opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {visualMigrated.length > 0 && (
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
              {visualMigrated.map((item, idx) => {
                const waUrl = `https://wa.me/6281338219957?text=${encodeURIComponent(
                  `Halo PT Sivilize Corp Indonesia, saya ingin konsultasi pembuatan sistem seperti portofolio "${item.title}".`
                )}`;
                return (
                  <article
                    key={item.id}
                    className="flex flex-col border-t border-[#0D0E10] pt-4"
                  >
                    <div className="flex items-center justify-between gap-2 pb-3 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono font-bold tabular-nums text-[#0B47D6]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate font-medium text-[#4B4E54]">{item.division}</span>
                      </div>
                      <span className="shrink-0 rounded border border-[#E4E4E2] bg-[#F6F6F5] px-2 py-0.5 font-mono text-[11px] text-[#4B4E54]">
                        {item.statusLabel}
                      </span>
                    </div>

                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E4E4E2] bg-[#F6F6F5] ring-1 ring-inset ring-black/10">
                          <img
                            src={item.previewImage}
                            alt={`Cuplikan tampilan ${item.title}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      </a>
                    ) : (
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E4E4E2] bg-[#F6F6F5] ring-1 ring-inset ring-black/10">
                        <img
                          src={item.previewImage}
                          alt={`Cuplikan tampilan ${item.title}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between gap-4 pt-4">
                      <div className="space-y-2.5">
                        <h3 className="font-space text-xl font-bold tracking-[-0.02em] text-[#0D0E10]">
                          {item.title}
                        </h3>
                        <p className="text-xs font-medium text-[#666A73]">{item.clientType}</p>
                        <p className="text-sm leading-relaxed text-[#4B4E54]">{item.description}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#DFDFDC] bg-[#F6F6F5] px-2 py-0.5 font-mono text-[11px] text-[#4B4E54]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 border-t border-[#E4E4E2] pt-3">
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0D0E10] px-3.5 text-xs font-semibold text-white hover:bg-[#0B47D6] active:scale-[0.97] transition-colors duration-150"
                          >
                            <span>Buka Website</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center rounded-md border border-[#DFDFDC] bg-white px-3.5 text-xs font-semibold text-[#0D0E10] hover:border-[#0D0E10] active:scale-[0.97] transition-colors duration-150"
                        >
                          Konsultasi
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {ledgerMigrated.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-space text-lg font-bold text-[#0D0E10]">
                  Studi Kasus Keamanan Siber (NDA) &amp; Katalog Standar SiWeb
                </h3>
                <span className="font-mono text-xs text-[#666A73] tabular-nums">
                  {ledgerMigrated.length} entri arsip
                </span>
              </div>

              <div className="border-t-2 border-[#0D0E10] border-b border-[#E4E4E2] divide-y divide-[#E4E4E2]">
                {ledgerMigrated.map((item, idx) => {
                  const waUrl = `https://wa.me/6281338219957?text=${encodeURIComponent(
                    `Halo PT Sivilize Corp Indonesia, saya ingin konsultasi mengenai "${item.title}".`
                  )}`;
                  return (
                    <article
                      key={item.id}
                      className="grid grid-cols-1 gap-4 py-5 lg:grid-cols-12 lg:items-center"
                    >
                      <div className="lg:col-span-4 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold tabular-nums text-[#0B47D6]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-medium text-[#4B4E54]">{item.division}</span>
                          <span className="rounded border border-[#E4E4E2] bg-[#F6F6F5] px-2 py-0.5 font-mono text-[11px] text-[#4B4E54]">
                            {item.statusLabel}
                          </span>
                        </div>
                        <h4 className="font-space text-base font-bold text-[#0D0E10]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#666A73]">{item.clientType}</p>
                      </div>

                      <div className="lg:col-span-6 space-y-2">
                        <p className="text-sm leading-relaxed text-[#4B4E54]">{item.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#DFDFDC] bg-[#F6F6F5] px-2 py-0.5 font-mono text-[11px] text-[#4B4E54]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-2 lg:text-right">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center rounded-md border border-[#DFDFDC] bg-white px-4 text-xs font-semibold text-[#0D0E10] hover:border-[#0B47D6] hover:text-[#0B47D6] active:scale-[0.97] transition-colors duration-150"
                        >
                          Konsultasi
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Compact Dark Conversion Band */}
        <section className="rounded-2xl bg-[#0D0E10] p-6 text-white sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-space text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                Butuh website company profile atau aplikasi bisnis untuk perusahaan Anda?
              </h2>
              <p className="text-sm leading-relaxed text-[#D6D3D1]">
                PT Sivilize Corp Indonesia siap membantu dari perencanaan struktur, desain
                antarmuka, hingga publikasi resmi.
              </p>
            </div>
            <a
              href="https://wa.me/6281338219957?text=Halo%20PT%20Sivilize%20Corp%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20perusahaan."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0D0E10] hover:bg-[#EEF3FF] hover:text-[#0B47D6] active:scale-[0.97] transition-colors duration-150"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>
        </section>
      </main>

      {/* Studio Footer */}
      <footer className="border-t border-[#E4E4E2] bg-[#F6F6F5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 text-sm text-[#4B4E54]">
          <div className="flex items-center gap-3">
            <BrandLogo slug="sivilize-corp" size={34} />
            <div>
              <div className="font-space font-bold text-[#0D0E10]">
                PT Sivilize Corp Indonesia
              </div>
              <div className="mt-0.5 text-xs text-[#666A73]">
                Fatululi, Kec. Oebobo, Kota Kupang, Nusa Tenggara Timur 85111
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a
              href="https://sivilizecorp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4B4E54] hover:text-[#0B47D6] underline underline-offset-4"
            >
              sivilizecorp.com
            </a>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4B4E54] hover:text-[#0B47D6] underline underline-offset-4"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
