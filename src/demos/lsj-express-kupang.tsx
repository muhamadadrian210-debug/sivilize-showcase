'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Box, Minus, PackageCheck, Plus, Search, Truck } from 'lucide-react';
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
      {/* Maritime Navy Portal Header */}
      <header className="sticky top-0 z-40 bg-[#0B1120] text-white border-b-2 border-[#EAB308]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-space text-lg font-bold leading-tight">LSJ EXPRESS</div>
              <div className="text-xs text-[#EAB308]">Kargo Laut &amp; Udara Jakarta - Surabaya - Kupang</div>
            </div>
          </Link>

          <nav aria-label="Navigasi LSJ Express" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-md px-3 text-xs sm:text-sm font-bold transition-colors duration-150 ${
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
            <section className="bg-[#0B1120] text-white">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-block bg-[#2563EB] px-3 py-1 font-mono text-xs font-bold">
                    PENGIRIMAN RUTE JAWA KE KUPANG
                  </div>
                  <h1 className="font-space text-4xl font-bold leading-tight sm:text-5xl text-balance">
                    Kirim kargo grosir, alat proyek, dan motor dari Jawa langsung ke Kupang.
                  </h1>
                  <p className="text-base leading-relaxed text-slate-300 max-w-[55ch]">
                    Jadwal kapal kontainer rutin dari Jakarta dan Surabaya langsung bersandar di
                    Pelabuhan Tenau dengan opsi jemput barang gratis di gudang pengirim.
                  </p>

                  {/* Inline Resi Tracker on Homepage */}
                  <form onSubmit={handleQuickResiHome} className="bg-slate-900 border border-slate-700 p-3 flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      aria-label="Masukkan nomor resi LSJ"
                      value={resiInput}
                      onChange={(e) => setResiInput(e.target.value)}
                      placeholder="Masukkan resi (contoh: LSJ-2601)"
                      className="min-h-[44px] flex-1 bg-[#0B1120] border border-slate-700 px-3 text-sm font-mono text-white placeholder:text-slate-500"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] bg-[#EAB308] px-5 text-xs font-bold text-[#0B1120] hover:bg-yellow-400 active:scale-[0.96] transition-transform duration-150 ease-out inline-flex items-center justify-center gap-1.5"
                    >
                      <Search className="h-4 w-4" />
                      <span>Lacak Resi</span>
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#2563EB] px-6 text-sm font-bold text-white hover:bg-blue-700 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Hitung Ongkir Kargo / Kg</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[48px] items-center border border-slate-500 px-5 text-sm font-bold text-white hover:border-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Tarif Kirim Motor
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                  <div className="col-span-2 aspect-[16/9] overflow-hidden ring-1 ring-inset ring-white/10">
                    <img
                      src={DEMO_IMAGES.lsjPort}
                      alt="Kapal Kontainer Pengiriman LSJ Express Menuju Kupang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Route Table */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-6">
              <h2 className="font-space text-2xl font-bold">Jadwal &amp; Tarif Dasar Rute Utama ke Kupang</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {ROUTES.map((r) => (
                  <article key={r.origin} className="border border-slate-300 bg-white p-5 space-y-3">
                    <div className="text-xs font-bold text-[#2563EB]">{r.origin} &rarr; Kota Kupang</div>
                    <h3 className="font-space text-lg font-bold">{r.mode}</h3>
                    <div className="text-xs text-slate-600">
                      Estimasi Tiba: {r.eta} | Min. {r.minKg} Kg
                    </div>
                    <div className="border-t border-slate-200 pt-3 flex items-center justify-between">
                      <span className="font-mono text-lg font-bold tabular-nums text-[#0B1120]">
                        {formatRp(r.ratePerKg)} / kg
                      </span>
                      <Link
                        href={`/demo/${SLUG}/layanan`}
                        onClick={() => setSelectedOrigin(r.origin)}
                        className="text-xs font-bold text-[#2563EB] underline underline-offset-4"
                      >
                        Hitung Berat &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center border-b border-slate-300 pb-10">
              <div className="lg:col-span-6 space-y-4">
                <h1 className="font-space text-3xl font-bold sm:text-4xl">
                  Fasilitas Gudang, Packing Kayu &amp; Armada Pengantaran Tenau
                </h1>
                <p className="text-base leading-relaxed text-slate-700">
                  LSJ Express mengoperasikan gudang konsolidasi di Surabaya, Jakarta, serta tim bongkar
                  muat mandiri di Pelabuhan Tenau dan Kota Kupang untuk memastikan barang toko maupun
                  material proyek tiba utuh.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2 text-xs">
                  <div className="border border-slate-300 bg-white p-4 space-y-1">
                    <Box className="h-5 w-5 text-[#2563EB]" />
                    <div className="font-bold text-sm">Packing Kayu &amp; Karung Bal</div>
                    <p className="text-slate-600">
                      Perlindungan ekstra untuk barang pecah belah, mesin kopi, atau suku cadang elektronik.
                    </p>
                  </div>
                  <div className="border border-slate-300 bg-white p-4 space-y-1">
                    <Truck className="h-5 w-5 text-[#2563EB]" />
                    <div className="font-bold text-sm">Pick-Up &amp; Door Delivery</div>
                    <p className="text-slate-600">
                      Layanan jemput barang dari gudang supplier dan pengantaran ke ruko di Kupang.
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

      <footer className="border-t-2 border-[#EAB308] bg-[#0B1120] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-xs">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-space text-base font-bold text-white">LSJ Express Kargo Kupang</div>
              <div className="mt-1 text-slate-400">{showcase.address}</div>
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
