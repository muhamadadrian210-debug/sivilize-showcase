'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Ship,
  Users,
} from 'lucide-react';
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

const DIVISIONS = [
  {
    icon: Ship,
    title: 'Pelayaran Liveaboard & Speedboat Komodo',
    desc: 'Pengaturan kapal Phinisi kabin AC maupun speedboat harian langsung dari dermaga Labuan Bajo dengan izin berlayar KSOP.',
  },
  {
    icon: Compass,
    title: 'Overland Wisata Daratan Timor',
    desc: 'Ekspedisi kendaraan bersih ber-AC menjangkau pesisir Kolbano, Cagar Alam Fatumnasi, hingga jalur lintas Atambua.',
  },
  {
    icon: Users,
    title: 'Rombongan Dinas & Corporate Gathering',
    desc: 'Penanganan penuh jadwal tamu perusahaan mulai dari penjemputan El Tari, hotel, konsumsi lokal, hingga invoice resmi.',
  },
];

const BOOKING_FLOW = [
  { step: '01', title: 'Pilih Rute & Jumlah Peserta', desc: 'Sesuaikan destinasi Timor atau Flores pada kalkulator paket untuk menghitung perkiraan biaya.' },
  { step: '02', title: 'Konfirmasi Tanggal & Tiket Tiba', desc: 'Tim Kupang mengecek ketersediaan kapal atau unit kendaraan sesuai jadwal penerbangan Anda.' },
  { step: '03', title: 'Penjemputan Bandara / Hotel', desc: 'Pemandu menjemput di Bandara El Tari Kupang maupun Bandara Komodo Labuan Bajo tanpa makelar.' },
  { step: '04', title: 'Pendampingan Penuh Selama Tur', desc: 'Nikmati perjalanan dengan rincian jadwal harian pasti hingga pengantaran kembali ke bandara.' },
];

