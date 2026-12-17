'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Anchor,
  ArrowRight,
  Box,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  PackageCheck,
  Phone,
  Plane,
  Plus,
  Search,
  ShieldCheck,
  Ship,
  Truck,
} from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'lsj-express-kupang';

const ROUTES = [
  { origin: 'Jakarta', mode: 'Kapal Laut Cepat (Container / Roro)', ratePerKg: 7500, minKg: 50, eta: '6 - 8 Hari' },
  { origin: 'Surabaya', mode: 'Kapal Laut Rutin Tanjung Perak - Tenau', ratePerKg: 5500, minKg: 50, eta: '4 - 6 Hari' },
  { origin: 'Makassar', mode: 'Kargo Laut & Udara', ratePerKg: 6000, minKg: 30, eta: '3 - 5 Hari' },
];

const DIVISIONS = [
  {
    icon: Ship,
    title: 'Kargo Kapal Laut Reguler (FCL & LCL)',
    desc: 'Pengiriman muatan penuh kontainer maupun eceran konsolidasi dari pelabuhan Tanjung Priok dan Tanjung Perak langsung ke Pelabuhan Tenau, Kupang.',
  },
  {
    icon: Plane,
    title: 'Ekspedisi Kargo Udara Prioritas',
    desc: 'Jalur udara harian melalui Bandara El Tari Kupang untuk dokumen kontrak, suku cadang mendesak, serta pasokan farmasi bernilai tinggi.',
  },
  {
    icon: Truck,
    title: 'Pengiriman Motor & Kendaraan Niaga',
    desc: 'Penanganan khusus unit sepeda motor bebek, skutik, hingga trail dilengkapi pelapis kardus tebal, bubble wrap penuh, dan catatan foto sebelum muat.',
  },
  {
    icon: Anchor,
    title: 'Logistik Material Proyek & Konstruksi',
    desc: 'Pengangkutan besi beton, genset, panel surya, dan alat berat ringan menuju gudang kontraktor atau lokasi pembangunan di daratan Timor.',
  },
];

const WORKFLOW = [
  {
    step: '01',
    title: 'Konsultasi Berat & Jadwal Kapal',
    desc: 'Tim kami menghitung volume atau berat aktual barang serta memilih jadwal keberangkatan kapal terdekat dari Jakarta, Surabaya, atau Makassar.',
  },
  {
    step: '02',
    title: 'Penjemputan & Packing Gudang',
    desc: 'Armada pick-up mengambil barang di supplier Anda (gratis >= 100 kg) lalu melakukan pengepakan kayu atau karung pelindung sesuai jenis barang.',
  },
  {
    step: '03',
    title: 'Pelayaran & Pelacakan Resi',
    desc: 'Setiap koli diterbitkan nomor resi digital dan laporan serah terima muat kapal sehingga tim penerima di Kupang dapat memantau pergerakan kargo.',
  },
  {
    step: '04',
    title: 'Bongkar Tenau & Antar ke Alamat',
    desc: 'Setelah kapal bersandar di Pelabuhan Tenau, tim Kupang melakukan sortir cepat dan mengantarkan langsung ke ruko, kantor, atau gudang tujuan.',
  },
];

const CLIENT_SECTORS = [
  {
    sector: 'Toko Bangunan & Bahan Listrik',
    quote: 'Pasokan keramik dan kabel dari Surabaya masuk tepat waktu tiap dua minggu tanpa peti yang pecah saat bongkar di Tenau.',
    author: 'Toko Bahan Bangunan Sinar Timor, Oebobo',
  },
  {
    sector: 'Kontraktor Infrastruktur & Pengadaan',
    quote: 'Pengiriman genset dan perlengkapan proyek jalan ke Kupang terbantu oleh surat jalan lengkap dan tarif per kilogram yang jelas di awal.',
    author: 'Divisi Logistik Proyek Infrastruktur NTT',
  },
  {
    sector: 'Distributor Grosir & Ritel Kupang',
    quote: 'Sistem resi dan layanan jemput gratis dari gudang supplier di Jakarta sangat memudahkan restok barang toko kami setiap bulan.',
    author: 'Gudang Niaga Kelapa Lima, Kota Kupang',
  },
];

const RESI_DB: Record<
  string,
  {
    code: string;
    sender: string;
    route: string;
    weight: string;
    status: string;
    steps: string[];
  }
