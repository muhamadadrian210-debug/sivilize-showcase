'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  HardHat,
  Layers,
  Shield,
  Wrench,
} from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'pt-surya-timor-perdana';

type Sector = 'Semua' | 'Jalan & Jembatan' | 'Gedung' | 'Sumber Daya Air';

const CONTRACTS = [
  {
    code: 'STP-2025-014',
    sector: 'Gedung' as const,
    name: 'Pembangunan Gedung Layanan Terpadu & Arsip Daerah Oebobo',
    client: 'Pemerintah Provinsi NTT',
    value: 'Rp 4.850.000.000',
    status: 'Selesai 100%',
  },
  {
    code: 'STP-2025-029',
    sector: 'Jalan & Jembatan' as const,
    name: 'Peningkatan Perkerasan Aspal Hotmix AC-WC Koridor Timur Kupang',
    client: 'Dinas PUPR Kabupaten Kupang',
    value: 'Rp 6.120.000.000',
    status: 'Serah Terima FHO',
  },
  {
    code: 'STP-2026-003',
    sector: 'Sumber Daya Air' as const,
    name: 'Normalisasi Saluran Drainase & Talud Batu Kali Wilayah Kelapa Lima',
    client: 'Balai Wilayah Sungai NT II',
    value: 'Rp 3.400.000.000',
    status: 'Pelaksanaan Aktif',
  },
  {
    code: 'STP-2026-008',
    sector: 'Gedung' as const,
    name: 'Konstruksi Gudang Logistik Rangka Baja Bentang 24 Meter Bolok',
    client: 'Swasta / Mitra Niaga Timor',
    value: 'Rp 2.950.000.000',
    status: 'Pelaksanaan Aktif',
  },
];

const FIELD_GALLERY = [
  {
    title: 'Konstruksi Gedung Beton Bertulang & Fasad Kantor',
    sector: 'Gedung',
    image: DEMO_IMAGES.suryaBuilding,
    specs: 'Mutu beton K-300 ready mix, tulangan ulir SNI BJTD 40, pengujian slump & tekan terlampir.',
  },
  {
    title: 'Penghamparan Aspal Hotmix & Perkerasan Lapis Pondasi',
    sector: 'Jalan & Jembatan',
    image: DEMO_IMAGES.suryaRoad,
    specs: 'Asphalt Finisher + Tandem Roller 8 ton, kepadatan lapangan sand cone dan core drill >= 98%.',
  },
  {
    title: 'Rehabilitasi Saluran Irigasi & Dinding Penahan Tanah',
    sector: 'Sumber Daya Air',
    image: DEMO_IMAGES.suryaWater,
    specs: 'Pasangan batu belah mortar tipe N, suling-suling drainase geotextile, pelindung gerusan banjir.',
  },
];

const EQUIPMENT = [
  { name: 'Excavator Hydraulic 20 Ton', qty: '3 Unit', condition: 'Milik Sendiri - Siap Mobilisasi' },
  { name: 'Motor Grader & Vibro Roller 10 Ton', qty: '2 Paket', condition: 'Milik Sendiri - Siap Mobilisasi' },
  { name: 'Dump Truck Bak Besi 8 m3', qty: '6 Unit', condition: 'Operasional Pool Oeba, Kupang' },
  { name: 'Mobile Concrete Mixer & Vibrator', qty: '4 Set', condition: 'Terkalibrasi Proyek Aktif' },
];

const PROCUREMENT_FLOW = [
  { step: '01', title: 'Undangan Survei & Kaji Dokumen', desc: 'Evaluasi gambar rencana, RKS, dan peninjauan medan kerja bersama PPK atau pemilik proyek.' },
  { step: '02', title: 'Penyusunan BOQ & Metode Kerja', desc: 'Kalkulasi volume pekerjaan, jadwal mobilisasi alat berat milik sendiri, dan rencana K3.' },
  { step: '03', title: 'Pelaksanaan & Pengujian Mutu', desc: 'Kontrol harian lapangan didampingi uji kuat tekan beton maupun uji kepadatan aspal lab.' },
  { step: '04', title: 'Serah Terima PHO & Masa Pemeliharaan', desc: 'As-built drawing lengkap disertai masa jaminan pemeliharaan konstruksi hingga FHO.' },
];

export function PtSuryaTimorPerdanaDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [sectorFilter, setSectorFilter] = useState<Sector>('Semua');
  const [rfqScope, setRfqScope] = useState('Konstruksi Gedung Komersial / Kantor');
  const [areaScale, setAreaScale] = useState('500 - 1.500 m2');

  const filteredContracts =
    sectorFilter === 'Semua'
      ? CONTRACTS
      : CONTRACTS.filter((c) => c.sector === sectorFilter);

  const handleSubmitRfq = () => {
    saveDraft(SLUG, {
      itemTitle: `Permintaan Survei & RAB: ${rfqScope}`,
      details: `Estimasi skala pekerjaan: ${areaScale} | Domisili proyek: Nusa Tenggara Timur`,
      estimatedTotal: 'Menunggu Survei Lapangan & BOQ',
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
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Sharp 0px Swiss Technical Header */}
      <header className="sticky top-0 z-40 border-b-2 border-[#0F172A] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-space text-base font-bold tracking-tight text-[#0F172A]">
                PT SURYA TIMOR PERDANA
              </div>
              <div className="text-xs text-slate-600">
                Kontraktor Sipil Jalan, Jembatan &amp; Gedung | Kupang
              </div>
            </div>
          </Link>

          <nav aria-label="Navigasi PT Surya Timor Perdana" className="flex flex-wrap items-center gap-1">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border px-3 text-xs sm:text-sm font-bold transition-colors duration-150 ${
                    active
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-transparent text-slate-700 hover:border-slate-300 hover:text-[#0F172A]'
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
            {/* Section 1: Architectural Framed-Grid Civil Contractor Hero (0px) */}
            <section className="border-b-2 border-[#0F172A] bg-[#0F172A] text-white">
              <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 py-14 sm:p-10 lg:py-20 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-700">
                  <div className="inline-block border border-[#EA580C] px-3 py-1 font-mono text-xs font-bold text-[#FB923C]">
                    KONTRAKTOR SIPIL KUALIFIKASI MENENGAH / NTT
                  </div>
                  <h1 className="font-space text-4xl font-bold leading-tight sm:text-5xl text-balance">
                    Mitra konstruksi sipil terukur di jalan raya, bangunan gedung, dan jaringan air NTT.
                  </h1>
                  <p className="text-base leading-relaxed text-slate-300 max-w-[60ch]">
                    Berkantor resmi di Jl. Timor Raya No. 219, Kelapa Lima, PT Surya Timor Perdana
                    menggarap proyek infrastruktur BPJN NTT, gedung pemerintahan, serta fasilitas
                    industri swasta dengan peralatan berat dan pengendalian mutu laboratorium mandiri.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#EA580C] px-6 text-sm font-bold text-white hover:bg-[#C2410C] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Rekam Kontrak &amp; Ajukan RFQ</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex min-h-[48px] items-center border border-slate-500 px-5 text-sm font-bold text-white hover:border-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      SBUJK &amp; Alat Berat
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5 relative min-h-[320px] overflow-hidden ring-1 ring-inset ring-white/10">
                  <img
                    src={DEMO_IMAGES.suryaBuilding}
                    alt="Proyek Konstruksi Gedung PT Surya Timor Perdana Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Section 2: Profil Korporasi & Kepemilikan Pool */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 border-b border-slate-300">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="font-mono text-xs font-bold text-[#EA580C]">PROFIL PERUSAHAAN</div>
                  <h2 className="font-space text-3xl font-bold leading-snug">
                    Kesiapan legalitas SBUJK, kepatuhan K3, dan armada lapangan di Kota Kupang.
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-700">
                    Dipimpin oleh jajaran direksi berpengalaman di proyek preservasi jalan nasional
                    dan bangunan sipil regional NTT, perusahaan memastikan setiap paket pekerjaan
                    didukung tenaga ahli bersertifikat SKK Konstruksi, manajemen mutu beton/aspal,
                    serta workshop peralatan milik sendiri di wilayah Oeba dan Kelapa Lima.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold">
                    <div className="flex items-center gap-2 border border-slate-300 p-3 bg-slate-50">
                      <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0" />
                      <span>SBUJK Aktif Subklasifikasi SI003 &amp; BG009</span>
                    </div>
                    <div className="flex items-center gap-2 border border-slate-300 p-3 bg-slate-50">
                      <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0" />
                      <span>Kepatuhan Pajak PKP &amp; Dokumen Lelang LPSE</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 aspect-[16/9] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.suryaRoad}
                    alt="Pekerjaan Perkerasan Jalan PT Surya Timor Perdana"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Section 3: 3 Technical Field Engineering Plates */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8 border-b border-slate-300">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="font-mono text-xs font-bold text-[#EA580C]">DIVISI KONSTRUKSI</div>
                  <h2 className="font-space text-3xl font-bold mt-1">Tiga Bidang Keahlian Teknis</h2>
                </div>
                <Link href={`/demo/${SLUG}/galeri`} className="text-xs font-bold text-[#EA580C] underline underline-offset-4">
                  Lihat Spesifikasi Teknis Lapangan &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 border-t border-l border-slate-300 md:grid-cols-3">
                {FIELD_GALLERY.map((g) => (
                  <article key={g.title} className="border-r border-b border-slate-300 bg-white">
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100 ring-1 ring-inset ring-black/10">
                      <img src={g.image} alt={g.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="font-mono text-xs font-bold text-[#EA580C]">{g.sector}</div>
                      <h3 className="font-space text-lg font-bold text-[#0F172A]">{g.title}</h3>
                      <p className="text-xs leading-relaxed text-slate-600">{g.specs}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 4 & 5: Rekam Kontrak & Alur Tender */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-12">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <div className="font-mono text-xs font-bold text-[#EA580C]">PENGALAMAN PEKERJAAN</div>
                    <h2 className="font-space text-3xl font-bold">Ringkasan Kontrak Kerja Pilihan</h2>
                  </div>
                  <Link href={`/demo/${SLUG}/layanan`} className="text-xs font-bold text-[#EA580C] underline underline-offset-4">
                    Filter Daftar Proyek &amp; Ajukan RFQ &rarr;
                  </Link>
                </div>
                <div className="overflow-x-auto border border-slate-300">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-300 bg-slate-100 font-space text-xs font-bold">
                      <tr>
                        <th className="px-4 py-3">Kode Kontrak</th>
                        <th className="px-4 py-3">Nama Pekerjaan &amp; Sektor</th>
                        <th className="px-4 py-3">Nilai Kontrak</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {CONTRACTS.map((c) => (
                        <tr key={c.code}>
                          <td className="px-4 py-3.5 font-mono text-xs font-bold">{c.code}</td>
                          <td className="px-4 py-3.5">
                            <div className="font-semibold">{c.name}</div>
                            <div className="text-xs text-slate-600">{c.sector} | {c.client}</div>
                          </td>
                          <td className="px-4 py-3.5 font-mono font-bold tabular-nums">{c.value}</td>
                          <td className="px-4 py-3.5 text-xs font-bold text-[#EA580C]">{c.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-6 border-t border-slate-300 pt-10">
                <div>
                  <div className="font-mono text-xs font-bold text-[#EA580C]">PROSEDUR PENGADAAN</div>
                  <h2 className="font-space text-3xl font-bold mt-1">Alur Pelaksanaan Tender &amp; Proyek</h2>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {PROCUREMENT_FLOW.map((pf) => (
                    <div key={pf.step} className="border border-slate-300 bg-slate-50 p-5 space-y-2">
                      <div className="font-mono text-xs font-bold text-[#EA580C]">Tahap {pf.step}</div>
                      <h3 className="font-space text-base font-bold">{pf.title}</h3>
                      <p className="text-xs leading-relaxed text-slate-700">{pf.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 6 & 7: Kesiapan Alat & CTA Band */}
            <section className="bg-[#0F172A] text-white border-t-2 border-[#EA580C]">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5 max-w-[60ch]">
                  <h2 className="font-space text-2xl sm:text-3xl font-bold">
                    Jadwalkan peninjauan lokasi atau kirim undangan pengadaan ke kantor kami.
                  </h2>
                  <p className="text-sm text-slate-300">
                    Tim teknik sipil kami siap menyiapkan rincian metode kerja serta penawaran RAB terukur di Kupang.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[48px] items-center bg-[#EA580C] px-6 text-sm font-bold text-white hover:bg-[#C2410C]"
                  >
                    Kirim Undangan Survei
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex min-h-[48px] items-center border border-slate-500 px-5 text-sm font-bold text-white hover:border-white"
                  >
                    Isi Formulir RFQ
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b-2 border-[#0F172A] pb-6 space-y-2">
              <h1 className="font-space text-3xl font-bold sm:text-4xl">
                Profil Perusahaan, Legalitas &amp; Kesiapan Alat Berat
              </h1>
              <p className="max-w-[65ch] text-sm leading-relaxed text-slate-700">
                PT Surya Timor Perdana berdomisili resmi di Jalan Timor Raya No. 219, Oeba, Kota Kupang,
                didukung tenaga ahli bersertifikat SKK Konstruksi dan K3 Umum.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-slate-300 p-6 space-y-2">
                <h2 className="font-space text-xl font-bold">Visi Korporasi</h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Menjadi perusahaan kontraktor sipil regional yang diakui integritas mutunya dalam
                  membangun prasarana jalan, gedung, dan tata air di Nusa Tenggara Timur.
                </p>
              </div>
              <div className="border border-slate-300 p-6 space-y-2">
                <h2 className="font-space text-xl font-bold">Misi Pelaksanaan Konstruksi</h2>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                  <li>Mematuhi spesifikasi teknis SNI, keselamatan kerja K3, dan ketepatan waktu kontrak.</li>
                  <li>Mengoptimalkan armada alat berat milik sendiri guna menjaga kelancaran progres harian proyek.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-slate-300 p-5 space-y-2">
                <FileCheck2 className="h-5 w-5 text-[#EA580C]" />
                <div className="font-space font-bold">SBUJK &amp; NIB OSS Aktif</div>
                <p className="text-xs text-slate-600">
                  Kualifikasi Menengah (M1) subklasifikasi Jasa Pelaksana Konstruksi Jalan Raya (SI003) &amp; Bangunan Gedung (BG009).
                </p>
              </div>
              <div className="border border-slate-300 p-5 space-y-2">
                <Building2 className="h-5 w-5 text-[#EA580C]" />
                <div className="font-space font-bold">Kepatuhan Pajak &amp; PKP</div>
                <p className="text-xs text-slate-600">
                  Pengusaha Kena Pajak resmi dengan rekam jejak pelaporan SPT tahunan dan faktur e-Bupot lengkap untuk kontrak korporasi/BUMN.
                </p>
              </div>
              <div className="border border-slate-300 p-5 space-y-2">
                <Wrench className="h-5 w-5 text-[#EA580C]" />
                <div className="font-space font-bold">Workshop &amp; Pool Sendiri</div>
                <p className="text-xs text-slate-600">
                  Peralatan berat terawat di pool Kupang sehingga pemenuhan jadwal lapangan tidak tertunda antrean sewa luar.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-space text-2xl font-bold">Daftar Alat Berat &amp; Sarana Milik Sendiri</h2>
              <div className="overflow-x-auto border border-slate-300">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-300 bg-slate-100 font-space text-xs font-bold">
                    <tr>
                      <th className="px-4 py-3">Jenis Peralatan</th>
                      <th className="px-4 py-3">Jumlah</th>
                      <th className="px-4 py-3">Status &amp; Lokasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {EQUIPMENT.map((eq) => (
                      <tr key={eq.name}>
                        <td className="px-4 py-3 font-semibold">{eq.name}</td>
                        <td className="px-4 py-3 font-mono tabular-nums">{eq.qty}</td>
                        <td className="px-4 py-3 text-slate-700">{eq.condition}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
            <div className="flex flex-col gap-4 border-b-2 border-[#0F172A] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-space text-3xl font-bold sm:text-4xl">
                  Rekam Kontrak Proyek &amp; Pengajuan RFQ Tender
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Saring pengalaman kerja sesuai bidang proyek Anda lalu ajukan undangan peninjauan lokasi.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['Semua', 'Jalan & Jembatan', 'Gedung', 'Sumber Daya Air'] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSectorFilter(sec)}
                    className={`min-h-[44px] border px-3.5 text-xs font-bold ${
                      sectorFilter === sec
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F172A]'
                    }`}
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-8 overflow-x-auto border border-slate-300">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-300 bg-slate-100 font-space text-xs font-bold">
                    <tr>
                      <th className="px-4 py-3">Kode</th>
                      <th className="px-4 py-3">Nama Pekerjaan</th>
                      <th className="px-4 py-3">Nilai Kontrak</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredContracts.map((c) => (
                      <tr key={c.code} className="hover:bg-slate-50">
                        <td className="px-4 py-3.5 font-mono text-xs font-bold">{c.code}</td>
                        <td className="px-4 py-3.5">
                          <div className="font-semibold text-[#0F172A]">{c.name}</div>
                          <div className="text-xs text-slate-600">
                            {c.sector} | Pemberi Tugas: {c.client}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-mono font-bold tabular-nums">{c.value}</td>
                        <td className="px-4 py-3.5 text-xs font-semibold text-[#EA580C]">
                          {c.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <aside className="lg:col-span-4 border-2 border-[#0F172A] bg-slate-50 p-6 space-y-4">
                <div className="border-b border-slate-300 pb-3">
                  <div className="font-mono text-xs font-bold text-[#EA580C]">UNDANGAN TENDER / RAB</div>
                  <h2 className="font-space text-xl font-bold mt-1">Kirim Kebutuhan Proyek</h2>
                </div>

                <div>
                  <label htmlFor="rfq-scope" className="block text-xs font-bold mb-1.5">
                    Lingkup Pekerjaan
                  </label>
                  <select
                    id="rfq-scope"
                    value={rfqScope}
                    onChange={(e) => setRfqScope(e.target.value)}
                    className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-sm"
                  >
                    <option value="Konstruksi Gedung Komersial / Kantor">Konstruksi Gedung Komersial / Kantor</option>
                    <option value="Perkerasan Jalan Aspal / Beton">Perkerasan Jalan Aspal / Beton</option>
                    <option value="Jembatan Bentang & Talud Drainase">Jembatan Bentang &amp; Talud Drainase</option>
                    <option value="Pabrik / Gudang Rangka Baja">Pabrik / Gudang Rangka Baja</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rfq-scale" className="block text-xs font-bold mb-1.5">
                    Perkiraan Skala Luas / Panjang
                  </label>
                  <select
                    id="rfq-scale"
                    value={areaScale}
                    onChange={(e) => setAreaScale(e.target.value)}
                    className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-sm"
                  >
                    <option value="< 500 m2">&lt; 500 m2 (Skala Kecil)</option>
                    <option value="500 - 1.500 m2">500 - 1.500 m2 (Skala Menengah)</option>
                    <option value="> 1.500 m2 / Koridor Kilometer">&gt; 1.500 m2 / Infrastruktur Jalan</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleSubmitRfq}
                  className="min-h-[48px] w-full bg-[#EA580C] px-4 text-sm font-bold text-white hover:bg-[#C2410C] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Ajukan Undangan Survei &rarr;
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b-2 border-[#0F172A] pb-5">
              <h1 className="font-space text-3xl font-bold sm:text-4xl">
                Dokumentasi Pekerjaan Lapangan &amp; Standar Mutu
              </h1>
              <p className="mt-1 text-sm text-slate-600 max-w-[65ch]">
                Catatan pengendalian mutu teknis pada pekerjaan struktur gedung, perkerasan jalan raya,
                serta sumber daya air di wilayah Nusa Tenggara Timur.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {FIELD_GALLERY.map((item) => (
                <article key={item.title} className="border border-slate-300 bg-white flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/10">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="font-mono text-xs font-bold text-[#EA580C]">{item.sector}</div>
                      <h2 className="font-space text-lg font-bold mt-1">{item.title}</h2>
                      <p className="mt-2 text-xs leading-relaxed text-slate-700">{item.specs}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setRfqScope(item.title);
                        saveDraft(SLUG, {
                          itemTitle: `Konsultasi Teknis: ${item.title}`,
                          details: item.specs,
                          estimatedTotal: 'Menunggu Rencana Anggaran Biaya (RAB)',
                          updatedAt: new Date().toISOString(),
                        });
                        router.push(`/demo/${SLUG}/kontak`);
                      }}
                      className="min-h-[44px] w-full border border-[#0F172A] text-xs font-bold hover:bg-[#0F172A] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Minta Penawaran Bidang Ini
                    </button>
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
            prefix="STP"
            theme="light"
            radiusClass="rounded-none"
            accentBgClass="bg-[#EA580C] hover:bg-[#C2410C]"
            headingFontClass="font-space"
            address={showcase.address}
            hours="Senin - Sabtu, 08.00 - 17.00 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Kantor Pusat & Undangan Pengadaan"
            pageIntro="Serahkan dokumen undangan tender, permohonan survei lokasi, atau permintaan penyusunan RAB awal bersama tim teknik sipil kami."
            formTitle="Formulir Pengajuan Survei & Penawaran RAB"
            nameLabel="Nama Pejabat / Perusahaan"
            namePlaceholder="Contoh: PPK Dinas PUPR / PT Mitra Niaga"
            dateLabel="Usulan Tanggal Peninjauan Lapangan"
            notesPlaceholder="Sebutkan lokasi koordinat pekerjaan atau lampiran jadwal aanwijzing..."
            submitLabel="Terbitkan Tiket Pengajuan Proyek"
            defaultSummary="Undangan Survei Pekerjaan Konstruksi Sipil Kupang"
            defaultTotal="Menunggu Evaluasi BOQ"
            highlights={[
              'Menyertakan dokumen legalitas SBUJK, NIB OSS, dan daftar alat milik sendiri.',
              'Survei awal wilayah Kota Kupang dijadwalkan maksimal 2 hari kerja.',
            ]}
          />
        )}
      </main>

      {/* 4-Column Industrial Contractor Footer */}
      <footer className="border-t-2 border-[#0F172A] bg-[#0F172A] text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="font-space text-sm font-bold text-white">PT SURYA TIMOR PERDANA</div>
            <p className="leading-relaxed text-slate-400">
              Perusahaan kontraktor infrastruktur jalan, jembatan, gedung, dan tata air di Kota Kupang, NTT.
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
            <div className="font-bold text-white text-sm mb-3">Bidang Subklasifikasi</div>
            <ul className="space-y-2 text-slate-400">
              <li>Konstruksi Jalan Raya (SI003)</li>
              <li>Konstruksi Bangunan Gedung (BG009)</li>
              <li>Drainase &amp; Irigasi Sipil</li>
              <li>Sewa Alat Berat Internal Proyek</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Kantor &amp; Kontak</div>
            <div className="text-slate-400">{showcase.address}</div>
            <div className="text-slate-400">Senin - Sabtu, 08.00 - 17.00 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-[#FB923C] hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
