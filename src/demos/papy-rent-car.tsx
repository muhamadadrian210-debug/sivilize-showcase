'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  KeyRound,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'papy-rent-car';

interface FleetItem {
  id: string;
  name: string;
  category: 'MPV' | 'SUV Premium' | 'Minibus';
  seats: number;
  transmission: string;
  year: number;
  priceSelfDrive: number;
  priceWithDriver: number;
  image: string;
  notes: string;
}

const FLEET: FleetItem[] = [
  {
    id: 'avanza',
    name: 'Toyota All New Avanza',
    category: 'MPV',
    seats: 7,
    transmission: 'Manual / Matic',
    year: 2024,
    priceSelfDrive: 350000,
    priceWithDriver: 550000,
    image: DEMO_IMAGES.papyAvanza,
    notes: 'Cocok untuk mobilitas kerja di Kota Kupang, irit BBM, kabin bersih bebas asap rokok.',
  },
  {
    id: 'innova',
    name: 'Toyota Kijang Innova Zenix',
    category: 'MPV',
    seats: 7,
    transmission: 'Automatic',
    year: 2025,
    priceSelfDrive: 700000,
    priceWithDriver: 950000,
    image: DEMO_IMAGES.papyHero,
    notes: 'Unit favorit tamu kementerian, kedinasan provinsi, dan perjalanan keluar kota.',
  },
  {
    id: 'fortuner',
    name: 'Toyota Fortuner VRZ 4x2',
    category: 'SUV Premium',
    seats: 7,
    transmission: 'Automatic',
    year: 2024,
    priceSelfDrive: 1200000,
    priceWithDriver: 1500000,
    image: DEMO_IMAGES.papyFortuner,
    notes: 'Ground clearance tinggi untuk rute perbukitan Soe, Kefa, Atambua, dan proyek lapangan.',
  },
  {
    id: 'hiace',
    name: 'Toyota HiAce Commuter',
    category: 'Minibus',
    seats: 14,
    transmission: 'Manual',
    year: 2024,
    priceSelfDrive: 0,
    priceWithDriver: 1350000,
    image: DEMO_IMAGES.papyHiace,
    notes: 'Khusus sewa dengan sopir berlisensi untuk rombongan kantor, gereja, dan wisata keluarga.',
  },
];

const DIVISIONS = [
  {
    icon: KeyRound,
    title: 'Sewa Harian Lepas Kunci',
    desc: 'Kendali penuh kendaraan tahun muda untuk kunjungan keluarga atau agenda kerja di area Kota & Kabupaten Kupang.',
  },
  {
    icon: Briefcase,
    title: 'Armada Dinas & Proyek Korporat',
    desc: 'Dukungan kontrak mingguan atau bulanan bagi tim konsultan, instansi pemerintah, dan pengawas lapangan lintas Timor.',
  },
  {
    icon: Compass,
    title: 'Paket Wisata Darat Pulau Timor',
    desc: 'Layanan kendaraan lengkap dengan pengemudi lokal menuju Kolbano, Fatumnasi, Soe, Kefamenanu, dan PLBN Motaain.',
  },
];

const HANDOVER_STEPS = [
  { step: '01', title: 'Pilih Unit & Durasi', desc: 'Tentukan jenis kendaraan serta opsi lepas kunci atau dengan pengemudi.' },
  { step: '02', title: 'Verifikasi Singkat Dokumen', desc: 'Konfirmasi KTP/SIM A aktif beserta jadwal tiba di hotel atau Bandara El Tari.' },
  { step: '03', title: 'Inspeksi Bersama Saat Serah Terima', desc: 'Unit diantar dalam kondisi bersih, tangki BBM terukur, dan dicek bersama penyewa.' },
  { step: '04', title: 'Dukungan Darurat 24 Jam di Jalan', desc: 'Tim garasi Papy di Maulafa siap membantu bila terjadi kendala teknis selama masa sewa.' },
];

const CLIENT_FEEDBACK = [
  {
    segment: 'Tim Kunjungan Kerja Jakarta',
    quote: 'Innova diantar tepat waktu di pintu kedatangan El Tari, kabin wangi dan kuitansi sewa langsung siap untuk laporan dinas.',
    author: 'Staf Teknis Kementerian PUPR, Kunjungan Kupang',
  },
  {
    segment: 'Kontraktor Survei Lintas Timor',
    quote: 'Selama 5 hari rute Kupang - Soe - Atambua memakai Fortuner dan sopir lokal, perjalanan aman meski melewati tanjakan berbatu.',
    author: 'Manajer Lapangan Perusahaan Energi NTT',
  },
];