> = {
  'LSJ-2601': {
    code: 'LSJ-2601',
    sender: 'Distributor Bahan Bangunan Surabaya',
    route: 'Surabaya -> Pelabuhan Tenau, Kupang',
    weight: '420 Kg (12 Koli)',
    status: 'Siap Diambil / Jadwal Antar Oebobo',
    steps: [
      '14 Des: Barang diterima & ditimbang di Gudang Surabaya',
      '16 Des: Pemuatan Kontainer Kapal Roro',
      '19 Des: Kapal bersandar di Pelabuhan Tenau Kupang',
      '20 Des: Sortir gudang Kupang, siap kirim ke alamat penerima',
    ],
  },
  'LSJ-2602': {
    code: 'LSJ-2602',
    sender: 'Toko Elektronik Glodok Jakarta',
    route: 'Jakarta -> Kupang Kota',
    weight: '145 Kg (Packing Kayu 3 Peti)',
    status: 'Dalam Pelayaran Menuju Laut Jawa',
    steps: [
      '17 Des: Pick-up kurir & packing kayu pengaman Jakarta',
      '18 Des: Masuk manifest kapal keberangkatan Tanjung Priok',
    ],
  },
  'LSJ-2603': {
    code: 'LSJ-2603',
    sender: 'Kirim Motor Yamaha NMAX 155cc',
    route: 'Surabaya -> Kupang (Door to Door)',
    weight: '1 Unit Motor (Bungkus Kardus + Bubble)',
    status: 'Terkirim ke Penerima di Kelapa Lima',
    steps: [
      '10 Des: Cek fisik motor & pengemasan pelindung di Surabaya',
      '14 Des: Tiba di Pelabuhan Tenau Kupang tanpa lecet',
      '15 Des: Diserahterimakan kepada pemilik di Kelapa Lima',
    ],
  },
};

