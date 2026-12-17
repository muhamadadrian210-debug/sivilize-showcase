'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronDown, Minus, Plus, ShieldCheck, Ship, Users } from 'lucide-react';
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
    <div className="min-h-screen bg-[#EFE9DC] font-jakarta text-[#0F2A38]">
      {/* Warm Sand Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#0F2A38]/20 bg-[#EFE9DC]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-fraunces text-xl font-bold leading-tight text-[#0F2A38]">
                Kevin Transport &amp; Tour
              </div>
              <div className="text-xs text-[#0F2A38]/75">Oesapa Selatan, Kupang &amp; Labuan Bajo</div>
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
            {/* Image-First Grid Scenic Hero Stage */}
            <section className="relative overflow-hidden bg-[#0F2A38] text-[#EFE9DC]">
              <img
                src={DEMO_IMAGES.kevinBajo}
                alt="Pelayaran Kepulauan Komodo Labuan Bajo Kevin Transport"
                className="absolute inset-0 h-full w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A38]/95 via-[#0F2A38]/55 to-transparent" />

              <div className="relative mx-auto max-w-6xl border-x border-white/20 px-4 py-10 sm:px-8 lg:py-14 grid grid-cols-1 gap-8 lg:grid-cols-12 items-end">
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs font-semibold text-[#F5B096]">
                    Berangkat dari Kupang dan Dermaga Labuan Bajo
                  </div>
                  <h1 className="font-fraunces text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl text-balance">
                    Perjalanan darat Timor hingga pelayaran Phinisi Komodo dari satu pintu lokal NTT.
                  </h1>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#A34321] px-6 text-sm font-bold text-white hover:bg-[#843418] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Hitung Biaya Rombongan</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[46px] items-center rounded-md border border-white/55 bg-black/25 px-5 text-sm font-semibold hover:border-white transition-colors duration-150"
                    >
                      Jadwal Harian Resmi
                    </Link>
                  </div>
                </div>

                {/* Secondary Interactive Route Card */}
                <div className="lg:col-span-5 border border-white/25 bg-[#0F2A38]/90 p-5 space-y-2.5">
                  <div className="text-xs font-semibold text-[#F5B096]">Rute aktif musim ini</div>
                  <div className="divide-y divide-white/15 text-xs">
                    {PACKAGES.map((pkg) => (
                      <Link
                        key={pkg.id}
                        href={`/demo/${SLUG}/layanan`}
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className="py-2.5 flex items-center justify-between gap-3 group hover:text-[#F5B096] transition-colors duration-150"
                      >
                        <span className="font-medium text-white group-hover:text-[#F5B096]">{pkg.title}</span>
                        <span className="font-mono font-bold tabular-nums text-[#F5B096] shrink-0">
                          {formatRp(pkg.basePerPax)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Asymmetric Magazine Destination Spreads */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center border-b border-[#0F2A38]/20 pb-12">
                <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.kevinKomodo}
                    alt="Taman Nasional Komodo dan Pulau Padar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="text-xs font-bold text-[#A34321]">Pelayaran Kepulauan Flores</div>
                  <h2 className="font-fraunces text-3xl font-bold leading-snug">
                    Liveaboard 3H2M dan Speedboat Day Trip langsung dari dermaga Labuan Bajo.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#0F2A38]/85">
                    Berbeda dari perantara daring di luar daerah, tim kami berkantor langsung di
                    Kupang serta memiliki mitra armada kapal berizin KSOP Labuan Bajo untuk menjaga
                    kepastian jadwal berlayar rombongan Anda.
                  </p>
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    onClick={() => setSelectedPkgId('bajo-3d2n')}
                    className="inline-flex min-h-[42px] items-center gap-2 text-sm font-bold text-[#A34321] underline underline-offset-4"
                  >
                    <span>Atur Peserta Sailing Komodo</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 space-y-4 lg:order-1 order-2">
                  <div className="text-xs font-bold text-[#A34321]">Ekspedisi Darat Pulau Timor</div>
                  <h2 className="font-fraunces text-3xl font-bold leading-snug">
                    Pantai Kolbano, Kampung Adat Boti &amp; Hutan Mamar Camplong.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#0F2A38]/85">
                    Berkantor di Jl. Venus 2 No. 1, Kelapa Lima, Kota Kupang, kami menyiapkan kendaraan
                    ber-AC beserta pengemudi yang paham budaya lokal dan kondisi medan perbukitan Timor.
                  </p>
                  <Link
                    href={`/demo/${SLUG}/tentang`}
                    className="inline-flex min-h-[42px] items-center gap-2 text-sm font-bold text-[#0F2A38] underline underline-offset-4"
                  >
                    <span>Baca Profil &amp; Pertanyaan Umum</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10 lg:order-2 order-1">
                  <img
                    src={DEMO_IMAGES.kevinKupang}
                    alt="Pesisir dan Wisata Darat Pulau Timor"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Kepastian Pelayaran & Izin KSOP Labuan Bajo */}
            <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
              <div className="grid grid-cols-1 gap-8 bg-[#0F2A38] text-[#EFE9DC] rounded-xl p-6 sm:p-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="text-xs font-bold text-[#F5B096]">Kepastian Pelayaran &amp; Izin KSOP Labuan Bajo</div>
                  <h2 className="font-fraunces text-2xl sm:text-3xl font-bold">
                    Koordinasi kantor resmi Kupang dengan mitra kapal laik laut terdaftar di syahbandar.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#EFE9DC]/85 max-w-[58ch]">
                    Jadwal harian dan kuota kabin kapal dikonfirmasi sebelum pelunasan untuk menjaga
                    ketepatan waktu rombongan dengan jadwal penerbangan Anda.
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                  <Link
                    href={`/demo/${SLUG}/galeri`}
                    className="inline-flex min-h-[44px] items-center rounded-md bg-[#A34321] px-5 text-xs font-bold text-white hover:bg-[#843418] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Jadwal Harian Resmi
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-white/40 px-5 text-xs font-bold text-white hover:border-white"
                  >
                    Pesan Jadwal Rombongan
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-[#0F2A38]/20 pb-6 space-y-3">
              <div className="text-xs font-bold text-[#A34321]">Profil Perusahaan Wisata</div>
              <h1 className="font-fraunces text-3xl font-bold sm:text-4xl">
                Mengenal Kevin Transport &amp; Tour Kupang
              </h1>
              <p className="text-base leading-relaxed text-[#0F2A38]/85 max-w-[65ch]">
                Bermula dari layanan transportasi perjalanan dinas dan antar-jemput wisatawan di Kupang,
                kami berkembang menghubungkan jalur wisata darat Timor dengan pelayaran Labuan Bajo secara langsung
                tanpa perantara makelar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="bg-white/80 border border-[#0F2A38]/20 p-6 space-y-2">
                <h2 className="font-fraunces text-xl font-bold">Visi Operator Wisata</h2>
                <p className="text-sm leading-relaxed text-[#0F2A38]/85">
                  Memperkenalkan keindahan daratan Timor hingga Taman Nasional Komodo dengan pelayanan
                  tepat waktu, aman, dan berorientasi keselamatan pelayaran.
                </p>
              </div>
              <div className="bg-white/80 border border-[#0F2A38]/20 p-6 space-y-2">
                <h2 className="font-fraunces text-xl font-bold">Misi Operasional</h2>
                <ul className="space-y-1.5 text-sm text-[#0F2A38]/85 list-disc pl-5">
                  <li>Mengutamakan armada transportasi berizin serta kapal laik laut terdaftar di syahbandar.</li>
                  <li>Menyajikan rincian biaya perjalanan yang jujur sejak tahap penawaran awal.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="bg-white/75 border border-[#0F2A38]/20 p-5 space-y-2">
                <Ship className="h-5 w-5 text-[#A34321]" />
                <div className="font-bold text-sm">Kapal Terverifikasi Syahbandar</div>
                <p className="text-xs text-[#0F2A38]/80">
                  Seluruh armada laut mengantongi izin berlayar resmi KSOP Labuan Bajo lengkap dengan jaket pelampung dan sekoci.
                </p>
              </div>
              <div className="bg-white/75 border border-[#0F2A38]/20 p-5 space-y-2">
                <Users className="h-5 w-5 text-[#A34321]" />
                <div className="font-bold text-sm">Cocok untuk Rombongan Kantor</div>
                <p className="text-xs text-[#0F2A38]/80">
                  Bisa menerbitkan invoice tagihan resmi perusahaan dan menyesuaikan jadwal acara gathering Anda.
                </p>
              </div>
              <div className="bg-white/75 border border-[#0F2A38]/20 p-5 space-y-2">
                <ShieldCheck className="h-5 w-5 text-[#A34321]" />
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
                        <ChevronDown className={`h-4 w-4 shrink-0 ${open ? 'rotate-180 text-[#A34321]' : ''}`} />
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
                        active ? 'border-2 border-[#A34321]' : 'border-[#0F2A38]/20'
                      }`}
                    >
                      <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden ring-1 ring-inset ring-black/10">
                        <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="sm:col-span-7 p-5 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#A34321]">{pkg.duration}</div>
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
                                ? 'bg-[#A34321] text-white'
                                : 'bg-[#0F2A38] text-white hover:bg-[#A34321]'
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
                  <div className="text-xs font-bold text-[#A34321]">Estimator Biaya Rombongan</div>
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
                            ? 'border-[#A34321] bg-[#A34321] text-white'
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
                    <span className="font-mono text-xl text-[#A34321] tabular-nums">
                      {formatRp(totalBudget)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookTour}
                  className="min-h-[48px] w-full rounded-md bg-[#A34321] px-5 text-sm font-bold text-white hover:bg-[#843418] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Ajukan Jadwal Tur Ini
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
                    className="min-h-[44px] w-full rounded-md bg-[#0F2A38] text-xs font-bold text-white hover:bg-[#A34321] active:scale-[0.96] transition-transform duration-150 ease-out"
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
            accentBgClass="bg-[#A34321] hover:bg-[#843418]"
            headingFontClass="font-fraunces"
            address="Jl. Venus 2 No. 1, Oesapa Selatan, Kelapa Lima, Kota Kupang, NTT"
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

      {/* Travel Editorial Footer */}
      <footer className="border-t border-[#0F2A38]/20 bg-[#0F2A38] text-[#EFE9DC] text-xs">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-fraunces text-base font-bold">Kevin Transport &amp; Tour Kupang</div>
              <div className="text-[#EFE9DC]/75 mt-0.5">Jl. Venus 2 No. 1, Oesapa Selatan, Kota Kupang</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 font-medium">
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
