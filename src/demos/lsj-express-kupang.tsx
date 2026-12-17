'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PackageCheck, Plane, Search, Ship, Truck } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

type ModeType = 'LAUT' | 'UDARA';

interface RouteOption {
  id: string;
  label: string;
  seaRatePerKg: number;
  airRatePerKg: number;
  seaEta: string;
  airEta: string;
}

const ROUTES: RouteOption[] = [
  {
    id: 'jkt-koe',
    label: 'Jakarta - Kupang (KOE)',
    seaRatePerKg: 7500,
    airRatePerKg: 34000,
    seaEta: '7 - 10 Hari',
    airEta: '1 - 2 Hari',
  },
  {
    id: 'sub-koe',
    label: 'Surabaya - Kupang (Pelabuhan Tenau)',
    seaRatePerKg: 5800,
    airRatePerKg: 26500,
    seaEta: '5 - 7 Hari',
    airEta: '1 - 2 Hari',
  },
  {
    id: 'koe-ntt',
    label: 'Kupang - Wilayah Timor & Pulau NTT',
    seaRatePerKg: 4500,
    airRatePerKg: 19500,
    seaEta: '2 - 4 Hari',
    airEta: '1 Hari',
  },
];

interface TrackingRecord {
  awb: string;
  route: string;
  service: string;
  weight: string;
  status: string;
  steps: { time: string; loc: string; desc: string; done: boolean }[];
}