const MOTORBIKE_RATES = [
  { type: 'Motor Bebek & Matic Kecil (Beat, Mio, Supra)', jkt: 1550000, sby: 1150000 },
  { type: 'Skutik Besar (NMAX, PCX, ADV, Vespa)', jkt: 1850000, sby: 1400000 },
  { type: 'Motor Sport / Trail (KLX 150, CRF, R15)', jkt: 2150000, sby: 1650000 },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export function LsjExpressKupangDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [tab, setTab] = useState<'tarif' | 'lacak'>('tarif');
  const [selectedOrigin, setSelectedOrigin] = useState('Surabaya');
  const [weightKg, setWeightKg] = useState(100);
  const [resiInput, setResiInput] = useState('LSJ-2601');
  const [resiResult, setResiResult] = useState(RESI_DB['LSJ-2601']);
  const [resiNotFound, setResiNotFound] = useState(false);

  const activeRoute = ROUTES.find((r) => r.origin === selectedOrigin) ?? ROUTES[1];
  const billedWeight = Math.max(activeRoute.minKg, weightKg);
  const totalCargo = billedWeight * activeRoute.ratePerKg;

  const handleTrackResi = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = resiInput.trim().toUpperCase();
    const hit = RESI_DB[cleaned];
    if (hit) {
      setResiResult(hit);
      setResiNotFound(false);
    } else {
      setResiNotFound(true);
    }
  };

  const handleQuickResiHome = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = resiInput.trim().toUpperCase();
    const hit = RESI_DB[cleaned];
    if (hit) {
      setResiResult(hit);
      setResiNotFound(false);
    } else {
      setResiNotFound(true);
    }
    setTab('lacak');
    router.push(`/demo/${SLUG}/layanan`);
  };

  const handleBookCargo = () => {
    saveDraft(SLUG, {
      itemTitle: `Pengiriman Kargo ${activeRoute.origin} -> Kupang`,
      details: `Berat: ${billedWeight} Kg | Estimasi tiba ${activeRoute.eta}`,
      estimatedTotal: formatRp(totalCargo),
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
    <div className="min-h-screen bg-[#F1F5F9] text-[#0B1120]">
      {/* Corporate Top Operations Strip */}
      <div className="bg-[#060A14] text-slate-300 text-xs border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
              Jalur Jakarta, Surabaya &amp; Makassar ke Pelabuhan Tenau, Kupang
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
              Operasional Senin - Sabtu, 08.00 - 17.30 WITA
            </span>
          </div>
          <a
            href="https://wa.me/6281338219957"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#EAB308] hover:text-white"
          >
            <Phone className="h-3 w-3" />
            <span>Kantor Kupang +62 813-3821-9957</span>
          </a>
        </div>
      </div>

      {/* Maritime Navy Corporate Header */}
      <header className="sticky top-0 z-40 bg-[#0B1120] text-white border-b-2 border-[#EAB308]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={40} />
            <span className="hidden md:inline text-xs text-slate-300 border-l border-slate-700 pl-3">
              PT Lintas Samudra Jaya Express | Cabang Kota Kupang
            </span>
          </Link>

          <nav aria-label="Navigasi LSJ Express" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-sm px-3 text-xs sm:text-sm font-bold transition-colors duration-150 ${
                    active
                      ? 'bg-[#EAB308] text-[#0B1120]'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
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
            {/* Image-First Full-Bleed Port Hero */}
            <section className="relative overflow-hidden bg-[#0B1120] text-white">
              <img
                src={DEMO_IMAGES.lsjPort}
                alt="Armada Kapal Kontainer LSJ Express Menuju Pelabuhan Tenau Kupang"
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-[#0B1120]/90 to-[#0B1120]/45" />

              <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 border-l-4 border-[#EAB308] pl-3 text-xs font-bold text-[#EAB308]">
                    Profil Resmi Perusahaan Ekspedisi Laut &amp; Udara NTT
                  </div>
                  <h1 className="font-space text-4xl font-bold leading-tight sm:text-5xl text-balance">
                    Jaringan logistik antarpulau terpercaya menghubungkan Jawa dan Kupang.
                  </h1>
                  <p className="text-base leading-relaxed text-slate-200 max-w-[58ch]">
                    LSJ Express melayani pengiriman barang grosir, bahan bangunan, peralatan proyek,
                    hingga sepeda motor dari gudang konsolidasi Jakarta dan Surabaya langsung ke
                    Pelabuhan Tenau serta pengantaran pintu ke pintu di Kota Kupang.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#2563EB] px-6 text-sm font-bold text-white hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Hitung Ongkir Kargo / Kg</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex min-h-[48px] items-center border border-white/40 bg-white/5 px-5 text-sm font-bold text-white hover:border-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Profil &amp; Fasilitas Gudang
                    </Link>
                  </div>
                </div>

                {/* Anchored Resi Tracker Console */}
                <div className="lg:col-span-5 border border-slate-700 bg-[#0B1120]/95 p-6 space-y-4">
                  <div className="text-xs font-bold text-[#EAB308]">Lacak Status Pengiriman</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Masukkan nomor resi LSJ untuk memeriksa posisi muatan kapal atau status sortir di Gudang Kupang (contoh: LSJ-2601, LSJ-2602).
                  </p>
                  <form onSubmit={handleQuickResiHome} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      aria-label="Masukkan nomor resi LSJ"
                      value={resiInput}
                      onChange={(e) => setResiInput(e.target.value)}
                      placeholder="Contoh: LSJ-2601"
                      className="min-h-[44px] flex-1 bg-slate-900 border border-slate-700 px-3 text-sm font-mono text-white placeholder:text-slate-500"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] bg-[#EAB308] px-5 text-xs font-bold text-[#0B1120] hover:bg-yellow-400 active:scale-[0.96] transition-transform duration-150 ease-out inline-flex items-center justify-center gap-1.5"
                    >
                      <Search className="h-4 w-4" />
                      <span>Cek Resi</span>
                    </button>
                  </form>
                </div>
              </div>
            </section>

            {/* Section 2: Company Profile Narrative & Warehouse Visual */}
            <section className="bg-white border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
                <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.lsjWarehouse}
                    alt="Gudang Sortir dan Konsolidasi Kargo LSJ Express Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  <div className="text-xs font-bold text-[#2563EB]">Tentang Perusahaan</div>
                  <h2 className="font-space text-3xl font-bold leading-snug">
                    Gudang konsolidasi mandiri dengan kendali penuh dari hulu hingga bongkar Tenau.
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-700">
                    Kelancaran pengiriman barang ke Nusa Tenggara Timur bergantung pada ketepatan jadwal
                    muat kapal dan keutuhan kemasan. LSJ Express mengelola gudang penerima tersendiri
                    di Jakarta dan Surabaya serta armada bongkar muat khusus di Kota Kupang sehingga
                    barang dagangan maupun muatan proyek tidak berpindah tangan tanpa pengawasan.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-[#0B1120]">
                    <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 p-3">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
                      <span>Jadwal kapal roro dan kontainer rutin mingguan</span>
                    </div>
                    <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 p-3">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
                      <span>Dukungan packing kayu, karung bal, &amp; asuransi kargo</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#2563EB] hover:underline underline-offset-4"
                    >
                      <span>Pelajari Visi, Misi &amp; Fasilitas Gudang</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: 4 Divisi Bisnis Perusahaan */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-300 pb-4">
                <div>
                  <div className="text-xs font-bold text-[#2563EB]">Bidang Usaha &amp; Divisi</div>
                  <h2 className="font-space text-3xl font-bold mt-1">
                    Empat Pilar Layanan Kargo Korporat &amp; Ritel
                  </h2>
                </div>
                <Link
                  href={`/demo/${SLUG}/layanan`}
                  className="text-xs font-bold text-[#2563EB] hover:underline underline-offset-4"
                >
                  Buka Kalkulator Tarif &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {DIVISIONS.map((div) => {
                  const Icon = div.icon;
                  return (
                    <article key={div.title} className="border border-slate-300 bg-white p-6 space-y-3">
                      <div className="flex h-10 w-10 items-center justify-center bg-[#0B1120] text-[#EAB308]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-space text-lg font-bold leading-snug">{div.title}</h3>
                      <p className="text-xs leading-relaxed text-slate-600">{div.desc}</p>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Section 4: Koridor Rute & Tarif Utama */}
            <section className="bg-white border-y border-slate-200">
              <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#2563EB]">Jalur Pengiriman Resmi</div>
                    <h2 className="font-space text-3xl font-bold mt-1">
                      Rute Utama &amp; Tarif Dasar Menuju Kota Kupang
                    </h2>
                  </div>
                  <Link
                    href={`/demo/${SLUG}/galeri`}
                    className="text-xs font-bold text-[#2563EB] hover:underline underline-offset-4"
                  >
                    Lihat Tarif Kirim Sepeda Motor &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {ROUTES.map((r) => (
                    <article key={r.origin} className="border border-slate-300 bg-[#F8FAFC] p-6 space-y-3">
                      <div className="text-xs font-bold text-[#2563EB]">{r.origin} &rarr; Kota Kupang</div>
                      <h3 className="font-space text-xl font-bold">{r.mode}</h3>
                      <div className="text-xs text-slate-600">
                        Estimasi Tiba: {r.eta} | Minimal Muat {r.minKg} Kg
                      </div>
                      <div className="border-t border-slate-300 pt-3 flex items-center justify-between">
                        <span className="font-mono text-xl font-bold tabular-nums text-[#0B1120]">
                          {formatRp(r.ratePerKg)} / kg
                        </span>
                        <Link
                          href={`/demo/${SLUG}/layanan`}
                          onClick={() => setSelectedOrigin(r.origin)}
                          className="min-h-[38px] inline-flex items-center bg-[#0B1120] px-3 text-xs font-bold text-white hover:bg-[#2563EB]"
                        >
                          Hitung Berat
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 5: 4-Step Corporate Shipping Workflow */}
            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
              <div className="border-b border-slate-300 pb-4">
                <div className="text-xs font-bold text-[#2563EB]">Standar Operasional</div>
                <h2 className="font-space text-3xl font-bold mt-1">
                  Alur Penanganan Barang Dari Supplier Hingga Kupang
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {WORKFLOW.map((w) => (
                  <div key={w.step} className="border-t-2 border-[#0B1120] bg-white p-5 space-y-2 border-x border-b border-slate-200">
                    <div className="font-mono text-sm font-bold text-[#2563EB]">Tahap {w.step}</div>
                    <h3 className="font-space text-base font-bold">{w.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-600">{w.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Mitra & Sektor Klien di NTT */}
            <section className="bg-[#0B1120] text-white">
              <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
                <div className="border-b border-slate-800 pb-4">
                  <div className="text-xs font-bold text-[#EAB308]">Pengalaman Distribusi</div>
                  <h2 className="font-space text-3xl font-bold mt-1">
                    Sektor Usaha yang Mempercayakan Kargonya kepada Kami
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {CLIENT_SECTORS.map((c) => (
                    <blockquote key={c.sector} className="border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#EAB308]">
                          <Building2 className="h-4 w-4" />
                          <span>{c.sector}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-200">&ldquo;{c.quote}&rdquo;</p>
                      </div>
                      <footer className="text-xs text-slate-400 border-t border-slate-800 pt-3">
                        {c.author}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 7: Corporate CTA Banner */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
              <div className="border-2 border-[#0B1120] bg-white p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5 max-w-[60ch]">
                  <h2 className="font-space text-2xl font-bold">
                    Jadwalkan penjemputan barang dari supplier Anda minggu ini.
                  </h2>
                  <p className="text-sm text-slate-700">
                    Konsultasikan rencana pengiriman rutin perusahaan atau kiriman proyek menuju Kota Kupang dan daratan Timor.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[48px] items-center bg-[#2563EB] px-6 text-sm font-bold text-white hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Order Jemput Kargo
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex min-h-[48px] items-center border border-[#0B1120] px-5 text-sm font-bold text-[#0B1120] hover:bg-slate-100"
                  >
                    Simulasi Ongkir / Kg
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center border-b border-slate-300 pb-10">
              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs font-bold text-[#2563EB]">Profil Resmi Perusahaan</div>
                <h1 className="font-space text-3xl font-bold sm:text-4xl">
                  PT Lintas Samudra Jaya Express (LSJ Express Kupang)
                </h1>
                <p className="text-base leading-relaxed text-slate-700">
                  LSJ Express mengoperasikan gudang konsolidasi di Surabaya dan Jakarta dengan jalur
                  bongkar langsung di Pelabuhan Tenau, Kupang. Kami dibangun untuk menjawab kebutuhan
                  pelaku usaha NTT atas pengiriman kargo berat yang terjadwal, aman, dan memiliki
                  kejelasan biaya per kilogram.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2 text-xs">
                  <div className="border border-slate-300 bg-white p-4 space-y-1">
                    <Box className="h-5 w-5 text-[#2563EB]" />
                    <div className="font-bold text-sm">Packing Kayu &amp; Karung Bal</div>
                    <p className="text-slate-600">
                      Perlindungan ekstra untuk barang pecah belah, mesin usaha, maupun barang elektronik.
                    </p>
                  </div>
                  <div className="border border-slate-300 bg-white p-4 space-y-1">
                    <ShieldCheck className="h-5 w-5 text-[#2563EB]" />
                    <div className="font-bold text-sm">Kontrak Pengiriman B2B</div>
                    <p className="text-slate-600">
                      Tersedia penerbitan faktur resmi perusahaan untuk instansi pemerintah, distributor, dan kontraktor.
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.lsjWarehouse}
                  alt="Gudang Sortir dan Konsolidasi Kargo LSJ Express Kupang"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Visi & Misi Perusahaan */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-slate-300 bg-white p-6 space-y-3">
                <h2 className="font-space text-xl font-bold text-[#0B1120]">Visi Perusahaan</h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Menjadi tulang punggung distribusi logistik antarpulau yang paling andal bagi pelaku
                  dagang, proyek konstruksi, dan masyarakat di Nusa Tenggara Timur.
                </p>
              </div>
              <div className="border border-slate-300 bg-white p-6 space-y-3">
                <h2 className="font-space text-xl font-bold text-[#0B1120]">Misi Operasional</h2>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  <li>Menjaga kepastian jadwal muat kapal rutin tiap minggu dari Jawa dan Sulawesi ke Kupang.</li>
                  <li>Memberikan tarif per kilogram yang transparan tanpa pungutan mendadak saat barang diambil.</li>
                  <li>Menjamin keutuhan muatan melalui standar pengemasan gudang dan laporan foto serah terima.</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 border-b border-slate-300 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-space text-3xl font-bold sm:text-4xl">
                  Kalkulator Tarif Kargo &amp; Pelacak Resi Pengiriman
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Hitung ongkos kirim berdasarkan kota asal atau pantau status resi LSJ Anda secara langsung.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTab('tarif')}
                  className={`min-h-[44px] px-4 text-xs font-bold border ${
                    tab === 'tarif'
                      ? 'border-[#0B1120] bg-[#0B1120] text-white'
                      : 'border-slate-300 bg-white text-[#0B1120]'
                  }`}
                >
                  Cek Tarif Kargo
                </button>
                <button
                  type="button"
                  onClick={() => setTab('lacak')}
                  className={`min-h-[44px] px-4 text-xs font-bold border ${
                    tab === 'lacak'
                      ? 'border-[#0B1120] bg-[#0B1120] text-white'
                      : 'border-slate-300 bg-white text-[#0B1120]'
                  }`}
                >
                  Lacak Nomor Resi
                </button>
              </div>
            </div>

            {tab === 'tarif' ? (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
                <div className="lg:col-span-7 border border-slate-300 bg-white p-6 space-y-6">
                  <div>
                    <div className="text-xs font-bold text-slate-700 mb-2">Kota Asal Keberangkatan</div>
                    <div className="grid grid-cols-3 gap-2">
                      {ROUTES.map((r) => (
                        <button
                          key={r.origin}
                          type="button"
                          onClick={() => setSelectedOrigin(r.origin)}
                          className={`min-h-[44px] border text-xs font-bold ${
                            selectedOrigin === r.origin
                              ? 'border-[#2563EB] bg-[#2563EB] text-white'
                              : 'border-slate-300 bg-slate-50 text-[#0B1120]'
                          }`}
                        >
                          {r.origin}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border border-slate-300 bg-slate-50 p-4">
                    <div>
                      <div className="text-xs font-bold text-slate-700">Estimasi Berat Kargo (Kg)</div>
                      <div className="text-xs text-slate-500">Minimum tagihan {activeRoute.minKg} Kg</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Kurangi berat 10 kg"
                        onClick={() => setWeightKg((w) => Math.max(10, w - 10))}
                        className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-20 text-center font-mono text-base font-bold tabular-nums">
                        {weightKg} Kg
                      </span>
                      <button
                        type="button"
                        aria-label="Tambah berat 10 kg"
                        onClick={() => setWeightKg((w) => Math.min(5000, w + 10))}
                        className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <aside className="lg:col-span-5 border-2 border-[#0B1120] bg-white p-6 space-y-4">
                  <div className="text-xs font-bold text-[#2563EB]">Ringkasan Ongkos Kirim</div>
                  <h2 className="font-space text-xl font-bold">
                    {activeRoute.origin} &rarr; Kota Kupang
                  </h2>
                  <div className="space-y-2 border-t border-slate-200 pt-3 text-sm">
                    <div className="flex justify-between">
                      <span>Tarif / Kg</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatRp(activeRoute.ratePerKg)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Berat Terhitung</span>
                      <span className="font-mono font-semibold tabular-nums">{billedWeight} Kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimasi Kapal Tiba</span>
                      <span className="font-semibold">{activeRoute.eta}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold">
                      <span>Total Biaya</span>
                      <span className="font-mono text-xl text-[#2563EB] tabular-nums">
                        {formatRp(totalCargo)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleBookCargo}
                    className="min-h-[48px] w-full bg-[#2563EB] text-sm font-bold text-white hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Jadwalkan Penjemputan Kargo &rarr;
                  </button>
                </aside>
              </div>
            ) : (
              <div className="space-y-6 border border-slate-300 bg-white p-6">
                <form onSubmit={handleTrackResi} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={resiInput}
                    onChange={(e) => setResiInput(e.target.value)}
                    placeholder="Masukkan resi (LSJ-2601, LSJ-2602, atau LSJ-2603)"
                    className="min-h-[44px] flex-1 border border-slate-400 px-3 font-mono text-sm"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] bg-[#0B1120] px-6 text-xs font-bold text-white hover:bg-[#2563EB]"
                  >
                    Cek Status Resi
                  </button>
                </form>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="text-slate-600 self-center">Contoh resi aktif:</span>
                  {(['LSJ-2601', 'LSJ-2602', 'LSJ-2603'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setResiInput(code);
                        setResiResult(RESI_DB[code]);
                        setResiNotFound(false);
                      }}
                      className="border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono font-bold hover:border-[#2563EB]"
                    >
                      {code}
                    </button>
                  ))}
                </div>

                {resiNotFound ? (
                  <div className="border border-red-300 bg-red-50 p-4 text-sm text-red-900">
                    Nomor resi tidak ditemukan. Silakan periksa kembali atau coba contoh LSJ-2601 s/d LSJ-2603.
                  </div>
                ) : (
                  <div className="border border-slate-300 bg-slate-50 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 pb-3">
                      <div>
                        <div className="font-mono text-lg font-bold text-[#2563EB]">
                          {resiResult.code}
                        </div>
                        <div className="text-xs text-slate-600">
                          {resiResult.route} | {resiResult.weight}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 bg-[#0B1120] px-3 py-1.5 text-xs font-bold text-[#EAB308]">
                        <PackageCheck className="h-4 w-4" />
                        {resiResult.status}
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5">
                      {resiResult.steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-slate-300 pb-5">
              <h1 className="font-space text-3xl font-bold sm:text-4xl">
                Tarif Pengiriman Sepeda Motor Antarpulau ke Kupang
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 max-w-[65ch]">
                Tarif di bawah sudah termasuk pembungkusan pelindung kardus dan bubble wrap penuh serta asuransi pelayaran dasar.
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-300 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-300 bg-[#0B1120] text-white text-xs">
                  <tr>
                    <th className="px-5 py-3.5">Kategori Sepeda Motor</th>
                    <th className="px-5 py-3.5">Dari Jakarta</th>
                    <th className="px-5 py-3.5">Dari Surabaya</th>
                    <th className="px-5 py-3.5">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {MOTORBIKE_RATES.map((m) => (
                    <tr key={m.type}>
                      <td className="px-5 py-4 font-bold">{m.type}</td>
                      <td className="px-5 py-4 font-mono font-bold tabular-nums">{formatRp(m.jkt)}</td>
                      <td className="px-5 py-4 font-mono font-bold tabular-nums">{formatRp(m.sby)}</td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            saveDraft(SLUG, {
                              itemTitle: `Pengiriman Motor: ${m.type}`,
                              details: 'Termasuk bungkus pelindung penuh ke Kupang',
                              estimatedTotal: formatRp(m.sby) + ' (Surabaya) / ' + formatRp(m.jkt) + ' (Jakarta)',
                              updatedAt: new Date().toISOString(),
                            });
                            router.push(`/demo/${SLUG}/kontak`);
                          }}
                          className="min-h-[38px] bg-[#2563EB] px-3 text-xs font-bold text-white hover:bg-blue-700"
                        >
                          Pesan Kirim
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="LSJ"
            theme="light"
            radiusClass="rounded-none"
            accentBgClass="bg-[#2563EB] hover:bg-blue-700"
            headingFontClass="font-space"
            address={showcase.address}
            hours="Senin - Sabtu, 08.00 - 17.30 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Jadwalkan Penjemputan Kargo & Surat Jalan"
            pageIntro="Daftarkan alamat pengambilan barang di Jakarta, Surabaya, atau cabang penerima di Kupang."
            formTitle="Formulir Order Pengiriman LSJ Express"
            nameLabel="Nama Pengirim / Penerima di Kupang"
            namePlaceholder="Contoh: Toko Sinar Baru Kupang"
            dateLabel="Tanggal Rencana Pick-Up Barang"
            notesPlaceholder="Tuliskan alamat gudang asal di Surabaya/Jakarta serta isi kemasan (elektronik, pakaian, suku cadang, atau motor)..."
            submitLabel="Terbitkan Surat Order Penjemputan"
            defaultSummary="Pengiriman Kargo Surabaya -> Kupang (100 Kg)"
            defaultTotal="Rp 550.000"
            highlights={[
              'Gratis penjemputan dalam kota Surabaya & Jakarta untuk berat di atas 100 Kg.',
              'Laporan foto serah terima kendaraan/koli dikirim saat muat kapal.',
            ]}
          />
        )}
      </main>

      {/* 4-Column Maritime Corporate Footer */}
      <footer className="border-t-2 border-[#EAB308] bg-[#0B1120] text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="font-space text-sm font-bold text-white">PT Lintas Samudra Jaya Express</div>
            <p className="leading-relaxed text-slate-400">
              Ekspedisi muatan kapal laut, udara, dan pengiriman unit motor tujuan Pelabuhan Tenau serta Kota Kupang, NTT.
            </p>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Profil Perusahaan</div>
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
            <div className="font-bold text-white text-sm mb-3">Koridor Utama</div>
            <ul className="space-y-2 text-slate-400">
              <li>Jakarta (Tj. Priok) &rarr; Kupang</li>
              <li>Surabaya (Tj. Perak) &rarr; Kupang</li>
              <li>Makassar &rarr; Kupang</li>
              <li>Pengiriman Sepeda Motor Antarpulau</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Kantor &amp; Jam Layanan</div>
            <div className="text-slate-400">{showcase.address}</div>
            <div className="text-slate-400">Senin - Sabtu, 08.00 - 17.30 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-[#EAB308] hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
