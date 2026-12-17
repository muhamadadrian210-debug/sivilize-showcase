'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Building,
  CheckCircle2,
  CheckSquare,
  FileText,
  Landmark,
  MapPin,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'perumahan-eza-jaya';

interface HouseUnit {
  id: string;
  cluster: 'Subsidi FLPP' | 'Komersial';
  name: string;
  typeSize: string;
  price: number;
  dpMinPercent: number;
  rateAnnual: number;
  image: string;
  specs: string;
}

const UNITS: HouseUnit[] = [
  {
    id: 'tipe-36',
    cluster: 'Subsidi FLPP',
    name: 'Klaster Timor Asri Tipe 36/84',
    typeSize: 'LB 36 m2 / LT 84 m2 | 2 Kamar Tidur',
    price: 185000000,
    dpMinPercent: 5,
    rateAnnual: 5.0,
    image: DEMO_IMAGES.ezaHero,
    specs: 'Pondasi batu karang, dinding bata ringan plester aci, listrik 1.300 VA, sumur bor bersih komunal.',
  },
  {
    id: 'tipe-45',
    cluster: 'Komersial',
    name: 'Klaster Eza Residence Tipe 45/105',
    typeSize: 'LB 45 m2 / LT 105 m2 | 2 Kamar + Carport',
    price: 385000000,
    dpMinPercent: 10,
    rateAnnual: 7.25,
    image: DEMO_IMAGES.ezaHouse2,
    specs: 'Granit 60x60 cm, rangka atap baja ringan spandek pasir, kloset duduk, kanopi carport depan.',
  },
  {
    id: 'tipe-60',
    cluster: 'Komersial',
    name: 'Klaster Grand Eza Tipe 60/120',
    typeSize: 'LB 60 m2 / LT 120 m2 | 3 Kamar + Ruang Taman',
    price: 525000000,
    dpMinPercent: 15,
    rateAnnual: 7.25,
    image: DEMO_IMAGES.ezaHero,
    specs: 'Plafon gypsum drop ceiling, 2 kamar mandi, pagar depan minimalis terpasang, sertifikat SHM pecah.',
  },
];

const CLUSTERS = [
  'Oebobo Residence & TDM II (Kota Kupang)',
  'Liliba Residence & Bak Biru 2 (Kota Kupang)',
  'Kelapa Lima & Sikumana Area (Kupang)',
];

const KPR_STEPS = [
  { step: '01', title: 'Survei Lokasi & Pilih Kavling', desc: 'Tinjau unit siap huni maupun lahan progres langsung bersama tim pemasaran kantor.' },
  { step: '02', title: 'Cek SLIK & Pemberkasan Awal', desc: 'Bantuan pengecekan riwayat kredit serta merapikan slip gaji atau rekening koran usaha.' },
  { step: '03', title: 'Wawancara & SP3K Bank Mitra', desc: 'Pengajuan ke Bank BTN atau bank penyalur FLPP/komersial sampai terbit persetujuan kredit.' },
  { step: '04', title: 'Akad Kredit & Serah Terima Kunci', desc: 'Penandatanganan akta notaris diikuti penyerahan Sertifikat Hak Milik pecah per kavling.' },
];

const BUILDING_SPECS = [
  { label: 'Pondasi Struktur', subsidi: 'Batu Karang Kokoh + Sloof Beton', komersial: 'Batu Karang + Footplat Sudut' },
  { label: 'Dinding', subsidi: 'Batako Press Plester Aci Halus', komersial: 'Bata Ringan Hebel + Cat Tahan Cuaca' },
  { label: 'Lantai Utama', subsidi: 'Keramik 40 x 40 cm', komersial: 'Homogeneous Tile Granit 60 x 60 cm' },
  { label: 'Status Legalitas', subsidi: 'SHM & PBG/IMB Terbit Per Kavling', komersial: 'SHM Pecah Siap Balik Nama Bank' },
];