const TOUR_PACKAGES = [
  {
    id: 'kupang-city',
    title: 'City Tour Kupang & Gua Kristal (12 Jam)',
    vehicle: 'Toyota Avanza + Sopir',
    price: 750000,
    image: DEMO_IMAGES.papyAvanza,
    spots: 'Pantai Lasiana, Air Terjun Oenesu, Gua Kristal Bolok, Pasar Malam Kampung Solor',
  },
  {
    id: 'kolbano-soe',
    title: 'Jelajah Pesisir Pantai Kolbano & Fatumnasi',
    vehicle: 'Toyota Innova Zenix + Sopir',
    price: 1250000,
    image: DEMO_IMAGES.papyHero,
    spots: 'Pantai Batu Warna Kolbano, Cagar Alam Mutis Fatumnasi, Kebun Jeruk Soe',
  },
  {
    id: 'atambua-dinas',
    title: 'Rute Kunjungan Kerja Kupang - Soe - Atambua (3 Hari)',
    vehicle: 'Toyota Fortuner + Sopir',
    price: 4200000,
    image: DEMO_IMAGES.papyFortuner,
    spots: 'Kefamenanu, PLBN Motaain, Bukit Fulan Fehan, fleksibel jadwal rapat',
  },
];

const FAQ_LIST = [
  {
    q: 'Apa syarat menyewa mobil lepas kunci di Papy Rent Car Kupang?',
    a: 'Penyewa wajib melampirkan foto e-KTP asli, SIM A yang masih aktif, tiket pesawat pulang-pergi atau identitas kantor bagi tamu dinas, serta deposit jaminan yang dikembalikan penuh saat serah terima unit.',
  },
  {
    q: 'Apakah unit bisa diantar langsung ke Bandara El Tari Kupang?',
    a: 'Ya, tim kami melayani antar-jemput gratis di area kedatangan Bandara El Tari maupun hotel sekitar Oebobo dan Kelapa Lima untuk pemesanan minimal 2 hari.',
  },
  {
    q: 'Bagaimana ketentuan pemakaian BBM dan jam lembur sopir?',
    a: 'Tarif dengan sopir belum termasuk BBM dan konsumsi sopir untuk perjalanan luar kota. Pemakaian dalam kota maksimal pukul 22.00 WITA; kelebihan jam dihitung Rp 50.000 per jam.',
  },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export function PapyRentCarDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [category, setCategory] = useState<'Semua' | FleetItem['category']>('Semua');
  const [selectedId, setSelectedId] = useState<string>('avanza');
  const [withDriver, setWithDriver] = useState<boolean>(true);
  const [days, setDays] = useState<number>(2);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const visibleFleet =
    category === 'Semua' ? FLEET : FLEET.filter((f) => f.category === category);
  const selectedCar = FLEET.find((f) => f.id === selectedId) ?? FLEET[0];
  const effectiveDriver = selectedCar.priceSelfDrive === 0 ? true : withDriver;
  const dailyRate = effectiveDriver ? selectedCar.priceWithDriver : selectedCar.priceSelfDrive;
  const estimatedTotal = dailyRate * days;

  const handleBookUnit = () => {
    saveDraft(SLUG, {
      itemTitle: `${selectedCar.name} (${effectiveDriver ? 'Dengan Sopir' : 'Lepas Kunci'})`,
      details: `${days} hari sewa, transmisi ${selectedCar.transmission}, kapasitas ${selectedCar.seats} kursi`,
      estimatedTotal: formatRp(estimatedTotal),
      updatedAt: new Date().toISOString(),
    });
    router.push(`/demo/${SLUG}/kontak`);
  };

  const handleBookTour = (pkg: (typeof TOUR_PACKAGES)[number]) => {
    saveDraft(SLUG, {
      itemTitle: pkg.title,
      details: `Unit: ${pkg.vehicle} | Destinasi: ${pkg.spots}`,
      estimatedTotal: formatRp(pkg.price),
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
    <div className="min-h-screen bg-[#F4F4F5] text-[#111315]">
      {/* Top Utility Bar */}
      <div className="bg-[#111315] text-zinc-300 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-red-500" />
              Garasi Jl. Befak, Maulafa &amp; Antar Jemput Bandara El Tari Kupang
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-red-500" />
              Buka Setiap Hari 06.00 - 22.00 WITA
            </span>
          </div>
          <a
            href="https://wa.me/6281338219957"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-white hover:text-red-400"
          >
            <Phone className="h-3 w-3 text-red-500" />
            <span>Hotline +62 813-3821-9957</span>
          </a>
        </div>
      </div>

      {/* Bespoke Automotive White Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-300 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-space text-base font-bold tracking-tight text-[#111315]">
                PAPY RENT CAR
              </div>
              <div className="text-xs text-zinc-600">Rental Mobil Resmi Kota Kupang</div>
            </div>
          </Link>

          <nav aria-label="Navigasi Papy Rent Car" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center px-3 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#DC2626] text-white'
                      : 'text-zinc-800 hover:bg-zinc-100 hover:text-[#DC2626]'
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
            {/* Section 1: Dark Cinematic Automotive Full-Bleed Hero */}
            <section className="relative overflow-hidden bg-[#111315] text-white">
              <img
                src={DEMO_IMAGES.papyHero}
                alt="Armada Toyota Kijang Innova Papy Rent Car Kupang"
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#111315] via-[#111315]/88 to-[#111315]/35" />

              <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24 grid grid-cols-1 gap-8 lg:grid-cols-12 items-end">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 border-l-4 border-[#DC2626] pl-3 text-xs font-semibold text-zinc-200">
                    Perusahaan Jasa Transportasi Darat Kupang &amp; Pulau Timor
                  </div>
                  <h1 className="font-space text-4xl font-bold leading-tight sm:text-5xl text-balance">
                    Armada terawat berstandar bengkel resmi untuk mobilitas dinas dan keluarga di Kupang.
                  </h1>
                  <p className="max-w-[58ch] text-base leading-relaxed text-zinc-300">
                    Menyediakan unit MPV, SUV tangguh medan Timor, hingga Minibus HiAce rombongan dengan
                    dukungan antar-jemput Bandara El Tari serta pengemudi lokal berpengalaman.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#DC2626] px-6 text-sm font-bold text-white hover:bg-red-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Hitung Tarif &amp; Pilih Armada</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex min-h-[48px] items-center border border-zinc-400 bg-black/30 px-5 text-sm font-semibold text-white hover:border-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Profil &amp; Syarat Lepas Kunci
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Corporate Garage Profile Narrative */}
            <section className="bg-white border-b border-zinc-300">
              <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-zinc-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.papyFortuner}
                    alt="SUV Toyota Fortuner Papy Rent Car Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs font-bold text-[#DC2626]">Tentang Papy Rent Car Kupang</div>
                  <h2 className="font-space text-3xl font-bold text-[#111315]">
                    Berawal dari garasi otomotif di Maulafa untuk menjaga keamanan perjalanan Anda.
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-700">
                    Kondisi jalan lintas Timor membutuhkan kendaraan yang selalu prima pada sistem
                    pengereman, suspensi, dan pendingin kabin. Papy Rent Car Kupang memeriksa setiap
                    armada di garasi internal sebelum diserahkan kepada tamu kedinasan, konsultan
                    proyek, maupun keluarga yang berwisata.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold">
                    <div className="flex items-center gap-2 border border-zinc-200 bg-zinc-50 p-3">
                      <CheckCircle2 className="h-4 w-4 text-[#DC2626] shrink-0" />
                      <span>Unit tahun muda terlindungi asuransi All-Risk</span>
                    </div>
                    <div className="flex items-center gap-2 border border-zinc-200 bg-zinc-50 p-3">
                      <CheckCircle2 className="h-4 w-4 text-[#DC2626] shrink-0" />
                      <span>Gratis antar-jemput Bandara El Tari (sewa &gt;= 2 hari)</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: 3 Divisi Layanan Utama */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
              <div className="border-b border-zinc-300 pb-4">
                <div className="text-xs font-bold text-[#DC2626]">Lingkup Layanan</div>
                <h2 className="font-space text-3xl font-bold mt-1">Tiga Segmen Mobilitas Utama</h2>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {DIVISIONS.map((d) => {
                  const Icon = d.icon;
                  return (
                    <article key={d.title} className="border border-zinc-300 bg-white p-6 space-y-3">
                      <div className="flex h-10 w-10 items-center justify-center bg-[#111315] text-[#DC2626]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-space text-xl font-bold">{d.title}</h3>
                      <p className="text-sm leading-relaxed text-zinc-700">{d.desc}</p>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Section 4: Katalog Armada 4 Unit */}
            <section className="border-y border-zinc-300 bg-white">
              <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-300 pb-4">
                  <div>
                    <h2 className="font-space text-2xl font-bold text-[#111315] sm:text-3xl">
                      Pilihan Armada Siap Jalan di Kupang
                    </h2>
                    <p className="mt-1 text-sm text-zinc-600">
                      Tarif transparan dalam rupiah tanpa biaya tambahan tersembunyi saat serah terima kunci.
                    </p>
                  </div>
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#DC2626] hover:underline underline-offset-4"
                  >
                    <span>Kalkulator Sewa &amp; Filter Unit</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {FLEET.map((car) => (
                    <article
                      key={car.id}
                      className="flex flex-col border border-zinc-300 bg-[#F4F4F5]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-200 ring-1 ring-inset ring-black/10">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-4 space-y-3">
                        <div className="text-xs font-semibold text-[#DC2626]">
                          {car.category} / {car.year}
                        </div>
                        <h3 className="font-space text-lg font-bold text-[#111315]">{car.name}</h3>
                        <div className="text-xs text-zinc-600">
                          {car.seats} Penumpang | {car.transmission}
                        </div>
                        <div className="mt-auto border-t border-zinc-300 pt-3 flex items-baseline justify-between">
                          <span className="text-xs text-zinc-600">Dengan Sopir</span>
                          <span className="font-mono text-base font-bold tabular-nums text-[#111315]">
                            {formatRp(car.priceWithDriver)}
                          </span>
                        </div>
                        <Link
                          href={`/demo/${SLUG}/layanan`}
                          onClick={() => setSelectedId(car.id)}
                          className="inline-flex min-h-[44px] w-full items-center justify-center bg-[#111315] text-xs font-bold text-white hover:bg-[#DC2626] active:scale-[0.96] transition-transform duration-150 ease-out"
                        >
                          Hitung &amp; Pesan Unit
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 5 & 6: Alur Serah Terima & Kesan Klien */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-12">
              <div className="space-y-6">
                <div className="border-b border-zinc-300 pb-3">
                  <div className="text-xs font-bold text-[#DC2626]">Prosedur Cepat</div>
                  <h2 className="font-space text-3xl font-bold mt-1">Alur Serah Terima Kendaraan</h2>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {HANDOVER_STEPS.map((h) => (
                    <div key={h.step} className="border border-zinc-300 bg-white p-5 space-y-2">
                      <div className="font-mono text-xs font-bold text-[#DC2626]">Langkah {h.step}</div>
                      <h3 className="font-space text-base font-bold">{h.title}</h3>
                      <p className="text-xs leading-relaxed text-zinc-600">{h.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {CLIENT_FEEDBACK.map((cf) => (
                  <blockquote key={cf.segment} className="border border-zinc-300 bg-white p-6 space-y-3">
                    <div className="text-xs font-bold text-[#DC2626]">{cf.segment}</div>
                    <p className="text-sm leading-relaxed text-zinc-800">&ldquo;{cf.quote}&rdquo;</p>
                    <footer className="text-xs text-zinc-500 border-t border-zinc-200 pt-2">{cf.author}</footer>
                  </blockquote>
                ))}
              </div>
            </section>

            {/* Section 7: Automotive CTA Band */}
            <section className="bg-[#111315] text-white">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <h2 className="font-space text-2xl sm:text-3xl font-bold">
                    Butuh unit menjemput langsung di Bandara El Tari hari ini?
                  </h2>
                  <p className="text-sm text-zinc-300">
                    Kunci unit favorit Anda melalui kalkulator tarif atau langsung isi jadwal penjemputan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[48px] items-center bg-[#DC2626] px-6 text-sm font-bold text-white hover:bg-red-700"
                  >
                    Booking Penjemputan
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/galeri`}
                    className="inline-flex min-h-[48px] items-center border border-zinc-500 px-5 text-sm font-semibold text-white hover:border-white"
                  >
                    Paket Wisata Timor
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center border-b border-zinc-300 pb-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-bold text-[#DC2626]">Profil Garasi &amp; Operasional</div>
                <h1 className="font-space text-3xl font-bold sm:text-4xl text-balance">
                  Berdiri untuk melayani mobilitas dinas dan wisata keluarga di Kota Kupang.
                </h1>
                <p className="text-base leading-relaxed text-zinc-700">
                  Papy Rent Car Kupang mengoperasikan unit kendaraan pribadi tahun muda dengan jadwal
                  perawatan rutin di bengkel resmi sebelum setiap penyerahan kunci kepada pelanggan.
                </p>
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  <div className="border border-zinc-300 bg-white p-4 space-y-1">
                    <ShieldCheck className="h-5 w-5 text-[#DC2626]" />
                    <div className="font-bold text-sm">Unit Terasuransi All-Risk</div>
                    <p className="text-xs text-zinc-600">
                      Seluruh armada terdaftar dalam perlindungan asuransi aktif serta pengecekan rem dan ban mingguan.
                    </p>
                  </div>
                  <div className="border border-zinc-300 bg-white p-4 space-y-1">
                    <Users className="h-5 w-5 text-[#DC2626]" />
                    <div className="font-bold text-sm">Sopir Lokal Paham Medan Timor</div>
                    <p className="text-xs text-zinc-600">
                      Menguasai jalan lintas Timor dari Kupang menuju Camplong, Soe, Kolbano, Kefa, dan Atambua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden border border-zinc-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.papyFortuner}
                    alt="Unit SUV Papy Rent Car Kupang siap perjalanan dinas"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-zinc-300 bg-white p-6 space-y-2">
                <h2 className="font-space text-xl font-bold">Visi Layanan Transportasi</h2>
                <p className="text-sm leading-relaxed text-zinc-700">
                  Menjadi penyedia sewa kendaraan paling terpercaya di Nusa Tenggara Timur yang selalu
                  mengutamakan kelayakan teknis armada serta kejujuran tarif kepada pelanggan.
                </p>
              </div>
              <div className="border border-zinc-300 bg-white p-6 space-y-2">
                <h2 className="font-space text-xl font-bold">Misi Operasional</h2>
                <ul className="space-y-1.5 text-sm text-zinc-700 list-disc pl-5">
                  <li>Menjaga kebersihan interior serta servis berkala sebelum unit keluar garasi.</li>
                  <li>Memberikan kemudahan antar-jemput langsung di Bandara El Tari dan hotel di Kupang.</li>
                </ul>
              </div>
            </div>

            {/* Syarat Rental Table */}
            <div className="space-y-4">
              <h2 className="font-space text-2xl font-bold">Syarat &amp; Ketentuan Sewa Unit</h2>
              <div className="overflow-x-auto border border-zinc-300 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-zinc-300 bg-zinc-100 text-xs font-bold text-zinc-800">
                    <tr>
                      <th className="px-4 py-3">Mode Layanan</th>
                      <th className="px-4 py-3">Dokumen Wajib</th>
                      <th className="px-4 py-3">Area Pemakaian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    <tr>
                      <td className="px-4 py-3.5 font-semibold">Lepas Kunci (Pribadi / Dinas)</td>
                      <td className="px-4 py-3.5 text-zinc-700">
                        e-KTP Asli, SIM A Aktif, ID Pegawai / Tiket PP Pesawat, Deposit Rp 500.000
                      </td>
                      <td className="px-4 py-3.5 text-zinc-700">Dalam Kota Kupang &amp; Kab. Kupang</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 font-semibold">Dengan Sopir Papy Rent Car</td>
                      <td className="px-4 py-3.5 text-zinc-700">
                        Foto e-KTP pemesan &amp; jadwal penjemputan
                      </td>
                      <td className="px-4 py-3.5 text-zinc-700">Seluruh Daratan Pulau Timor (Kupang - Atambua)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="space-y-3">
              <h2 className="font-space text-2xl font-bold">Pertanyaan yang Sering Diajukan</h2>
              <div className="divide-y divide-zinc-300 border border-zinc-300 bg-white">
                {FAQ_LIST.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3 text-left font-semibold text-sm text-[#111315] hover:bg-zinc-50"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#DC2626]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-zinc-200 bg-zinc-50 px-5 py-4 text-sm leading-relaxed text-zinc-700">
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
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-zinc-300 pb-5">
              <div>
                <h1 className="font-space text-3xl font-bold sm:text-4xl">
                  Katalog Armada &amp; Kalkulator Tarif
                </h1>
                <p className="mt-1 text-sm text-zinc-600">
                  Pilih unit di kiri, lalu sesuaikan durasi dan layanan sopir untuk melihat total biaya.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'MPV', 'SUV Premium', 'Minibus'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] px-4 text-xs font-bold border transition-colors duration-150 active:scale-[0.96] ${
                      category === cat
                        ? 'border-[#DC2626] bg-[#DC2626] text-white'
                        : 'border-zinc-300 bg-white text-zinc-800 hover:border-[#111315]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {visibleFleet.map((car) => {
                  const active = car.id === selectedCar.id;
                  return (
                    <article
                      key={car.id}
                      className={`border bg-white transition-colors duration-150 ${
                        active ? 'border-2 border-[#DC2626]' : 'border-zinc-300'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-200 ring-1 ring-inset ring-black/10">
                        <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#DC2626]">{car.category}</span>
                          <span className="text-zinc-600">{car.year}</span>
                        </div>
                        <h2 className="font-space text-lg font-bold">{car.name}</h2>
                        <p className="text-xs leading-relaxed text-zinc-600">{car.notes}</p>
                        <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-xs">
                          <span>Lepas Kunci</span>
                          <span className="font-mono font-bold tabular-nums">
                            {car.priceSelfDrive > 0 ? formatRp(car.priceSelfDrive) : 'Khusus Sopir'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span>Dengan Sopir</span>
                          <span className="font-mono font-bold tabular-nums">
                            {formatRp(car.priceWithDriver)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedId(car.id)}
                          className={`mt-2 min-h-[44px] w-full text-xs font-bold active:scale-[0.96] transition-transform duration-150 ease-out ${
                            active
                              ? 'bg-[#DC2626] text-white'
                              : 'bg-[#111315] text-white hover:bg-[#DC2626]'
                          }`}
                        >
                          {active ? 'Unit Dipilih' : 'Pilih Unit Ini'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 lg:sticky lg:top-24 border border-zinc-300 bg-white p-6 space-y-5">
                <div className="border-b border-zinc-200 pb-3">
                  <div className="text-xs font-semibold text-[#DC2626]">Ringkasan Tarif</div>
                  <h2 className="font-space text-2xl font-bold mt-0.5">{selectedCar.name}</h2>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-zinc-700">Layanan Pengemudi</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={selectedCar.priceSelfDrive === 0}
                      onClick={() => setWithDriver(false)}
                      className={`min-h-[44px] border px-3 text-xs font-bold disabled:opacity-40 active:scale-[0.96] transition-transform duration-150 ease-out ${
                        !effectiveDriver
                          ? 'border-[#DC2626] bg-[#DC2626] text-white'
                          : 'border-zinc-300 bg-zinc-50 text-zinc-800'
                      }`}
                    >
                      Lepas Kunci
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithDriver(true)}
                      className={`min-h-[44px] border px-3 text-xs font-bold active:scale-[0.96] transition-transform duration-150 ease-out ${
                        effectiveDriver
                          ? 'border-[#DC2626] bg-[#DC2626] text-white'
                          : 'border-zinc-300 bg-zinc-50 text-zinc-800'
                      }`}
                    >
                      Dengan Sopir
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border border-zinc-300 bg-zinc-50 p-3">
                  <span className="text-xs font-bold text-zinc-700">Durasi Sewa (Hari)</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Kurangi jumlah hari"
                      onClick={() => setDays((d) => Math.max(1, d - 1))}
                      className="flex h-10 w-10 items-center justify-center border border-zinc-300 bg-white hover:bg-zinc-100 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-mono text-base font-bold tabular-nums">
                      {days}
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah jumlah hari"
                      onClick={() => setDays((d) => Math.min(30, d + 1))}
                      className="flex h-10 w-10 items-center justify-center border border-zinc-300 bg-white hover:bg-zinc-100 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 border-t border-zinc-200 pt-4 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Tarif Harian</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatRp(dailyRate)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#111315]">
                    <span>Estimasi Total ({days} Hari)</span>
                    <span className="font-mono text-xl text-[#DC2626] tabular-nums">
                      {formatRp(estimatedTotal)}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs text-zinc-700 border-t border-zinc-200 pt-3">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                    <span>Kabin sudah dicuci dan disterilisasi sebelum serah terima</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                    <span>Antar ke hotel atau Bandara El Tari Kupang</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={handleBookUnit}
                  className="min-h-[48px] w-full bg-[#DC2626] px-5 text-sm font-bold text-white hover:bg-red-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Pesan Unit Ini &rarr; Lanjut ke Konfirmasi
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-zinc-300 pb-5">
              <h1 className="font-space text-3xl font-bold sm:text-4xl">
                Paket Wisata Daratan Pulau Timor &amp; Kunjungan Dinas
              </h1>
              <p className="mt-1.5 text-sm text-zinc-600 max-w-[65ch]">
                Rute siap jalan dengan armada bersih dan sopir berpengalaman di Nusa Tenggara Timur.
                Klik salah satu paket untuk melampirkan rincian ke formulir pemesanan.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {TOUR_PACKAGES.map((pkg) => (
                <article key={pkg.id} className="flex flex-col border border-zinc-300 bg-white">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-200 ring-1 ring-inset ring-black/10">
                    <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 space-y-3">
                    <div className="text-xs font-bold text-[#DC2626]">{pkg.vehicle}</div>
                    <h2 className="font-space text-xl font-bold text-[#111315]">{pkg.title}</h2>
                    <p className="text-sm leading-relaxed text-zinc-700">
                      Tujuan: {pkg.spots}
                    </p>
                    <div className="mt-auto border-t border-zinc-200 pt-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-zinc-500">Harga Paket</div>
                        <div className="font-mono text-lg font-bold tabular-nums text-[#111315]">
                          {formatRp(pkg.price)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleBookTour(pkg)}
                        className="min-h-[44px] bg-[#111315] px-4 text-xs font-bold text-white hover:bg-[#DC2626] active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Pilih Paket Ini
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="PAPY"
            theme="light"
            radiusClass="rounded-none"
            accentBgClass="bg-[#DC2626] hover:bg-red-700"
            headingFontClass="font-space"
            address="Jl. Befak, Maulafa, Kota Kupang, NTT (Antar Jemput Bandara El Tari)"
            hours="Setiap Hari, 06.00 - 22.00 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Konfirmasi Sewa & Penjemputan"
            pageIntro="Selesaikan pemesanan unit armada atau paket perjalanan darat Pulau Timor untuk menerbitkan tanda terima pemesanan resmi."
            formTitle="Formulir Booking Armada Papy Rent Car"
            nameLabel="Nama Pemesan / Instansi"
            namePlaceholder="Contoh: Yohanes Taek / Sekretariat Daerah"
            dateLabel="Tanggal Mulai Sewa"
            notesPlaceholder="Sebutkan nomor penerbangan jika minta dijemput di Bandara El Tari atau alamat hotel..."
            submitLabel="Terbitkan Tiket Booking Mobil"
            defaultSummary="Toyota All New Avanza (Dengan Sopir) - 1 Hari"
            defaultTotal="Rp 550.000"
            highlights={[
              'Unit disterilkan sebelum penyerahan kunci.',
              'Gratis jemput Bandara El Tari untuk sewa >= 2 hari.',
            ]}
          />
        )}
      </main>

      {/* 4-Column Automotive Corporate Footer */}
      <footer className="border-t border-zinc-800 bg-[#111315] text-zinc-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="font-space text-sm font-bold text-white">PAPY RENT CAR KUPANG</div>
            <p className="leading-relaxed text-zinc-400">
              Rental mobil harian, mingguan, dan kendaraan dinas terawat di Kota Kupang, NTT.
            </p>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Halaman</div>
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
            <div className="font-bold text-white text-sm mb-3">Armada Utama</div>
            <ul className="space-y-2 text-zinc-400">
              <li>Toyota All New Avanza</li>
              <li>Toyota Kijang Innova Zenix</li>
              <li>Toyota Fortuner VRZ 4x2</li>
              <li>Toyota HiAce Commuter 14 Seat</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Garasi &amp; Jam Layanan</div>
            <div className="text-zinc-400">Jl. Befak, Maulafa, Kota Kupang, NTT</div>
            <div className="text-zinc-400">Buka Setiap Hari 06.00 - 22.00 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-red-400 hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
