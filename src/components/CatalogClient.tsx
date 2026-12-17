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

const CATEGORIES: ('Semua' | ShowcaseCategory)[] = [
  'Semua',
  'Pariwisata & F&B',
  'Konstruksi & Properti',
  'Kesehatan & Profesional',
  'Logistik & Otomotif',
];

function MiniPreview({ item }: { item: ShowcaseItem }) {
  const [bg, dark, accent] = item.palette;

  switch (item.slug) {
    case 'savu-voyages':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: dark }}
        >
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase">
            <span>SAVU VOYAGES</span>
            <span
              className="px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: accent }}
            >
              NTT Bahari
            </span>
          </div>
          <div className="my-auto">
            <p className="font-playfair text-2xl font-semibold leading-tight">
              Bajo, Sumba & Rote
            </p>
            <p className="text-xs mt-1 opacity-80">Estimator Trip Rombongan Live</p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 40"
            className="w-full h-7 opacity-80"
            fill="none"
          >
            <path
              d="M0 28 Q 50 10, 100 24 T 200 20 T 300 26"
              stroke={dark}
              strokeWidth="2"
            />
            <circle cx="245" cy="14" r="6" fill={accent} />
          </svg>
        </div>
      );

    case 'teras-timora':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: dark }}
        >
          <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
            <span>TERAS TIMORA</span>
            <span style={{ color: accent }}>LASIANA</span>
          </div>
          <div className="border-l-2 pl-3.5 my-auto" style={{ borderColor: accent }}>
            <p className="font-cormorant text-2xl font-semibold leading-snug">
              Paviliun Tebing & Teluk Kupang
            </p>
            <p className="text-xs mt-1 opacity-75">Simulasi Menginap + Add-on</p>
          </div>
          <div className="flex gap-2">
            {['Ocean', 'Cliff Villa', 'Garden'].map((t, i) => (
              <span
                key={t}
                className="text-[10px] px-2.5 py-1 border"
                style={{
                  borderColor: i === 0 ? accent : '#D6CFC2',
                  backgroundColor: i === 0 ? accent : 'transparent',
                  color: i === 0 ? '#FFFFFF' : dark,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      );

    case 'nusa-karya-mandiri':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{
            backgroundColor: bg,
            color: dark,
            backgroundImage:
              'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="bg-slate-900 text-white px-2 py-0.5">PT NKM // SBUJK</span>
            <span className="font-semibold" style={{ color: accent }}>
              SIAP TENDER
            </span>
          </div>
          <div className="bg-white/95 border border-slate-900 p-3">
            <p className="font-space text-lg font-bold tracking-tight">
              Infrastruktur Jalan & Gedung
            </p>
            <div className="mt-1.5 flex items-center gap-3 font-mono text-[11px] text-slate-700 tabular-nums">
              <span>18 Ruas</span>
              <span>|</span>
              <span>ISO 9001</span>
              <span>|</span>
              <span>RAB RFQ</span>
            </div>
          </div>
        </div>
      );

    case 'senyum-oebobo':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: dark }}
        >
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>SENYUM OEBOBO</span>
            <span
              className="px-2.5 py-0.5 rounded-full text-white text-[11px]"
              style={{ backgroundColor: accent }}
            >
              Buka s/d 20.30
            </span>
          </div>
          <div className="bg-white rounded-xl p-3 border border-teal-100 shadow-sm my-auto">
            <p className="text-base font-bold">Klinik Gigi & Ortodonti</p>
            <div className="flex gap-1.5 mt-2">
              {['09.00', '13.30', '17.00'].map((slot, i) => (
                <span
                  key={slot}
                  className="text-[11px] px-2 py-0.5 rounded-md font-medium"
                  style={{
                    backgroundColor: i === 1 ? dark : '#E6F2EF',
                    color: i === 1 ? '#FFFFFF' : dark,
                  }}
                >
                  {slot}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'kopi-pagi-flobamora':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: '#F3ECE1' }}
        >
          <div className="flex items-center justify-between text-[11px] tracking-wider uppercase">
            <span style={{ color: accent }}>FLOBAMORA ROASTERY</span>
            <span className="text-stone-300">Fatululi</span>
          </div>
          <div className="my-auto">
            <p className="font-fraunces text-2xl font-semibold">
              Single Origin Bajawa
            </p>
            <p className="text-xs text-stone-300 mt-1">
              Menu Interaktif + Keranjang Pesan
            </p>
          </div>
          <div className="flex items-center justify-between text-xs border-t border-stone-700 pt-2">
            <span>V60 Flores Ruteng</span>
            <span className="font-mono font-semibold" style={{ color: accent }}>
              Rp 28.000
            </span>
          </div>
        </div>
      );

    case 'griya-lontar':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: dark }}
        >
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
            <span>GRIYA LONTAR</span>
            <span style={{ color: accent }}>SHM + IMB</span>
          </div>
          <div className="my-auto">
            <p className="font-syne text-xl font-bold leading-snug">
              Klaster Tropis Oebobo & Penfui
            </p>
            <p className="text-xs text-slate-700 mt-1">
              Tipe 45 / 65 / 90 + Kalkulator KPR
            </p>
          </div>
          <div className="h-2 w-full rounded-full bg-stone-300 overflow-hidden">
            <div className="h-full w-2/3" style={{ backgroundColor: dark }} />
          </div>
        </div>
      );

    case 'pramana-partners':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: dark }}
        >
          <div className="flex items-center justify-between text-[11px] tracking-widest uppercase">
            <span>PRAMANA & PARTNERS</span>
            <span style={{ color: accent }}>ADVOKAT</span>
          </div>
          <div className="border-t border-b py-3 my-auto" style={{ borderColor: '#CBD5E1' }}>
            <p className="font-merriweather text-lg font-bold leading-snug">
              Hukum Korporasi, Agraria & Pajak
            </p>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-700">
            <span>Jalan El Tari, Kupang</span>
            <span className="font-semibold" style={{ color: accent }}>
              Konsultasi Privat
            </span>
          </div>
        </div>
      );

    case 'kargo-timur-express':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: '#FFFFFF' }}
        >
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="font-bold" style={{ color: '#EAB308' }}>
              KARGO TIMUR EXPRESS
            </span>
            <span className="px-2 py-0.5 rounded bg-blue-600 text-white">KTE-2601</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto font-mono text-xs tabular-nums">
            <div className="bg-slate-800/90 p-2 rounded border border-slate-700">
              <div className="text-[10px] text-slate-400">RUTE</div>
              <div className="font-semibold">SUB - KOE</div>
            </div>
            <div className="bg-slate-800/90 p-2 rounded border border-slate-700">
              <div className="text-[10px] text-slate-400">MODA</div>
              <div className="font-semibold">LAUT/UDARA</div>
            </div>
            <div className="bg-slate-800/90 p-2 rounded border border-slate-700">
              <div className="text-[10px] text-slate-400">TARIF</div>
              <div className="font-semibold text-yellow-400">LIVE</div>
            </div>
          </div>
        </div>
      );

    case 'cendana-autorent':
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: '#F4F4F5' }}
        >
          <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase">
            <span>CENDANA AUTO RENT</span>
            <span className="px-2 py-0.5 rounded text-white" style={{ backgroundColor: accent }}>
              24 JAM EL TARI
            </span>
          </div>
          <div className="my-auto">
            <p className="font-space text-xl font-bold">
              Innova Zenix, Fortuner 4x4 & Hiace
            </p>
            <p className="text-xs text-zinc-300 mt-1">
              Toggle Lepas Kunci / Dengan Sopir
            </p>
          </div>
          <div className="flex gap-2 text-[11px] font-mono text-zinc-300">
            <span className="border border-zinc-700 px-2 py-0.5 rounded">MPV</span>
            <span className="border border-zinc-700 px-2 py-0.5 rounded">4x4</span>
            <span className="border border-zinc-700 px-2 py-0.5 rounded">Minibus</span>
          </div>
        </div>
      );

    default:
      return (
        <div
          className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between border-b border-slate-200"
          style={{ backgroundColor: bg, color: '#18181B' }}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-zinc-600">
            <span>RUANG TEDUH STUDIO</span>
            <span style={{ color: accent }}>ARSITEKTUR</span>
          </div>
          <div className="my-auto flex items-end justify-between gap-3">
            <div>
              <p className="font-cormorant text-2xl font-semibold">
                Hunian Tropis & Interior
              </p>
              <p className="text-xs text-zinc-600 mt-1">
                Spek Material + Estimator Luas m2
              </p>
            </div>
            <div className="w-12 h-12 border border-zinc-300 bg-stone-100 shrink-0 grid grid-cols-2 gap-0.5 p-1">
              <span className="bg-zinc-800 block" />
              <span className="bg-amber-700 block" />
              <span className="bg-stone-300 block" />
              <span className="bg-zinc-800 block" />
            </div>
          </div>
        </div>
      );
  }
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
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Header Korporat */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="h-6 w-6"
                fill="none"
              >
                <rect x="4" y="4" width="10" height="10" fill="currentColor" />
                <rect x="18" y="4" width="10" height="10" stroke="currentColor" strokeWidth="2.5" />
                <rect x="4" y="18" width="24" height="10" fill="#2563EB" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-950">
                PT Sivilize Corp Indonesia
              </div>
              <div className="text-xs text-slate-600">
                Katalog Portofolio & Konsep Industri
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="https://sivilizecorp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <span>Web Induk</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/6281338219957?text=Halo%20PT%20Sivilize%20Corp%2C%20saya%20baru%20melihat%20Katalog%20Showcase%20Web%20dan%20ingin%20konsultasi%20pembuatan%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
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
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 mb-5">
              <Layers className="h-3.5 w-3.5 text-blue-600" />
              <span>10 Website Konsep Interaktif Siap Uji Coba</span>
            </div>
            <h1 className="font-space text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12]">
              Bukti nyata kualitas desain, kecepatan, dan fitur di berbagai sektor bisnis.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
              Setiap website di bawah ini adalah studi kasus fiktif dengan identitas visual,
              tata letak, dan fitur kalkulator atau pemesanan yang berfungsi penuh. Klik
              salah satu untuk melihat langsung pengalaman pengguna yang kami bangun di PT
              Sivilize Corp Indonesia.
            </p>
          </div>

          {/* Ringkasan Angka */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Konsep Industri', value: '10 Demo Live' },
              { label: 'Fokus Pasar', value: 'Indonesia & NTT' },
              { label: 'Fitur Interaktif', value: '100% Berfungsi' },
              { label: 'Akses Perangkat', value: 'Mobile & Desktop' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="text-xs font-medium text-slate-600">{stat.label}</div>
                <div className="mt-1 text-lg font-bold text-slate-950">{stat.value}</div>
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
                  className={`min-h-[44px] rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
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
              Cari industri, kota, atau nama brand
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari travel, kontraktor, klinik..."
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <p className="text-base font-semibold text-slate-900">
              Tidak ada demo yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-slate-950 px-4 text-sm font-medium text-white"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-slate-300 transition-all duration-200"
              >
                <Link href={`/demo/${item.slug}`} className="block focus:outline-none">
                  <MiniPreview item={item} />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-600 mb-2">
                    <span className="font-semibold text-blue-700">{item.industryTag}</span>
                    <span className="font-mono">{item.yearLabel}</span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-950 tracking-tight">
                    {item.brandName}
                  </h2>

                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    <span>{item.location}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-700 leading-relaxed flex-1">
                    {item.summary}
                  </p>

                  <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800 flex items-start gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Fitur Aktif:</strong> {item.interactiveFeature}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5" aria-label="Palet warna demo">
                      {item.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-4 w-4 rounded-full border border-slate-300"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>

                    <Link
                      href={`/demo/${item.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white group-hover:bg-blue-700 transition-colors"
                    >
                      <span>Buka Demo Live</span>
                      <ArrowUpRight className="h-4 w-4" />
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
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-base font-bold text-white">
              <Building2 className="h-5 w-5 text-blue-400" />
              <span>PT Sivilize Corp Indonesia</span>
            </div>
            <p className="text-sm text-slate-300">
              Kelurahan Fatululi, Kecamatan Oebobo, Kota Kupang, Nusa Tenggara Timur | NIB:
              0207260103661
            </p>
            <p className="text-xs text-slate-400">
              Seluruh nama brand di halaman showcase ini adalah konsep fiktif untuk demonstrasi
              kemampuan teknis dan desain web.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://sivilizecorp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
            >
              <span>Kunjungi sivilizecorp.com</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              <span>WhatsApp +62 813-3821-9957</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