const TRACKING_DATA: Record<string, TrackingRecord> = {
  'LSJ-2601': {
    awb: 'LSJ-2601',
    route: 'Surabaya -> Pelabuhan Tenau Kupang',
    service: 'Kargo Kapal Laut LCL',
    weight: '120 Kg',
    status: 'Tiba di Gudang Kupang (Siap Antar)',
    steps: [
      { time: 'Hari 1, 09.15', loc: 'Gudang Surabaya', desc: 'Kargo ditimbang & dipacking ulang', done: true },
      { time: 'Hari 2, 18.00', loc: 'Tanjung Perak', desc: 'Pemuatan kontainer menuju Tenau', done: true },
      { time: 'Hari 6, 08.10', loc: 'Pelabuhan Tenau Kupang', desc: 'Bongkar muat selesai, sortir antar', done: true },
    ],
  },
  'LSJ-2602': {
    awb: 'LSJ-2602',
    route: 'Jakarta -> Bandara El Tari Kupang',
    service: 'Kargo Udara Cepat',
    weight: '28 Kg',
    status: 'Dalam Pengantaran Area Kota Kupang',
    steps: [
      { time: 'Hari 1, 14.10', loc: 'Cargo Soetta Jakarta', desc: 'Pemeriksaan X-Ray & SMU terbit', done: true },
      { time: 'Hari 2, 06.30', loc: 'Bandara El Tari Kupang', desc: 'Kargo mendarat & rilis gudang', done: true },
      { time: 'Hari 2, 09.45', loc: 'Kota Kupang', desc: 'Dalam perjalanan kurir pengantaran', done: true },
    ],
  },
  'LSJ-2603': {
    awb: 'LSJ-2603',
    route: 'Jakarta -> Kota Kupang',
    service: 'Pengiriman Sepeda Motor',
    weight: '135 Kg',
    status: 'Menunggu Pelayaran Kapal Cepat',
    steps: [
      { time: 'Hari 1, 11.20', loc: 'Depo Jakarta', desc: 'Unit motor selesai wrapping & packing', done: true },
      { time: 'Hari 1, 20.00', loc: 'Pelabuhan Muat', desc: 'Antrean naik kapal menuju Kupang', done: false },
    ],
  },
};

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function LsjExpressKupangDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'tarif' | 'lacak'>('tarif');
  const [routeId, setRouteId] = useState('jkt-koe');
  const [mode, setMode] = useState<ModeType>('LAUT');
  const [weight, setWeight] = useState(50);
  const [awbInput, setAwbInput] = useState('LSJ-2601');

  const activeRoute = useMemo(
    () => ROUTES.find((r) => r.id === routeId) ?? ROUTES[0],
    [routeId]
  );

  const tariffEstimate = useMemo(() => {
    const rate = mode === 'LAUT' ? activeRoute.seaRatePerKg : activeRoute.airRatePerKg;
    const minKg = mode === 'LAUT' ? 30 : 10;
    const billableKg = Math.max(weight, minKg);
    return {
      rate,
      billableKg,
      total: rate * billableKg,
      eta: mode === 'LAUT' ? activeRoute.seaEta : activeRoute.airEta,
    };
  }, [activeRoute, mode, weight]);

  const tracked = TRACKING_DATA[awbInput.trim().toUpperCase()];

  const handleBookCargo = () => {
    saveDraft('lsj-express-kupang', {
      itemTitle: `Pengiriman ${mode === 'LAUT' ? 'Kargo Laut' : 'Kargo Udara'}: ${activeRoute.label}`,
      details: `Berat tagih ${tariffEstimate.billableKg} Kg · Estimasi tiba ${tariffEstimate.eta}`,
      estimatedTotal: formatIDR(tariffEstimate.total),
      updatedAt: new Date().toISOString(),
    });
    router.push('/demo/lsj-express-kupang/kontak');
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex flex-col">
      <DemoHeader
        slug="lsj-express-kupang"
        brandName="LSJ Express Kargo Kupang"
        subtitle="Ekspedisi Kapal Laut, Motor & Kargo Grosir ke Kupang"
        serviceTabLabel="Tarif & Lacak Resi"
        ctaLabel="Jemput Kargo"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 rounded bg-[#EAB308] text-slate-950 flex items-center justify-center font-mono font-bold text-xs">
            LSJ
          </div>
        }
        headerClassName="border-slate-800 bg-[#0B1120]/95"
        titleClassName="font-bold text-base text-white"
        subtitleClassName="font-mono text-slate-400"
        activeTabClassName="bg-[#2563EB] text-white"
        inactiveTabClassName="text-slate-300 hover:bg-slate-800"
        ctaClassName="bg-[#EAB308] text-slate-950 hover:bg-yellow-400"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded bg-slate-800 border border-slate-700 px-3 py-1 font-mono text-xs text-[#EAB308] mb-4">
                  <Truck className="h-4 w-4" />
                  <span>Koridor Pengiriman Jawa ke Kota Kupang</span>
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-balance break-words min-w-0">
                  Kargo laut, pengiriman motor, dan barang grosir rute Jakarta-Surabaya ke Kupang.
                </h1>
                <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-[65ch] text-pretty">
                  LSJ Express Kargo Kupang melayani pengiriman kargo kontainer kapal laut, sepeda
                  motor, material toko, serta barang dagangan secara door-to-door menuju seluruh
                  Kota Kupang dan NTT.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/demo/lsj-express-kupang/layanan"
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-[#2563EB] px-5 text-sm font-bold text-white hover:bg-blue-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Hitung Tarif & Lacak Resi
                  </Link>
                  <Link
                    href="/demo/lsj-express-kupang/kontak"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-5 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Jadwalkan Jemput Kargo
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-inset ring-white/10">
                    <img
                      src={DEMO_IMAGES.lsjPort}
                      alt="Kapal kontainer dan gantry crane pelabuhan pengiriman barang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-inset ring-white/10">
                    <img
                      src={DEMO_IMAGES.lsjWarehouse}
                      alt="Gudang distribusi palet kargo logistik"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 font-mono tabular-nums text-center">
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5">
                    <div className="text-[11px] text-slate-400">Rute Utama</div>
                    <div className="text-sm font-bold text-[#EAB308] mt-1">JKT / SUB - KOE</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5">
                    <div className="text-[11px] text-slate-400">Min. Muatan Laut</div>
                    <div className="text-sm font-bold text-[#EAB308] mt-1">30 Kg</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5">
                    <div className="text-[11px] text-slate-400">Jenis Barang</div>
                    <div className="text-sm font-bold text-[#EAB308] mt-1">Grosir & Motor</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
            <h1 className="text-3xl font-bold mb-6">Kalkulator Tarif Kargo & Pelacak Resi</h1>
            <div className="rounded-2xl bg-white text-slate-900 overflow-hidden shadow-xl">
              <div className="flex border-b border-slate-200 bg-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('tarif')}
                  className={`flex-1 min-h-[52px] text-sm font-bold flex items-center justify-center gap-2 ${
                    activeTab === 'tarif'
                      ? 'bg-white text-slate-950 border-t-4 border-[#2563EB]'
                      : 'text-slate-600'
                  }`}
                >
                  <Ship className="h-4 w-4" />
                  <span>Cek Tarif Pengiriman</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lacak')}
                  className={`flex-1 min-h-[52px] text-sm font-bold flex items-center justify-center gap-2 ${
                    activeTab === 'lacak'
                      ? 'bg-white text-slate-950 border-t-4 border-[#EAB308]'
                      : 'text-slate-600'
                  }`}
                >
                  <Search className="h-4 w-4" />
                  <span>Lacak Nomor Resi</span>
                </button>
              </div>

              {activeTab === 'tarif' ? (
                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <label htmlFor="lsj-route" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Rute Pengiriman
                      </label>
                      <select
                        id="lsj-route"
                        value={routeId}
                        onChange={(e) => setRouteId(e.target.value)}
                        className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-base sm:text-sm font-semibold"
                      >
                        {ROUTES.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-bold text-slate-700 mb-1.5">
                        Moda Transportasi
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setMode('LAUT')}
                          className={`min-h-[48px] rounded-lg border text-sm font-bold flex items-center justify-center gap-2 ${
                            mode === 'LAUT'
                              ? 'bg-[#0B1120] text-white border-[#0B1120]'
                              : 'bg-slate-50 text-slate-800 border-slate-300'
                          }`}
                        >
                          <Ship className="h-4 w-4" />
                          <span>Kapal Laut</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setMode('UDARA')}
                          className={`min-h-[48px] rounded-lg border text-sm font-bold flex items-center justify-center gap-2 ${
                            mode === 'UDARA'
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-slate-50 text-slate-800 border-slate-300'
                          }`}
                        >
                          <Plane className="h-4 w-4" />
                          <span>Kargo Udara</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                        <label htmlFor="lsj-weight">Berat Barang (Kg)</label>
                        <span className="font-mono text-sm text-slate-950 tabular-nums">
                          {weight} Kg
                        </span>
                      </div>
                      <input
                        id="lsj-weight"
                        type="range"
                        min={10}
                        max={500}
                        step={5}
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                        className="w-full accent-[#2563EB] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-xl bg-slate-950 text-white p-6 flex flex-col justify-between font-mono tabular-nums">
                    <div className="space-y-3 text-sm">
                      <div className="text-xs text-[#EAB308]">Rincian Tarif</div>
                      <div className="flex justify-between border-b border-slate-800 pb-2">
                        <span className="text-slate-400">Tarif / Kg</span>
                        <span>{formatIDR(tariffEstimate.rate)}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-800 pb-2">
                        <span className="text-slate-400">Berat Min.</span>
                        <span>{tariffEstimate.billableKg} Kg</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-800 pb-2">
                        <span className="text-slate-400">Estimasi Tiba</span>
                        <span>{tariffEstimate.eta}</span>
                      </div>
                      <div className="pt-2">
                        <div className="text-xs text-slate-400">Perkiraan Total</div>
                        <div className="text-3xl font-bold text-[#EAB308] mt-1">
                          {formatIDR(tariffEstimate.total)}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleBookCargo}
                      className="mt-6 w-full min-h-[48px] rounded-lg bg-[#2563EB] font-sans text-sm font-bold text-white hover:bg-blue-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Pesan Pengiriman Ini
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="lsj-awb" className="sr-only">
                      Nomor Resi
                    </label>
                    <input
                      id="lsj-awb"
                      type="text"
                      value={awbInput}
                      onChange={(e) => setAwbInput(e.target.value)}
                      className="min-h-[44px] flex-1 rounded-lg border border-slate-300 px-3.5 font-mono text-base sm:text-sm uppercase"
                    />
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(TRACKING_DATA).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setAwbInput(code)}
                          className={`min-h-[44px] rounded-lg px-3 font-mono text-xs font-bold border ${
                            awbInput.toUpperCase() === code
                              ? 'bg-[#0B1120] text-[#EAB308] border-[#0B1120]'
                              : 'bg-slate-100 text-slate-800 border-slate-300'
                          }`}
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  </div>

                  {tracked ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                        <div>
                          <div className="font-mono text-xs text-slate-600">
                            {tracked.awb} | {tracked.service} ({tracked.weight})
                          </div>
                          <div className="text-lg font-bold text-slate-950">{tracked.route}</div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">
                          <PackageCheck className="h-4 w-4" />
                          {tracked.status}
                        </span>
                      </div>
                      <ol className="space-y-3">
                        {tracked.steps.map((st, idx) => (
                          <li key={idx} className="text-sm">
                            <div className="font-mono text-xs text-slate-600">
                              {st.time} | {st.loc}
                            </div>
                            <div className="font-semibold text-slate-900">{st.desc}</div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-600">
                      Masukkan salah satu nomor resi terdaftar: LSJ-2601, LSJ-2602, atau LSJ-2603.
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug="lsj-express-kupang"
            brandName="LSJ Express Kargo Kupang"
            prefix="LSJ"
            theme="dark"
            accentBgClass="bg-[#2563EB] hover:bg-blue-500"
            address="Kota Kupang, Nusa Tenggara Timur (Pelabuhan Tenau & Kota)"
            hours="Senin - Sabtu, 08.00 - 17.30 WITA"
            mapsQuery="LSJ+Express+Kupang"
            pageTitle="Hub Gudang & Jadwal Penjemputan Kargo"
            pageIntro="Atur penjemputan barang grosir, sepeda motor, maupun material proyek menuju Pelabuhan Tenau dan alamat penerima di Kupang."
            formTitle="Formulir Penjemputan Kargo"
            nameLabel="Nama Pengirim / Toko"
            namePlaceholder="Contoh: Toko Sinar Jaya / Supplier Surabaya"
            dateLabel="Tanggal Rencana Jemput Barang"
            notesPlaceholder="Jenis barang, ukuran koli, atau alamat lengkap pengambilan dan penerima"
            submitLabel="Konfirmasi & Terbitkan Nomor Order Kargo"
            defaultSummary="Pengiriman Kargo Laut / Udara LSJ Express Kupang"
            defaultTotal="Tarif Per Kg"
            highlights={[
              'Gratis penjemputan area kota untuk pengiriman berat minimum sesuai rute.',
              'Tersedia layanan packing kayu untuk barang elektronik dan pecah belah.',
            ]}
          />
        )}
      </main>

      <DemoFooter
        slug="lsj-express-kupang"
        brandName="LSJ Express Kargo Kupang"
        address="Kota Kupang, Nusa Tenggara Timur (Koridor Jakarta - Surabaya - Kupang)"
        hours="Senin - Sabtu, 08.00 - 17.30 WITA"
        mapsQuery="LSJ+Express+Kupang"
        serviceTabLabel="Tarif & Lacak Resi"
        footerClassName="border-slate-800 bg-[#070B14] text-slate-200"
        linkClassName="text-[#EAB308] hover:text-white"
        mutedClassName="text-slate-400"
      />
    </div>
  );
}
