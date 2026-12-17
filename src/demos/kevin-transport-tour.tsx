'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronDown, MapPin, Minus, Plus, Ship, Users } from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'kevin-transport-tour';

const PACKAGES = [
  {
    id: 'bajo-3d2n',
    route: 'Labuan Bajo',
    title: 'Sailing Trip Labuan Bajo & Komodo 3H2M',
    duration: '3 Hari 2 Malam',
    basePerPax: 2850000,
    image: DEMO_IMAGES.kevinBajo,
    spots: 'Pulau Padar, Pink Beach, Taman Nasional Komodo, Taka Makassar, Manta Point',
  },
  {
    id: 'komodo-1day',
    route: 'Labuan Bajo',
    title: 'Speedboat Day Trip Komodo & Padar',
    duration: '1 Hari Penuh (06.00 - 17.30)',
    basePerPax: 1450000,
    image: DEMO_IMAGES.kevinKomodo,
    spots: '6 destinasi unggulan dengan kapal cepat khusus dari Pelabuhan Labuan Bajo',
  },
  {
    id: 'timor-overland',
    route: 'Pulau Timor',
    title: 'Overland Tour Kupang - Camplong - Kolbano - Soe',
    duration: '2 Hari 1 Malam',
    basePerPax: 980000,
    image: DEMO_IMAGES.kevinKupang,
    spots: 'Air Terjun Oenesu, Goa Kristal, Batu Warna Pantai Kolbano, Kampung Adat Boti',
  },
];

const ITINERARIES = [
  {
    id: 'it-bajo',
    title: 'Jadwal Harian: Sailing Liveaboard 3H2M Labuan Bajo',
    image: DEMO_IMAGES.kevinBajo,
    days: [
      'Hari 1: Jemput Bandara Komodo, Pulau Kelor (trekking bukit), snorkeling Pulau Manjarite, bermalam di kapal area Kalong melihat kelelawar senja.',
      'Hari 2: Sunrise puncak Pulau Padar, bersantai di Long Pink Beach, trekking Komodo bersama ranger di Pulau Komodo, berenang bersama Pari Manta.',
      'Hari 3: Snorkeling perairan jernih Pulau Kanawa, makan siang di kapal, kembali ke Pelabuhan Labuan Bajo pukul 14.30 WITA.',
    ],
  },
  {
    id: 'it-kupang',
    title: 'Jadwal Harian: Eksplorasi Pesisir Kupang & Timor Tengah Selatan',
    image: DEMO_IMAGES.kevinKupang,
    days: [
      'Hari 1: Penjemputan di Kupang pukul 07.30 WITA menuju Pantai Batu Warna Kolbano dan menikmati santap siang lokal ikan bakar segar.',
      "Hari 2: Mengunjungi Hutan Mamar Camplong atau Cagar Alam Fatumnasi sebelum kembali ke Kota Kupang untuk berburu oleh-oleh se'i dan tenun ikat.",
    ],
  },
];

