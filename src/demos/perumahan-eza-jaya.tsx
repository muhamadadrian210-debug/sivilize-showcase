'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckSquare, MapPin, ShieldCheck, Square } from 'lucide-react';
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
  { area: 'Oebobo Residence & TDM II', status: 'Unit Siap Akad SHM Pecah' },
  { area: 'Liliba Residence & Bak Biru 2', status: 'Kawasan Bebas Genangan Kota Kupang' },
  { area: 'Kelapa Lima & Sikumana Residence', status: 'Akses Jalan Aspal & Sumur Bor Bersih' },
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
    <div className="min-h-screen bg-[#F4F3EF] font-jakarta text-[#1B3B2B]">
      {/* Architectural Limestone Property Header */}
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-merriweather text-base font-bold leading-tight text-[#1B3B2B]">
                Perumahan Eza Jaya
              </div>
              <div className="text-xs text-stone-600">Jl. Gua Lordes No. 01, TDM, Kota Kupang</div>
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
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-12">
            {/* Property Brochure Two-Tone Spread (Fits above 1280x800) */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 rounded-xl bg-[#1B3B2B] text-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <div className="text-xs font-semibold text-[#E6D5B8]">
                    PT Perumahan Eza Jaya, Kota Kupang
                  </div>
                  <h1 className="font-merriweather text-3xl font-bold leading-[1.15] sm:text-4xl text-balance">
                    Hunian bersertifikat SHM pecah dengan cicilan KPR tetap hingga lunas.
                  </h1>
                  <p className="text-sm leading-relaxed text-stone-200">
                    Rekanan resmi perbankan penyalur KPR FLPP subsidi dan klaster komersial di
                    Oebobo, TDM, Liliba, dan Kelapa Lima, Kota Kupang.
                  </p>
                </div>

                <div className="space-y-3.5 border-t border-white/15 pt-4">
                  <div className="text-xs text-[#E6D5B8] font-semibold">Kawasan Dikembangkan:</div>
                  <ul className="space-y-1.5 text-xs text-stone-200">
                    {CLUSTERS.map((cl) => (
                      <li key={cl.area} className="flex items-start gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#E6D5B8] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white">{cl.area}</strong> ({cl.status})
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#78581E] px-5 text-xs font-bold text-white hover:bg-[#5E4416] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Kalkulator Cicilan KPR</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-white/35 px-4 text-xs font-semibold text-white hover:border-white"
                    >
                      Cek Syarat Berkas
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                <div className="aspect-[16/9] overflow-hidden rounded-xl border border-stone-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.ezaHero}
                    alt="Klaster Hunian Perumahan Eza Jaya Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-xl border border-stone-300 bg-white p-4">
                  <div className="sm:col-span-5 aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                    <img
                      src={DEMO_IMAGES.ezaHouse2}
                      alt="Unit Komersial Perumahan Eza Jaya Kupang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <div className="text-xs font-bold text-[#78581E]">Standar Konstruksi Kupang</div>
                    <h2 className="font-merriweather text-lg font-bold">
                      Pondasi batu karang Timor &amp; status PBG/SHM terbit sebelum akad.
                    </h2>
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B3B2B] underline underline-offset-4"
                    >
                      <span>Bandingkan Spesifikasi Subsidi vs Komersial</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Side-by-Side Tabular Unit & KPR Matrix */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-300 pb-3">
                <div>
                  <div className="text-xs text-[#78581E] font-bold">Matriks Unit &amp; Harga</div>
                  <h2 className="font-merriweather text-2xl sm:text-3xl font-bold mt-1">
                    Perbandingan Tipe Rumah Perumahan Eza Jaya
                  </h2>
                </div>
                <Link
                  href={`/demo/${SLUG}/kontak`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B3B2B] underline underline-offset-4"
                >
                  <span>Jadwalkan Survei Unit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="overflow-x-auto rounded-xl border border-stone-300 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-300 bg-stone-100 text-xs font-bold">
                    <tr>
                      <th className="px-5 py-3.5">Tipe &amp; Skema</th>
                      <th className="px-5 py-3.5">Ukuran Bangunan &amp; Tanah</th>
                      <th className="px-5 py-3.5">Harga Jual</th>
                      <th className="px-5 py-3.5">DP &amp; Suku Bunga</th>
                      <th className="px-5 py-3.5">Kalkulator KPR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {UNITS.map((u) => (
                      <tr key={u.id}>
                        <td className="px-5 py-4">
                          <div className="font-bold text-[#1B3B2B]">{u.name}</div>
                          <div className="text-xs text-[#78581E] font-semibold">{u.cluster}</div>
                        </td>
                        <td className="px-5 py-4 text-xs text-stone-700">{u.typeSize}</td>
                        <td className="px-5 py-4 font-mono font-bold tabular-nums">{formatRp(u.price)}</td>
                        <td className="px-5 py-4 font-mono text-xs">
                          Min. {u.dpMinPercent}% / {u.rateAnnual}% thn
                        </td>
                        <td className="px-5 py-4">
                          <Link
                            href={`/demo/${SLUG}/layanan`}
                            onClick={() => setSelectedId(u.id)}
                            className="inline-flex min-h-[38px] items-center rounded-lg bg-[#1B3B2B] px-3 text-xs font-bold text-white hover:bg-[#78581E] active:scale-[0.96] transition-transform duration-150 ease-out"
                          >
                            Hitung KPR
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Pendampingan Berkas KPR & Survei Lokasi */}
            <section className="rounded-xl bg-[#1B3B2B] text-[#F4F3EF] p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 max-w-[58ch]">
                <div className="text-xs font-semibold text-[#E6D5B8]">Pendampingan Berkas KPR &amp; Survei Lokasi</div>
                <h2 className="font-merriweather text-2xl font-bold">
                  Gratis pengecekan SLIK OJK dan pengawalan berkas KPR FLPP subsidi maupun komersial ke bank rekanan.
                </h2>
                <p className="text-sm text-stone-200">
                  Tim pemasaran mendampingi langsung calon pemilik rumah saat meninjau bangunan contoh di klaster TDM dan Oebobo.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href={`/demo/${SLUG}/galeri`}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-white/40 px-4 text-xs font-bold text-white hover:border-white"
                >
                  Cek Syarat Berkas
                </Link>
                <Link
                  href={`/demo/${SLUG}/kontak`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#78581E] px-5 text-xs font-bold text-white hover:bg-[#5E4416] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  <span>Jadwalkan Survei</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>
          </div>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-stone-300 pb-6 space-y-3">
              <div className="text-xs font-bold text-[#78581E]">Profil Resmi Developer</div>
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
                        active ? 'border-2 border-[#78581E]' : 'border-stone-300'
                      }`}
                    >
                      <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden ring-1 ring-inset ring-black/10">
                        <img src={unit.image} alt={unit.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="sm:col-span-7 p-5 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#78581E]">{unit.cluster}</div>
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
                                ? 'bg-[#78581E] text-white'
                                : 'bg-[#1B3B2B] text-white hover:bg-[#78581E]'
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
                  <div className="text-xs font-bold text-[#78581E]">Kalkulator KPR Transparan</div>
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
                    <span className="font-mono text-xl text-[#78581E] tabular-nums">
                      {formatRp(monthlyInstallment)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookSurvey}
                  className="min-h-[48px] w-full rounded-lg bg-[#1B3B2B] px-5 text-sm font-bold text-white hover:bg-[#78581E] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Jadwalkan Survei Unit ke Lokasi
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
                  <ShieldCheck className="h-5 w-5 text-[#78581E]" />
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
                  className="min-h-[46px] rounded-lg bg-[#78581E] px-5 text-sm font-bold text-white hover:bg-[#5E4416] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Jadwal Konsultasi KPR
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

      {/* Limestone Developer Footer */}
      <footer className="border-t border-stone-300 bg-[#EAE8E1] text-[#1B3B2B] text-xs">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-merriweather text-base font-bold">PT Perumahan Eza Jaya</div>
              <div className="text-stone-600 mt-0.5">Jl. Gua Lordes No. 01 (TDM), Kota Kupang</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 font-medium">
            {navItems.map((n) => (
              <Link key={n.key} href={n.href} className="hover:text-[#78581E] underline-offset-4 hover:underline">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