const KPR_DOCS = [
  'Fotokopi e-KTP Pemohon & Pasangan (serta Kartu Keluarga terbaru)',
  'Slip Gaji 3 Bulan Terakhir atau Surat Keterangan Usaha & Rekening Koran 6 Bulan',
  'NPWP Pribadi & SPT Tahunan PPh 21',
  'Pas Foto 3x4 dan Surat Keterangan Belum Memiliki Rumah (khusus FLPP)',
];

function formatRp(n: number) {
  return `Rp ${Math.round(n).toLocaleString('id-ID')}`;
}

export function PerumahanEzaJayaDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [clusterFilter, setClusterFilter] = useState<'Semua' | 'Subsidi FLPP' | 'Komersial'>('Semua');
  const [selectedId, setSelectedId] = useState('tipe-36');
  const [tenorYears, setTenorYears] = useState<10 | 15 | 20>(15);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const visibleUnits =
    clusterFilter === 'Semua' ? UNITS : UNITS.filter((u) => u.cluster === clusterFilter);
  const activeUnit = UNITS.find((u) => u.id === selectedId) ?? UNITS[0];

  const dpAmount = (activeUnit.price * activeUnit.dpMinPercent) / 100;
  const principal = activeUnit.price - dpAmount;
  const monthlyRate = activeUnit.rateAnnual / 100 / 12;
  const months = tenorYears * 12;
  const monthlyInstallment =
    (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const readyDocsCount = Object.values(checkedDocs).filter(Boolean).length;

  const handleBookSurvey = () => {
    saveDraft(SLUG, {
      itemTitle: `Survei Unit ${activeUnit.name}`,
      details: `Skema ${activeUnit.cluster} | Uang Muka ${activeUnit.dpMinPercent}% (${formatRp(
        dpAmount
      )}) | Tenor ${tenorYears} Tahun`,
      estimatedTotal: `Estimasi ${formatRp(monthlyInstallment)} / bulan`,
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
    <div className="min-h-screen bg-[#F2F1EE] text-[#1B3B2B]">
      {/* Architectural Real Estate Header */}
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-merriweather text-base font-bold leading-tight text-[#1B3B2B]">
                Perumahan Eza Jaya
              </div>
              <div className="text-xs text-stone-600">PT Perumahan Eza Jaya | Kota Kupang</div>
            </div>
          </Link>

          <nav aria-label="Navigasi Perumahan Eza Jaya" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#1B3B2B] text-white'
                      : 'text-[#1B3B2B] hover:bg-stone-100'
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
            {/* Section 1: Full-Bleed Forest-Green Real Estate Hero */}
            <section className="relative overflow-hidden bg-[#1B3B2B] text-white">
              <img
                src={DEMO_IMAGES.ezaHero}
                alt="Klaster Hunian Perumahan Eza Jaya Kupang"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1B3B2B] via-[#1B3B2B]/90 to-[#1B3B2B]/40" />

              <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24 grid grid-cols-1 gap-8 lg:grid-cols-12 items-end">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-block border-l-4 border-[#9E7630] pl-3 text-xs font-bold text-[#E6D5B8]">
                    Pengembang Rekanan Resmi Bank Penyalur KPR | Jl. Gua Lordes No. 1, TDM Kupang
                  </div>
                  <h1 className="font-merriweather text-3xl font-bold leading-tight sm:text-5xl text-balance">
                    Membangun hunian keluarga bersertifikat SHM pecah di kawasan strategis Kota Kupang.
                  </h1>
                  <p className="text-base leading-relaxed text-stone-200 max-w-[58ch]">
                    PT Perumahan Eza Jaya menghadirkan unit rumah subsidi FLPP berbunga ringan hingga
                    klaster komersial tipe 45 dan 60 dengan pendampingan pengajuan kredit sampai akad bank.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#9E7630] px-6 text-sm font-bold text-white hover:bg-[#826025] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Hitung Cicilan KPR Unit</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[48px] items-center rounded-lg border border-white/45 bg-black/20 px-5 text-sm font-semibold text-white hover:border-white"
                    >
                      Checklist Berkas KPR
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Profil Pengembang & Sebaran Klaster Kupang */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-xl border border-stone-300 ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.ezaHouse2}
                  alt="Klaster Komersial Perumahan Eza Jaya Kupang"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs font-bold text-[#9E7630]">Profil Pengembang Resmi Kupang</div>
                <h2 className="font-merriweather text-3xl font-bold leading-snug">
                  Rekam jejak pengembangan berbagai kawasan hunian di Kota Kupang.
                </h2>
                <p className="text-sm leading-relaxed text-stone-700">
                  Berpusat di Jalan Gua Lordes No. 01, Tuak Daun Merah (TDM), pengembang kami
                  berfokus pada kualitas pondasi batu karang khas Timor, drainase anti genangan, serta
                  kejelasan status tanah pecah per unit sebelum ditawarkan ke pembeli.
                </p>
                <div className="space-y-2 pt-1 text-xs font-semibold">
                  {CLUSTERS.map((cl) => (
                    <div key={cl} className="flex items-center gap-2 border border-stone-300 bg-white px-3.5 py-2.5 rounded-lg">
                      <MapPin className="h-4 w-4 text-[#9E7630] shrink-0" />
                      <span>{cl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 3: Koleksi Tipe Rumah */}
            <section className="border-y border-stone-300 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-stone-200 pb-4">
                  <div>
                    <div className="text-xs font-bold text-[#9E7630]">Portofolio Unit</div>
                    <h2 className="font-merriweather text-3xl font-bold">Pilihan Tipe Rumah Tersedia</h2>
                  </div>
                  <Link href={`/demo/${SLUG}/layanan`} className="text-xs font-bold text-[#1B3B2B] underline underline-offset-4">
                    Bandingkan &amp; Hitung Cicilan &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {UNITS.map((u) => (
                    <article key={u.id} className="rounded-xl border border-stone-300 bg-[#F2F1EE] overflow-hidden flex flex-col">
                      <div className="aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/10">
                        <img src={u.image} alt={u.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#9E7630]">{u.cluster}</div>
                          <h3 className="font-merriweather text-lg font-bold mt-1">{u.name}</h3>
                          <p className="text-xs text-stone-600 mt-1">{u.typeSize}</p>
                        </div>
                        <div className="border-t border-stone-300 pt-3 flex items-center justify-between">
                          <span className="font-mono text-base font-bold tabular-nums">{formatRp(u.price)}</span>
                          <Link
                            href={`/demo/${SLUG}/layanan`}
                            onClick={() => setSelectedId(u.id)}
                            className="text-xs font-bold text-[#1B3B2B] underline underline-offset-4"
                          >
                            Hitung KPR &rarr;
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 4 & 5: Alur Akad KPR & Jaminan Legalitas */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-10">
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#9E7630]">Pendampingan Pembeli Rumah Pertama</div>
                  <h2 className="font-merriweather text-3xl font-bold mt-1">Alur Proses KPR Sampai Terima Kunci</h2>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {KPR_STEPS.map((ks) => (
                    <div key={ks.step} className="rounded-xl border border-stone-300 bg-white p-5 space-y-2">
                      <div className="font-mono text-xs font-bold text-[#9E7630]">Tahap {ks.step}</div>
                      <h3 className="font-merriweather text-base font-bold">{ks.title}</h3>
                      <p className="text-xs leading-relaxed text-stone-700">{ks.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-stone-300 pt-10">
                <div className="rounded-xl border border-stone-300 bg-white p-5 space-y-2">
                  <Landmark className="h-5 w-5 text-[#9E7630]" />
                  <div className="font-bold text-sm">Rekanan Bank BTN &amp; Mandiri</div>
                  <p className="text-xs text-stone-600">
                    Terdaftar aktif pada sistem pengembang perbankan penyalur KPR bersubsidi dan komersial di NTT.
                  </p>
                </div>
                <div className="rounded-xl border border-stone-300 bg-white p-5 space-y-2">
                  <FileText className="h-5 w-5 text-[#9E7630]" />
                  <div className="font-bold text-sm">Sertifikat SHM &amp; PBG Lengkap</div>
                  <p className="text-xs text-stone-600">
                    Legalitas bidang tanah sudah dipecah per nomor kavling siap balik nama di hadapan notaris/PPAT.
                  </p>
                </div>
                <div className="rounded-xl border border-stone-300 bg-white p-5 space-y-2">
                  <Building className="h-5 w-5 text-[#9E7630]" />
                  <div className="font-bold text-sm">Garansi Pemeliharaan Awal</div>
                  <p className="text-xs text-stone-600">
                    Perbaikan kebocoran atap ringan dan saluran selama masa retensi setelah serah terima kunci.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6 & 7: CTA Survei */}
            <section className="bg-[#1B3B2B] text-[#F2F1EE]">
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <h2 className="font-merriweather text-2xl sm:text-3xl font-bold">
                    Jadwalkan peninjauan unit contoh di lokasi bersama staf pemasaran kami.
                  </h2>
                  <p className="text-sm text-stone-300">
                    Tersedia pengecekan awal SLIK OJK dan konsultasi kelengkapan slip gaji di kantor TDM.
                  </p>
                </div>
                <Link
                  href={`/demo/${SLUG}/kontak`}
                  className="inline-flex min-h-[48px] shrink-0 items-center rounded-lg bg-[#9E7630] px-6 text-sm font-bold text-white hover:bg-[#826025]"
                >
                  Atur Jadwal Survei Lokasi
                </Link>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-stone-300 pb-6 space-y-3">
              <div className="text-xs font-bold text-[#9E7630]">Profil Resmi Developer</div>
              <h1 className="font-merriweather text-3xl font-bold sm:text-4xl">
                Profil Pengembang &amp; Standar Bangunan
              </h1>
              <p className="max-w-[65ch] text-base leading-relaxed text-stone-700">
                PT Perumahan Eza Jaya berdomisili di Jl. Gua Lordes No. 01, Kota Kupang, memastikan
                legalitas sertifikat tanah pecah dan Izin Mendirikan Bangunan (PBG) tuntas di awal agar
                proses akad KPR di bank rekanan berjalan cepat.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-stone-300 bg-white p-6 space-y-2">
                <h2 className="font-merriweather text-xl font-bold">Visi Pengembang</h2>
                <p className="text-sm leading-relaxed text-stone-700">
                  Membantu keluarga muda, ASN, maupun pelaku usaha di Kupang memiliki hunian layak huni
                  dengan kualitas konstruksi kokoh dan harga terjangkau.
                </p>
              </div>
              <div className="rounded-xl border border-stone-300 bg-white p-6 space-y-2">
                <h2 className="font-merriweather text-xl font-bold">Misi Pelayanan KPR</h2>
                <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
                  <li>Menyediakan lahan matang berdrainase baik dan bebas sengketa batas.</li>
                  <li>Mendampingi calon debitur sejak pemberkasan awal hingga penandatanganan akad bank.</li>
                </ul>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-stone-300 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-300 bg-[#1B3B2B] text-white text-xs">
                  <tr>
                    <th className="px-5 py-3.5">Komponen Bangunan</th>
                    <th className="px-5 py-3.5">Klaster Subsidi FLPP</th>
                    <th className="px-5 py-3.5">Klaster Komersial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {BUILDING_SPECS.map((sp) => (
                    <tr key={sp.label}>
                      <td className="px-5 py-3.5 font-bold">{sp.label}</td>
                      <td className="px-5 py-3.5 text-stone-700">{sp.subsidi}</td>
                      <td className="px-5 py-3.5 text-stone-700">{sp.komersial}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 border-b border-stone-300 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-merriweather text-3xl font-bold sm:text-4xl">
                  Katalog Unit &amp; Kalkulator Cicilan KPR
                </h1>
                <p className="mt-1 text-sm text-stone-700">
                  Bandingkan tipe unit rumah lalu pilih jangka waktu angsuran untuk menghitung estimasi KPR bulanan.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'Subsidi FLPP', 'Komersial'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setClusterFilter(cat)}
                    className={`min-h-[44px] rounded-lg px-4 text-xs font-bold border ${
                      clusterFilter === cat
                        ? 'border-[#1B3B2B] bg-[#1B3B2B] text-white'
                        : 'border-stone-300 bg-white text-[#1B3B2B]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                {visibleUnits.map((unit) => {
                  const active = unit.id === activeUnit.id;
                  return (
                    <article
                      key={unit.id}
                      className={`grid grid-cols-1 sm:grid-cols-12 rounded-xl border bg-white overflow-hidden ${
                        active ? 'border-2 border-[#9E7630]' : 'border-stone-300'
                      }`}
                    >
                      <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden ring-1 ring-inset ring-black/10">
                        <img src={unit.image} alt={unit.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="sm:col-span-7 p-5 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#9E7630]">{unit.cluster}</div>
                          <h2 className="font-merriweather text-lg font-bold mt-0.5">{unit.name}</h2>
                          <div className="text-xs font-medium text-stone-600 mt-1">{unit.typeSize}</div>
                          <p className="mt-2 text-xs leading-relaxed text-stone-700">{unit.specs}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-stone-200 pt-3">
                          <span className="font-mono text-base font-bold tabular-nums">
                            {formatRp(unit.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedId(unit.id)}
                            className={`min-h-[40px] rounded-lg px-4 text-xs font-bold active:scale-[0.96] transition-transform duration-150 ease-out ${
                              active
                                ? 'bg-[#9E7630] text-white'
                                : 'bg-[#1B3B2B] text-white hover:bg-[#9E7630]'
                            }`}
                          >
                            {active ? 'Unit Dipilih' : 'Hitung KPR'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-xl border border-stone-300 bg-white p-6 space-y-5">
                <div className="border-b border-stone-200 pb-3">
                  <div className="text-xs font-bold text-[#9E7630]">Kalkulator KPR Transparan</div>
                  <h2 className="font-merriweather text-xl font-bold mt-0.5">{activeUnit.name}</h2>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-stone-700">Pilih Jangka Waktu (Tenor)</div>
                  <div className="grid grid-cols-3 gap-2">
                    {([10, 15, 20] as const).map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setTenorYears(yr)}
                        className={`min-h-[44px] rounded-lg border text-xs font-bold tabular-nums ${
                          tenorYears === yr
                            ? 'border-[#1B3B2B] bg-[#1B3B2B] text-white'
                            : 'border-stone-300 bg-[#F2F1EE] text-[#1B3B2B]'
                        }`}
                      >
                        {yr} Tahun
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-stone-200 pt-4 text-sm">
                  <div className="flex justify-between text-stone-700">
                    <span>Harga Jual Unit</span>
                    <span className="font-mono font-semibold tabular-nums">{formatRp(activeUnit.price)}</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Uang Muka Minimal ({activeUnit.dpMinPercent}%)</span>
                    <span className="font-mono font-semibold tabular-nums">{formatRp(dpAmount)}</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Plafon Kredit Bank</span>
                    <span className="font-mono font-semibold tabular-nums">{formatRp(principal)}</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Acuan Suku Bunga / Tahun</span>
                    <span className="font-mono font-semibold tabular-nums">{activeUnit.rateAnnual}%</span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold">
                    <span>Cicilan per Bulan</span>
                    <span className="font-mono text-xl text-[#9E7630] tabular-nums">
                      {formatRp(monthlyInstallment)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookSurvey}
                  className="min-h-[48px] w-full rounded-lg bg-[#1B3B2B] px-5 text-sm font-bold text-white hover:bg-[#9E7630] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Jadwalkan Survei Unit ke Lokasi &rarr;
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-stone-300 pb-5">
              <h1 className="font-merriweather text-3xl font-bold sm:text-4xl">
                Checklist Kelengkapan Berkas Pengajuan KPR Bank
              </h1>
              <p className="mt-1.5 text-sm text-stone-700 max-w-[65ch]">
                Centang dokumen yang sudah Anda miliki untuk memastikan pengajuan ke bank rekanan tidak bolak-balik.
              </p>
            </div>

            <div className="rounded-xl border border-stone-300 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ShieldCheck className="h-5 w-5 text-[#9E7630]" />
                  <span>Status Kesiapan Berkas Anda</span>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#1B3B2B]">
                  {readyDocsCount} / {KPR_DOCS.length} Lengkap
                </span>
              </div>

              <div className="space-y-2.5">
                {KPR_DOCS.map((doc) => {
                  const checked = !!checkedDocs[doc];
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => toggleDoc(doc)}
                      className={`flex min-h-[48px] w-full items-center gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors duration-150 ${
                        checked
                          ? 'border-[#1B3B2B] bg-emerald-50 text-[#1B3B2B] font-medium'
                          : 'border-stone-300 bg-[#F2F1EE]/50 text-stone-800 hover:bg-white'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 shrink-0 text-[#1B3B2B]" />
                      ) : (
                        <Square className="h-5 w-5 shrink-0 text-stone-500" />
                      )}
                      <span>{doc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    saveDraft(SLUG, {
                      itemTitle: `Konsultasi Berkas KPR (${readyDocsCount}/${KPR_DOCS.length} Dokumen Siap)`,
                      details: `Rencana pengajuan unit ${activeUnit.name}`,
                      estimatedTotal: formatRp(monthlyInstallment) + ' / bln',
                      updatedAt: new Date().toISOString(),
                    });
                    router.push(`/demo/${SLUG}/kontak`);
                  }}
                  className="min-h-[46px] rounded-lg bg-[#9E7630] px-5 text-sm font-bold text-white hover:bg-[#826025] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Jadwal Konsultasi KPR &rarr;
                </button>
              </div>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="EZA"
            theme="light"
            accentBgClass="bg-[#1B3B2B] hover:bg-[#132B1F]"
            headingFontClass="font-merriweather"
            address="Jl. Gua Lordes No. 01 (TDM), Kota Kupang, NTT"
            hours="Setiap Hari, 08.30 - 17.00 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Penjadwalan Survei Lokasi & Cek BI Checking"
            pageIntro="Temui marketing lapangan kami di kantor pemasaran Perumahan Eza Jaya Kupang untuk melihat unit contoh dan berkonsultasi kredit bank."
            formTitle="Formulir Jadwal Survei Perumahan"
            nameLabel="Nama Calon Pemilik Rumah"
            namePlaceholder="Contoh: Samuel Radja / PNS Pemprov"
            dateLabel="Tanggal Rencana Survei Lokasi"
            notesPlaceholder="Tuliskan tipe rumah yang diminati (Subsidi 36 atau Komersial 45/60) serta bank KPR yang diinginkan..."
            submitLabel="Jadwalkan Pendampingan Survei"
            defaultSummary="Survei Klaster Timor Asri Tipe 36/84 (Subsidi FLPP)"
            defaultTotal="Rp 1.280.000 / bulan (est. 15 th)"
            highlights={[
              'Gratis pengecekan SLIK OJK / BI Checking di kantor pemasaran.',
              'Didampingi langsung saat melihat kondisi bangunan asli di lapangan.',
            ]}
          />
        )}
      </main>

      {/* 4-Column Property Developer Footer */}
      <footer className="border-t border-stone-300 bg-[#1B3B2B] text-[#F2F1EE]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="font-merriweather text-base font-bold">PT Perumahan Eza Jaya</div>
            <p className="leading-relaxed text-stone-300">
              Pengembang perumahan keluarga subsidi FLPP dan klaster komersial bersertifikat SHM pecah di Kota Kupang.
            </p>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Navigasi</div>
            <ul className="space-y-2">
              {navItems.map((n) => (
                <li key={n.key}>
                  <Link href={n.href} className="hover:underline underline-offset-4">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Kawasan Pengembangan</div>
            <ul className="space-y-2 text-stone-300">
              <li>Oebobo &amp; Tuak Daun Merah (TDM)</li>
              <li>Liliba Residence &amp; Bak Biru</li>
              <li>Kelapa Lima Residence</li>
              <li>Sikumana Residence</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Kantor Pemasaran</div>
            <div className="text-stone-300">Jl. Gua Lordes No. 01, Kota Kupang</div>
            <div className="text-stone-300">Setiap Hari, 08.30 - 17.00 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-[#E6D5B8] hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