const FAQS = [
  {
    q: 'Apakah penjemputan bisa dari hotel di Kota Kupang maupun Bandara Labuan Bajo?',
    a: 'Bisa. Untuk paket darat Pulau Timor kami jemput di Kota Kupang/Bandara El Tari, sedangkan pelayaran Komodo kami koordinasikan penjemputan dari Bandara Komodo atau hotel sekitar Labuan Bajo.',
  },
  {
    q: 'Bagaimana perhitungan biaya untuk rombongan kantor lebih dari 10 orang?',
    a: 'Rombongan 10 orang ke atas otomatis mendapatkan potongan biaya per peserta pada kalkulator layanan atau dapat meminta penawaran carter kapal Phinisi penuh.',
  },
  {
    q: 'Apakah tiket masuk Taman Nasional Komodo sudah termasuk?',
    a: 'Paket meliputi penginapan kapal, makan 3 kali sehari, air mineral, alat snorkeling, dan pemandu wisata. Tiket resmi KLHK dibayar sesuai tarif KTP WNI atau paspor WNA saat registrasi pelabuhan.',
  },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export function KevinTransportTourDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [routeFilter, setRouteFilter] = useState<'Semua' | 'Labuan Bajo' | 'Pulau Timor'>('Semua');
  const [selectedPkgId, setSelectedPkgId] = useState('bajo-3d2n');
  const [pax, setPax] = useState(4);
  const [tier, setTier] = useState<'Standar' | 'Private'>('Standar');
  const [openFaq, setOpenFaq] = useState(0);

  const visiblePackages =
    routeFilter === 'Semua' ? PACKAGES : PACKAGES.filter((p) => p.route === routeFilter);
  const activePkg = PACKAGES.find((p) => p.id === selectedPkgId) ?? PACKAGES[0];
  const groupDiscount = pax >= 8 ? 0.9 : 1;
  const tierMultiplier = tier === 'Private' ? 1.35 : 1;
  const perPax = Math.round(activePkg.basePerPax * tierMultiplier * groupDiscount);
  const totalBudget = perPax * pax;

  const handleBookTour = () => {
    saveDraft(SLUG, {
      itemTitle: `${activePkg.title} (${tier})`,
      details: `${pax} peserta | ${activePkg.duration}`,
      estimatedTotal: formatRp(totalBudget),
      updatedAt: new Date().toISOString(),
    });
    router.push(`/demo/${SLUG}/kontak`);
  };

  const navItems: { key: DemoSubpage; label: string; href: string }[] = [
    { key: 'beranda', label: 'Beranda', href: `/demo/${SLUG}` },
    { key: 'tentang', label: showcase.navLabels.tentang, href: `/demo/${SLUG}/tentang` },
    { key: 'layanan', label: showcase.navLabels.layanan, href: `/demo/${SLUG}/layanan` },
    { key: 'galeri', label: showcase.navLabels.galeri, href: `/demo/${SLUG}/galeri` },
    { key: 'kontak', label: showcase.navLabels.kontak, href: `/demo/${SLUG}/kontak` },
  ];

  return (
    <div className="min-h-screen bg-[#EFE9DC] text-[#0F2A38]">
      {/* Warm Sand Editorial Travel Header */}
      <header className="sticky top-0 z-40 border-b border-[#0F2A38]/20 bg-[#EFE9DC]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-2.5">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-fraunces text-xl font-bold leading-tight text-[#0F2A38]">
                Kevin Transport &amp; Tour
              </div>
              <div className="text-xs text-[#0F2A38]/70">Kupang &amp; Labuan Bajo, NTT</div>
            </div>
          </Link>

          <nav aria-label="Navigasi Kevin Tour" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#0F2A38] text-[#EFE9DC]'
                      : 'text-[#0F2A38] hover:bg-[#0F2A38]/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        {page === 'beranda' && (
          <>
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-block border-b-2 border-[#C85A32] pb-1 text-xs font-bold text-[#C85A32]">
                  Operator Tur Darat Timor &amp; Pelayaran Flores
                </div>
                <h1 className="font-fraunces text-4xl font-bold leading-[1.12] sm:text-5xl text-balance">
                  Menjelajah sisi terbaik Nusa Tenggara Timur dengan rute teruji.
                </h1>
                <p className="text-base leading-relaxed text-[#0F2A38]/85 max-w-[55ch]">
                  Mulai dari perjalanan darat menyusuri pesisir selatan Timor hingga berlayar dengan
                  kapal Phinisi ke Kepulauan Komodo bersama pemandu berpengalaman.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#C85A32] px-6 text-sm font-bold text-white hover:bg-[#A94724] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    <span>Hitung Estimasi Biaya Grup</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/galeri`}
                    className="inline-flex min-h-[48px] items-center rounded-md border border-[#0F2A38] px-5 text-sm font-semibold text-[#0F2A38] hover:bg-[#0F2A38] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Baca Jadwal Harian
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.kevinBajo}
                    alt="Pelayaran Labuan Bajo Kevin Transport & Tour"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.kevinKomodo}
                    alt="Wisata Pulau Komodo dan Padar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.kevinKupang}
                    alt="Tur Daratan Timor Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Magazine Highlights */}
            <section className="border-t border-[#0F2A38]/20 bg-[#E6DFCE]">
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PACKAGES.map((pkg) => (
                  <article key={pkg.id} className="bg-[#EFE9DC] border border-[#0F2A38]/20 p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-xs font-bold text-[#C85A32]">{pkg.route} / {pkg.duration}</div>
                      <h2 className="font-fraunces text-xl font-bold mt-1">{pkg.title}</h2>
                      <p className="mt-2 text-sm text-[#0F2A38]/80">{pkg.spots}</p>
                    </div>
                    <div className="border-t border-[#0F2A38]/15 pt-3 flex items-center justify-between">
                      <span className="font-mono text-base font-bold tabular-nums">
                        Mulai {formatRp(pkg.basePerPax)}
                      </span>
                      <Link
                        href={`/demo/${SLUG}/layanan`}
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className="text-xs font-bold text-[#C85A32] underline underline-offset-4"
                      >
                        Atur Peserta &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-[#0F2A38]/20 pb-6 space-y-3">
              <h1 className="font-fraunces text-3xl font-bold sm:text-4xl">
                Mengenal Kevin Transport &amp; Tour Kupang
              </h1>
              <p className="text-base leading-relaxed text-[#0F2A38]/85 max-w-[65ch]">
                Bermula dari layanan transportasi perjalanan dinas dan antar-jemput wisatawan di Kupang,
                kami berkembang menghubungkan jalur wisata darat Timor dengan pelayaran Labuan Bajo secara langsung
                tanpa perantara makelar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="bg-white/75 border border-[#0F2A38]/20 p-5 space-y-2">
                <Ship className="h-5 w-5 text-[#C85A32]" />
                <div className="font-bold text-sm">Kapal Terverifikasi Syahbandar</div>
                <p className="text-xs text-[#0F2A38]/80">
                  Seluruh armada laut mengantongi izin berlayar resmi KSOP Labuan Bajo lengkap dengan jaket pelampung dan sekoci.
                </p>
              </div>
              <div className="bg-white/75 border border-[#0F2A38]/20 p-5 space-y-2">
                <Users className="h-5 w-5 text-[#C85A32]" />
                <div className="font-bold text-sm">Cocok untuk Rombongan Kantor</div>
                <p className="text-xs text-[#0F2A38]/80">
                  Bisa menerbitkan invoice tagihan resmi perusahaan dan menyesuaikan jadwal acara gathering Anda.
                </p>
              </div>
              <div className="bg-white/75 border border-[#0F2A38]/20 p-5 space-y-2">
                <MapPin className="h-5 w-5 text-[#C85A32]" />
                <div className="font-bold text-sm">Kantor Operasional Nyata di NTT</div>
                <p className="text-xs text-[#0F2A38]/80">
                  Didukung tim darat langsung di Kota Kupang sehingga perubahan jadwal penerbangan cepat ditangani.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-fraunces text-2xl font-bold">Pertanyaan Umum Calon Wisatawan</h2>
              <div className="divide-y divide-[#0F2A38]/20 border border-[#0F2A38]/20 bg-white/80">
                {FAQS.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3 text-left text-sm font-bold hover:bg-white"
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`h-4 w-4 shrink-0 ${open ? 'rotate-180 text-[#C85A32]' : ''}`} />
                      </button>
                      {open && (
                        <div className="border-t border-[#0F2A38]/15 px-5 py-4 text-sm leading-relaxed text-[#0F2A38]/85">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#0F2A38]/20 pb-5">
              <div>
                <h1 className="font-fraunces text-3xl font-bold sm:text-4xl">
                  Paket Tur &amp; Estimator Anggaran Grup
                </h1>
                <p className="mt-1 text-sm text-[#0F2A38]/80">
                  Pilih rute wisata dan atur jumlah peserta untuk melihat estimasi biaya perjalanan Anda.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'Labuan Bajo', 'Pulau Timor'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRouteFilter(r)}
                    className={`min-h-[44px] rounded-md px-4 text-xs font-bold border ${
                      routeFilter === r
                        ? 'border-[#0F2A38] bg-[#0F2A38] text-[#EFE9DC]'
                        : 'border-[#0F2A38]/30 bg-white/70 text-[#0F2A38]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                {visiblePackages.map((pkg) => {
                  const active = pkg.id === activePkg.id;
                  return (
                    <article
                      key={pkg.id}
                      className={`grid grid-cols-1 sm:grid-cols-12 border bg-white/85 ${
                        active ? 'border-2 border-[#C85A32]' : 'border-[#0F2A38]/20'
                      }`}
                    >
                      <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden ring-1 ring-inset ring-black/10">
                        <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="sm:col-span-7 p-5 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#C85A32]">{pkg.duration}</div>
                          <h2 className="font-fraunces text-xl font-bold mt-0.5">{pkg.title}</h2>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#0F2A38]/80">{pkg.spots}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#0F2A38]/15 pt-3">
                          <span className="font-mono text-base font-bold tabular-nums">
                            {formatRp(pkg.basePerPax)} / pax
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedPkgId(pkg.id)}
                            className={`min-h-[40px] rounded-md px-4 text-xs font-bold active:scale-[0.96] transition-transform duration-150 ease-out ${
                              active
                                ? 'bg-[#C85A32] text-white'
                                : 'bg-[#0F2A38] text-white hover:bg-[#C85A32]'
                            }`}
                          >
                            {active ? 'Dipilih' : 'Hitung Paket'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 lg:sticky lg:top-24 border border-[#0F2A38]/25 bg-white p-6 space-y-5">
                <div className="border-b border-[#0F2A38]/15 pb-3">
                  <div className="text-xs font-bold text-[#C85A32]">Estimator Biaya Rombongan</div>
                  <h2 className="font-fraunces text-xl font-bold mt-0.5">{activePkg.title}</h2>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold">Jenis Keberangkatan</div>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Standar', 'Private'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTier(t)}
                        className={`min-h-[44px] rounded-md border text-xs font-bold ${
                          tier === t
                            ? 'border-[#C85A32] bg-[#C85A32] text-white'
                            : 'border-[#0F2A38]/25 bg-[#EFE9DC]/60 text-[#0F2A38]'
                        }`}
                      >
                        {t === 'Standar' ? 'Open / Gabungan' : 'Private Charter'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border border-[#0F2A38]/20 bg-[#EFE9DC]/60 p-3">
                  <span className="text-xs font-bold">Jumlah Peserta</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Kurangi peserta"
                      onClick={() => setPax((p) => Math.max(2, p - 1))}
                      className="flex h-10 w-10 items-center justify-center border border-[#0F2A38]/25 bg-white"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-16 text-center font-mono text-sm font-bold tabular-nums">
                      {pax} Org
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah peserta"
                      onClick={() => setPax((p) => Math.min(24, p + 1))}
                      className="flex h-10 w-10 items-center justify-center border border-[#0F2A38]/25 bg-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {pax >= 8 && (
                  <div className="border border-emerald-700/30 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900">
                    Potongan rombongan 10% otomatis aktif untuk grup 8 peserta ke atas.
                  </div>
                )}

                <div className="space-y-2 border-t border-[#0F2A38]/15 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span>Biaya per Peserta</span>
                    <span className="font-mono font-semibold tabular-nums">{formatRp(perPax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold">
                    <span>Estimasi Total Grup ({pax} Org)</span>
                    <span className="font-mono text-xl text-[#C85A32] tabular-nums">
                      {formatRp(totalBudget)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookTour}
                  className="min-h-[48px] w-full rounded-md bg-[#C85A32] px-5 text-sm font-bold text-white hover:bg-[#A94724] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Ajukan Jadwal Tur Ini &rarr;
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-[#0F2A38]/20 pb-5">
              <h1 className="font-fraunces text-3xl font-bold sm:text-4xl">
                Rincian Jadwal Harian (Itinerary Resmi)
              </h1>
              <p className="mt-1.5 text-sm text-[#0F2A38]/80 max-w-[65ch]">
                Panduan jam dan titik singgah wisata agar rombongan dapat merencanakan penerbangan dengan tepat.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {ITINERARIES.map((it) => (
                <article key={it.id} className="border border-[#0F2A38]/25 bg-white p-6 space-y-4">
                  <div className="aspect-[16/9] overflow-hidden ring-1 ring-inset ring-black/10">
                    <img src={it.image} alt={it.title} className="h-full w-full object-cover" />
                  </div>
                  <h2 className="font-fraunces text-xl font-bold">{it.title}</h2>
                  <ol className="space-y-3 text-sm leading-relaxed text-[#0F2A38]/85 list-decimal pl-5">
                    {it.days.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    onClick={() => {
                      saveDraft(SLUG, {
                        itemTitle: it.title,
                        details: 'Permintaan itinerary sesuai jadwal harian resmi',
                        estimatedTotal: 'Menyesuaikan jumlah peserta',
                        updatedAt: new Date().toISOString(),
                      });
                      router.push(`/demo/${SLUG}/kontak`);
                    }}
                    className="min-h-[44px] w-full rounded-md bg-[#0F2A38] text-xs font-bold text-white hover:bg-[#C85A32] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Pesan Rute Sesuai Jadwal Ini
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="KEVIN"
            theme="light"
            accentBgClass="bg-[#C85A32] hover:bg-[#A94724]"
            headingFontClass="font-fraunces"
            address={showcase.address}
            hours="Setiap Hari, 07.00 - 21.00 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Pemesanan Tur & Penjemputan Bandara"
            pageIntro="Daftarkan tanggal keberangkatan dan perkiraan jumlah peserta untuk mengunci kuota kapal atau kendaraan wisata."
            formTitle="Formulir Pengajuan Jadwal Wisata"
            nameLabel="Nama Ketua Rombongan"
            namePlaceholder="Contoh: Rika Nussy / Rombongan Kantor Kupang"
            dateLabel="Tanggal Keberangkatan"
            notesPlaceholder="Informasi jam kedatangan pesawat atau permintaan khusus menu makanan halal..."
            submitLabel="Ajukan Jadwal Perjalanan"
            defaultSummary="Sailing Trip Labuan Bajo & Komodo 3H2M (4 Peserta)"
            defaultTotal="Rp 11.400.000"
            highlights={[
              'Tersedia koordinasi langsung di Kupang dan pelabuhan Labuan Bajo.',
              'Dapat mengatur perjalanan khusus kantor atau keluarga besar.',
            ]}
          />
        )}
      </main>

      <footer className="border-t border-[#0F2A38]/20 bg-[#0F2A38] text-[#EFE9DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-xs">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-fraunces text-base font-bold">Kevin Transport &amp; Tour Kupang</div>
              <div className="mt-1 text-[#EFE9DC]/75">Kota Kupang &amp; Labuan Bajo, Nusa Tenggara Timur</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            {navItems.map((n) => (
              <Link key={n.key} href={n.href} className="hover:text-white underline-offset-4 hover:underline">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
