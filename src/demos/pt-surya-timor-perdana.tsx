'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Building2, FileCheck2, Wrench } from 'lucide-react';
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
    <div
      className="min-h-screen font-jakarta text-[#0F172A]"
      style={{
        backgroundColor: '#F5F5F2',
        backgroundImage:
          'repeating-linear-gradient(135deg, transparent 0 11px, rgba(15, 23, 42, 0.035) 11px 12px)',
      }}
    >
      {/* Sharp 0px Framed-Grid Header */}
      <header className="sticky top-0 z-40 border-b border-slate-400 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={40} />
            <div>
              <div className="font-space text-base font-bold tracking-tight text-[#0F172A]">
                PT SURYA TIMOR PERDANA
              </div>
              <div className="text-xs text-slate-600">
                Kontraktor Sipil Jalan, Jembatan &amp; Gedung | Jl. Timor Raya No. 219, Kupang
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
                      : 'border-transparent text-slate-700 hover:border-slate-400 hover:text-[#0F172A]'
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
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
            {/* Blueprint Framed Grid Top Block with L-Shaped Corner Brackets */}
            <section className="relative border border-slate-400 bg-white/95 p-5 sm:p-8">
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-t-2 border-l-2 border-[#0F172A]" />
              <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-t-2 border-r-2 border-[#0F172A]" />
              <span aria-hidden="true" className="pointer-events-none absolute left-0 bottom-0 h-4 w-4 border-b-2 border-l-2 border-[#0F172A]" />
              <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-b-2 border-r-2 border-[#0F172A]" />

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="border border-[#C2410C] px-2 py-0.5 font-bold text-[#C2410C]">
                      Klasifikasi SBUJK M1
                    </span>
                    <span>Kantor Jl. Timor Raya No. 219, Oeba</span>
                  </div>
                  <h1 className="font-space text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl text-balance">
                    Kontraktor infrastruktur jalan raya, jembatan, gedung, dan tata air NTT.
                  </h1>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-700 max-w-[56ch]">
                    Dipimpin direksi teknis berpengalaman pada pekerjaan preservasi BPJN NTT dan
                    pembangunan gedung pemerintahan dengan peralatan berat milik sendiri di pool Oeba.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#C2410C] px-5 text-xs sm:text-sm font-bold text-white hover:bg-[#9A3412] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Daftar Kontrak &amp; Ajukan RFQ</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex min-h-[44px] items-center border border-[#0F172A] px-5 text-xs sm:text-sm font-bold hover:bg-[#0F172A] hover:text-white transition-colors duration-150"
                    >
                      Legalitas &amp; Alat Berat
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                  <div className="col-span-2 aspect-[16/9] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                    <img
                      src={DEMO_IMAGES.suryaBuilding}
                      alt="Konstruksi Gedung PT Surya Timor Perdana Kupang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="aspect-[16/10] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                    <img
                      src={DEMO_IMAGES.suryaRoad}
                      alt="Perkerasan Aspal Jalan PT Surya Timor Perdana"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="aspect-[16/10] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                    <img
                      src={DEMO_IMAGES.suryaWater}
                      alt="Saluran Irigasi PT Surya Timor Perdana"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Frame 2: Legalitas & Peralatan Register */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 border border-slate-400 bg-white/95 p-6 space-y-4">
                <div className="text-xs font-bold text-[#C2410C]">Dokumen &amp; Klasifikasi</div>
                <h2 className="font-space text-2xl font-bold">Kesiapan Administrasi Lelang</h2>
                <dl className="divide-y divide-slate-200 text-xs sm:text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-slate-600">Subklasifikasi Jalan</dt>
                    <dd className="font-mono font-bold">SI003 (Menengah M1)</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-slate-600">Subklasifikasi Gedung</dt>
                    <dd className="font-mono font-bold">BG009 (Menengah M1)</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-slate-600">Status Perpajakan</dt>
                    <dd className="font-mono font-bold">PKP Resmi &amp; OSS Aktif</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-slate-600">Pool Alat Berat</dt>
                    <dd className="font-mono font-bold">Oeba, Kota Kupang</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 border border-slate-400 bg-white/95 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-300 pb-3">
                  <div>
                    <div className="text-xs font-bold text-[#C2410C]">Pengalaman Pekerjaan</div>
                    <h2 className="font-space text-2xl font-bold">Ringkasan Kontrak Kerja</h2>
                  </div>
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] hover:underline"
                  >
                    <span>Ajukan Survei RFQ</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-slate-300 bg-slate-100 font-mono text-xs">
                      <tr>
                        <th className="px-3 py-2.5">Kode</th>
                        <th className="px-3 py-2.5">Paket Pekerjaan</th>
                        <th className="px-3 py-2.5">Nilai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {CONTRACTS.map((c) => (
                        <tr key={c.code}>
                          <td className="px-3 py-2.5 font-mono font-bold">{c.code}</td>
                          <td className="px-3 py-2.5">
                            <div className="font-semibold">{c.name}</div>
                            <div className="text-xs text-slate-500">{c.client}</div>
                          </td>
                          <td className="px-3 py-2.5 font-mono font-bold tabular-nums">{c.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Pool Alat Berat Oeba & Permintaan Penawaran RFQ */}
            <section className="border border-[#0F172A] bg-[#0F172A] text-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-2">
                  <div className="text-xs font-bold text-orange-400">Pool Alat Berat Oeba &amp; Permintaan Penawaran RFQ</div>
                  <h2 className="font-space text-2xl font-bold">
                    Excavator, Motor Grader, Vibro Roller, dan Dump Truck milik sendiri siap mobilisasi.
                  </h2>
                  <p className="text-sm text-slate-300 max-w-[58ch]">
                    Jadwal pekerjaan konstruksi terjaga tanpa menunggu antrean penyewaan pihak ketiga di seluruh
                    wilayah daratan Timor dan Nusa Tenggara Timur.
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#C2410C] px-5 text-xs font-bold text-white hover:bg-[#9A3412] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    <span>Ajukan Penawaran RFQ</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/tentang`}
                    className="inline-flex min-h-[44px] items-center border border-slate-500 px-5 text-xs font-bold text-white hover:border-white"
                  >
                    Daftar Alat Berat
                  </Link>
                </div>
              </div>
            </section>
          </div>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border border-slate-400 bg-white p-6 sm:p-8 space-y-3">
              <h1 className="font-space text-3xl font-bold sm:text-4xl">
                Profil Perusahaan, Legalitas &amp; Kesiapan Alat Berat
              </h1>
              <p className="max-w-[65ch] text-sm leading-relaxed text-slate-700">
                PT Surya Timor Perdana berdomisili resmi di Jalan Timor Raya No. 219, Oeba, Kota Kupang,
                didukung tenaga ahli bersertifikat SKK Konstruksi dan K3 Umum.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-slate-400 bg-white p-6 space-y-2">
                <h2 className="font-space text-xl font-bold">Visi Korporasi</h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Menjadi perusahaan kontraktor sipil regional yang diakui integritas mutunya dalam
                  membangun prasarana jalan, gedung, dan tata air di Nusa Tenggara Timur.
                </p>
              </div>
              <div className="border border-slate-400 bg-white p-6 space-y-2">
                <h2 className="font-space text-xl font-bold">Misi Pelaksanaan Konstruksi</h2>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                  <li>Mematuhi spesifikasi teknis SNI, keselamatan kerja K3, dan ketepatan waktu kontrak.</li>
                  <li>Mengoptimalkan armada alat berat milik sendiri guna menjaga kelancaran progres harian proyek.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-slate-400 bg-white p-5 space-y-2">
                <FileCheck2 className="h-5 w-5 text-[#C2410C]" />
                <div className="font-space font-bold">SBUJK &amp; NIB OSS Aktif</div>
                <p className="text-xs text-slate-600">
                  Kualifikasi Menengah (M1) subklasifikasi Jasa Pelaksana Konstruksi Jalan Raya (SI003) &amp; Bangunan Gedung (BG009).
                </p>
              </div>
              <div className="border border-slate-400 bg-white p-5 space-y-2">
                <Building2 className="h-5 w-5 text-[#C2410C]" />
                <div className="font-space font-bold">Kepatuhan Pajak &amp; PKP</div>
                <p className="text-xs text-slate-600">
                  Pengusaha Kena Pajak resmi dengan rekam jejak pelaporan SPT tahunan dan faktur e-Bupot lengkap untuk kontrak korporasi/BUMN.
                </p>
              </div>
              <div className="border border-slate-400 bg-white p-5 space-y-2">
                <Wrench className="h-5 w-5 text-[#C2410C]" />
                <div className="font-space font-bold">Workshop &amp; Pool Sendiri</div>
                <p className="text-xs text-slate-600">
                  Peralatan berat terawat di pool Kupang sehingga pemenuhan jadwal lapangan tidak tertunda antrean sewa luar.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-space text-2xl font-bold">Daftar Alat Berat &amp; Sarana Milik Sendiri</h2>
              <div className="overflow-x-auto border border-slate-400 bg-white">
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
            <div className="flex flex-col gap-4 border-b-2 border-[#0F172A] pb-5 sm:flex-row sm:items-end sm:justify-between bg-white p-6 border border-slate-400">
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
              <div className="lg:col-span-8 overflow-x-auto border border-slate-400 bg-white">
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
                        <td className="px-4 py-3.5 text-xs font-semibold text-[#C2410C]">
                          {c.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <aside className="lg:col-span-4 border-2 border-[#0F172A] bg-white p-6 space-y-4">
                <div className="border-b border-slate-300 pb-3">
                  <div className="text-xs font-bold text-[#C2410C]">Undangan Tender &amp; RAB</div>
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
                  className="min-h-[48px] w-full bg-[#C2410C] px-4 text-sm font-bold text-white hover:bg-[#9A3412] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Ajukan Undangan Survei
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border border-slate-400 bg-white p-6">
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
                <article key={item.title} className="border border-slate-400 bg-white flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/10">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="text-xs font-bold text-[#C2410C]">{item.sector}</div>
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
            accentBgClass="bg-[#C2410C] hover:bg-[#9A3412]"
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

      {/* Compact Industrial Footer */}
      <footer className="border-t-2 border-[#0F172A] bg-[#0F172A] text-slate-300 text-xs">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-space text-sm font-bold text-white">PT SURYA TIMOR PERDANA</div>
              <div className="text-slate-400">{showcase.address}</div>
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