const TRAVELER_REVIEWS = [
  {
    segment: 'Rombongan Gathering Perusahaan (16 Orang)',
    quote: 'Mulai dari transportasi darat sampai sewa satu kapal Phinisi berjalan sesuai jam, tidak ada biaya tambahan mendadak saat berlayar.',
    author: 'Koordinator Acara Perusahaan Swasta Jakarta',
  },
  {
    segment: 'Wisata Keluarga Kupang - Kolbano',
    quote: 'Sopir dan pemandunya sangat ramah menjelaskan sejarah kampung adat Timor serta membantu memilih tempat makan ikan segar lokal.',
    author: 'Keluarga Wisatawan Asal Bandung',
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
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-fraunces text-xl font-bold leading-tight text-[#0F2A38]">
                Kevin Transport &amp; Tour
              </div>
              <div className="text-xs text-[#0F2A38]/75">Operator Tur Kupang &amp; Labuan Bajo</div>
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
            {/* Section 1: Full-Bleed Editorial Sea & Horizon Travel Hero */}
            <section className="relative overflow-hidden bg-[#0F2A38] text-[#EFE9DC]">
              <img
                src={DEMO_IMAGES.kevinBajo}
                alt="Pelayaran Kepulauan Komodo Labuan Bajo Kevin Transport"
                className="absolute inset-0 h-full w-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A38] via-[#0F2A38]/70 to-[#0F2A38]/30" />

              <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24 grid grid-cols-1 gap-8 lg:grid-cols-12 items-end">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-block border-l-4 border-[#C85A32] pl-3 text-xs font-bold text-[#F5B096]">
                    Operator Tur Resmi Timor &amp; Flores | Oesapa Selatan, Kota Kupang
                  </div>
                  <h1 className="font-fraunces text-4xl font-bold leading-[1.1] sm:text-6xl text-balance">
                    Menjelajah pesisir selatan Timor hingga pelayaran Komodo bersama operator lokal NTT.
                  </h1>
                  <p className="text-base leading-relaxed text-[#EFE9DC]/90 max-w-[58ch]">
                    Menghubungkan transportasi darat terpercaya di Kupang dengan pelayaran liveaboard
                    kapal Phinisi Labuan Bajo secara langsung tanpa perantara pihak ketiga.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#C85A32] px-6 text-sm font-bold text-white hover:bg-[#A94724] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Hitung Biaya Rombongan</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[48px] items-center rounded-md border border-[#EFE9DC]/50 bg-black/25 px-5 text-sm font-semibold text-[#EFE9DC] hover:border-white"
                    >
                      Lihat Jadwal Harian (Itinerary)
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Profil Perusahaan & Dual Destination Plates */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs font-bold text-[#C85A32]">Tentang Kevin Transport &amp; Tour</div>
                <h2 className="font-fraunces text-3xl font-bold leading-snug">
                  Berbasis di Kota Kupang dengan jaringan kapal resmi di Pelabuhan Labuan Bajo.
                </h2>
                <p className="text-sm leading-relaxed text-[#0F2A38]/85">
                  Berkantor di Jl. Venus 2 No. 1, Kelapa Lima, Kota Kupang, perusahaan kami menangani
                  perjalanan keluarga, tamu penelitian, serta gathering instansi ke rute eksotis NTT.
                  Seluruh keberangkatan laut menggunakan kapal berizin resmi KSOP lengkap dengan perlengkapan keselamatan.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold">
                  <div className="flex items-center gap-2 border border-[#0F2A38]/20 bg-white/70 p-3">
                    <CheckCircle2 className="h-4 w-4 text-[#C85A32] shrink-0" />
                    <span>Koordinasi langsung tim Kupang &amp; Labuan Bajo</span>
                  </div>
                  <div className="flex items-center gap-2 border border-[#0F2A38]/20 bg-white/70 p-3">
                    <CheckCircle2 className="h-4 w-4 text-[#C85A32] shrink-0" />
                    <span>Diskon rombongan kantor mulai 8 peserta</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/demo/${SLUG}/tentang`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#C85A32] hover:underline underline-offset-4"
                  >
                    <span>Baca Profil, Visi Misi &amp; FAQ Wisata</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                <div className="aspect-[4/5] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.kevinKomodo}
                    alt="Wisata Pulau Komodo dan Padar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.kevinKupang}
                    alt="Tur Daratan Timor Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Section 3: 3 Divisi Wisata */}
            <section className="border-y border-[#0F2A38]/20 bg-[#E6DFCE]">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-8">
                <div className="border-b border-[#0F2A38]/20 pb-4">
                  <div className="text-xs font-bold text-[#C85A32]">Bidang Usaha</div>
                  <h2 className="font-fraunces text-3xl font-bold mt-1">Tiga Layanan Utama Perjalanan NTT</h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {DIVISIONS.map((d) => {
                    const Icon = d.icon;
                    return (
                      <article key={d.title} className="bg-[#EFE9DC] border border-[#0F2A38]/20 p-6 space-y-3">
                        <Icon className="h-6 w-6 text-[#C85A32]" />
                        <h3 className="font-fraunces text-xl font-bold">{d.title}</h3>
                        <p className="text-sm leading-relaxed text-[#0F2A38]/80">{d.desc}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Section 4: Paket Tur Populer */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#0F2A38]/20 pb-4">
                <div>
                  <div className="text-xs font-bold text-[#C85A32]">Pilihan Rute</div>
                  <h2 className="font-fraunces text-3xl font-bold">Paket Tur Kupang &amp; Komodo</h2>
                </div>
                <Link href={`/demo/${SLUG}/layanan`} className="text-xs font-bold text-[#C85A32] underline underline-offset-4">
                  Buka Kalkulator Biaya Grup &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {PACKAGES.map((pkg) => (
                  <article key={pkg.id} className="bg-white/80 border border-[#0F2A38]/20 flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/10">
                      <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-xs font-bold text-[#C85A32]">{pkg.route} / {pkg.duration}</div>
                        <h3 className="font-fraunces text-xl font-bold mt-1">{pkg.title}</h3>
                        <p className="mt-2 text-xs text-[#0F2A38]/80">{pkg.spots}</p>
                      </div>
                      <div className="border-t border-[#0F2A38]/15 pt-3 flex items-center justify-between">
                        <span className="font-mono text-base font-bold tabular-nums">
                          {formatRp(pkg.basePerPax)} / pax
                        </span>
                        <Link
                          href={`/demo/${SLUG}/layanan`}
                          onClick={() => setSelectedPkgId(pkg.id)}
                          className="text-xs font-bold text-[#C85A32] underline underline-offset-4"
                        >
                          Atur Peserta &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 5 & 6: Alur Pemesanan & Ulasan */}
            <section className="border-t border-[#0F2A38]/20 bg-[#E6DFCE]">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-12">
                <div className="space-y-6">
                  <h2 className="font-fraunces text-3xl font-bold">Empat Tahap Pengaturan Perjalanan</h2>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {BOOKING_FLOW.map((b) => (
                      <div key={b.step} className="bg-[#EFE9DC] border border-[#0F2A38]/20 p-5 space-y-2">
                        <div className="font-mono text-xs font-bold text-[#C85A32]">Tahap {b.step}</div>
                        <h3 className="font-fraunces text-lg font-bold">{b.title}</h3>
                        <p className="text-xs leading-relaxed text-[#0F2A38]/80">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {TRAVELER_REVIEWS.map((tr) => (
                    <blockquote key={tr.segment} className="bg-white border border-[#0F2A38]/20 p-6 space-y-3">
                      <div className="text-xs font-bold text-[#C85A32]">{tr.segment}</div>
                      <p className="text-sm leading-relaxed text-[#0F2A38]">&ldquo;{tr.quote}&rdquo;</p>
                      <footer className="text-xs text-[#0F2A38]/70 border-t border-[#0F2A38]/15 pt-2">{tr.author}</footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 7: Final CTA */}
            <section className="bg-[#0F2A38] text-[#EFE9DC]">
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <h2 className="font-fraunces text-2xl sm:text-3xl font-bold">
                    Susun tanggal perjalanan tim kantor atau keluarga Anda bersama tim lokal kami.
                  </h2>
                  <p className="text-sm text-[#EFE9DC]/80">
                    Konsultasikan kombinasi rute darat Pulau Timor dan pelayaran Labuan Bajo sesuai jatah cuti Anda.
                  </p>
                </div>
                <Link
                  href={`/demo/${SLUG}/kontak`}
                  className="inline-flex min-h-[48px] shrink-0 items-center rounded-md bg-[#C85A32] px-6 text-sm font-bold text-white hover:bg-[#A94724]"
                >
                  Ajukan Jadwal Perjalanan
                </Link>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-[#0F2A38]/20 pb-6 space-y-3">
              <div className="text-xs font-bold text-[#C85A32]">Profil Perusahaan Wisata</div>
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
                <ShieldCheck className="h-5 w-5 text-[#C85A32]" />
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

      {/* 4-Column Travel Corporate Footer */}
      <footer className="border-t border-[#0F2A38]/20 bg-[#0F2A38] text-[#EFE9DC]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="font-fraunces text-base font-bold">Kevin Transport &amp; Tour Kupang</div>
            <p className="leading-relaxed text-[#EFE9DC]/75">
              Operator resmi tur wisata darat Pulau Timor hingga pelayaran Kepulauan Komodo di NTT.
            </p>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Navigasi</div>
            <ul className="space-y-2">
              {navItems.map((n) => (
                <li key={n.key}>
                  <Link href={n.href} className="hover:text-white underline-offset-4 hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Rute Populer</div>
            <ul className="space-y-2 text-[#EFE9DC]/75">
              <li>Sailing Komodo 3H2M Phinisi</li>
              <li>Speedboat Day Trip Padar</li>
              <li>Overland Kolbano &amp; Boti</li>
              <li>Carter Transportasi Rombongan</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Kantor &amp; Kontak</div>
            <div className="text-[#EFE9DC]/75">Jl. Venus 2 No. 1, Kelapa Lima, Kupang</div>
            <div className="text-[#EFE9DC]/75">Setiap Hari, 07.00 - 21.00 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-[#F5B096] hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
