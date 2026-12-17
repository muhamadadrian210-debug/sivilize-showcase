'use client';

import { useMemo, useState } from 'react';
import { PackageCheck, Plane, Search, Ship, Truck } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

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
    id: 'sub-koe',
    label: 'Surabaya - Pelabuhan Tenau Kupang',
    seaRatePerKg: 5800,
    airRatePerKg: 26500,
    seaEta: '5 - 7 Hari',
    airEta: '1 - 2 Hari',
  },
  {
    id: 'jkt-koe',
    label: 'Jakarta - Kupang (KOE)',
    seaRatePerKg: 7200,
    airRatePerKg: 34000,
    seaEta: '7 - 10 Hari',
    airEta: '1 - 2 Hari',
  },
  {
    id: 'koe-mof',
    label: 'Kupang - Maumere / Ende (Antar NTT)',
    seaRatePerKg: 4200,
    airRatePerKg: 19500,
    seaEta: '2 - 3 Hari',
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
  'KTE-2601': {
    awb: 'KTE-2601',
    route: 'Surabaya -> Tenau Kupang',
    service: 'Kargo Laut Kontainer LCL',
    weight: '120 Kg',
    status: 'Tiba di Gudang Tenau (Siap Antar)',
    steps: [
      { time: '12 Des 09.15', loc: 'Gudang Perak, Surabaya', desc: 'Kargo diterima & ditimbang ulang', done: true },
      { time: '13 Des 18.00', loc: 'Pelabuhan Tanjung Perak', desc: 'Pemuatan kontainer kapal tol laut', done: true },
      { time: '17 Des 07.40', loc: 'Pelabuhan Tenau, Kupang', desc: 'Bongkar muat selesai, proses sortir lokal', done: true },
    ],
  },
  'KTE-2602': {
    awb: 'KTE-2602',
    route: 'Jakarta -> Bandara El Tari Kupang',
    service: 'Kargo Udara Prioritas',
    weight: '28 Kg',
    status: 'Dalam Pengantaran Kurir Oebobo',
    steps: [
      { time: '16 Des 14.10', loc: 'Soekarno-Hatta Cargo', desc: 'Pemeriksaan X-Ray & SMU terbit', done: true },
      { time: '17 Des 06.25', loc: 'Bandara El Tari, Kupang', desc: 'Pesawat mendarat, rilis gudang kargo', done: true },
      { time: '17 Des 09.30', loc: 'Kota Kupang', desc: 'Dibawa kurir menuju alamat penerima', done: true },
    ],
  },
  'KTE-2603': {
    awb: 'KTE-2603',
    route: 'Kupang -> Maumere',
    service: 'Ekspedisi Laut Reguler',
    weight: '65 Kg',
    status: 'Menunggu Keberangkatan Kapal Malam',
    steps: [
      { time: '17 Des 10.05', loc: 'Depo Tenau, Kupang', desc: 'Resi diterbitkan & packing kayu selesai', done: true },
      { time: '17 Des 19.00', loc: 'Pelabuhan Tenau', desc: 'Jadwal naik kapal feri penyeberangan', done: false },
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

export function KargoTimurExpressDemo() {
  const [activeTab, setActiveTab] = useState<'tarif' | 'lacak'>('tarif');
  const [routeId, setRouteId] = useState('sub-koe');
  const [mode, setMode] = useState<ModeType>('LAUT');
  const [weight, setWeight] = useState(25);
  const [awbInput, setAwbInput] = useState('KTE-2601');

  const activeRoute = useMemo(
    () => ROUTES.find((r) => r.id === routeId) ?? ROUTES[0],
    [routeId]
  );

  const tariffEstimate = useMemo(() => {
    const rate = mode === 'LAUT' ? activeRoute.seaRatePerKg : activeRoute.airRatePerKg;
    const minKg = mode === 'LAUT' ? 10 : 5;
    const billableKg = Math.max(weight, minKg);
    return {
      rate,
      billableKg,
      total: rate * billableKg,
      eta: mode === 'LAUT' ? activeRoute.seaEta : activeRoute.airEta,
    };
  }, [activeRoute, mode, weight]);

  const tracked = TRACKING_DATA[awbInput.trim().toUpperCase()];

  return (
    <div className="min-h-screen bg-[#0B1120] text-white pb-24">
      {/* Header Utilitas Logistik */}
      <header className="border-b border-slate-800 bg-[#0B1120]/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded bg-[#EAB308] text-slate-950 flex items-center justify-center font-mono font-bold">
              KTE
            </div>
            <div>
              <div className="font-bold text-base leading-none">Kargo Timur Express</div>
              <div className="font-mono text-[11px] text-slate-400">
                JARINGAN LAUT & UDARA // TENAU - PERAK - CENGKARENG
              </div>
            </div>
          </div>

          <a
            href="#portal-utilitas"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
          >
            Cek Tarif & Resi
          </a>
        </div>
      </header>

      {/* Hero Logistik */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded bg-slate-800 border border-slate-700 px-3 py-1 font-mono text-xs text-[#EAB308] mb-4">
              <Truck className="h-4 w-4" />
              <span>KORIDOR LOGISTIK NUSA TENGGARA TIMUR</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Pengiriman barang berat, mesin proyek, dan logistik retail ke seluruh NTT.
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              Layanan kargo kapal cepat, kontainer LCL/FCL via Pelabuhan Tenau, dan kargo udara
              harian mendarat di Bandara El Tari Kupang dengan tarif transparan per kilogram.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800">
                <img
                  src={DEMO_IMAGES.kargoHero}
                  alt="Kapal kontainer dan gantry crane di pelabuhan bongkar muat"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-mono text-[11px] font-bold text-[#EAB308]">
                  TERMINAL KONTAINER LAUT
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800">
                <img
                  src={DEMO_IMAGES.kargoWarehouse}
                  alt="Gudang sortir palet kargo Kargo Timur Express"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-mono text-[11px] font-bold text-white">
                  GUDANG SORTIR TENAU
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
              {[
                { label: 'DEPO UTAMA', value: 'Tenau' },
                { label: 'BERANGKAT', value: '3x / Pekan' },
                { label: 'MIN. LAUT', value: '10 Kg' },
                { label: 'ASURANSI', value: 'Tersedia' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5"
                >
                  <div className="text-[10px] text-slate-400">{s.label}</div>
                  <div className="text-sm font-bold text-[#EAB308] mt-1">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portal Tab: Cek Tarif & Lacak Resi */}
      <section id="portal-utilitas" className="mx-auto max-w-6xl px-4 sm:px-6 pb-12">
        <div className="rounded-2xl bg-white text-slate-900 overflow-hidden shadow-2xl">
          <div className="flex border-b border-slate-200 bg-slate-100">
            <button
              type="button"
              onClick={() => setActiveTab('tarif')}
              className={`flex-1 min-h-[52px] text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'tarif'
                  ? 'bg-white text-slate-950 border-t-4 border-[#2563EB]'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Ship className="h-4 w-4" />
              <span>Cek Tarif Pengiriman</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lacak')}
              className={`flex-1 min-h-[52px] text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'lacak'
                  ? 'bg-white text-slate-950 border-t-4 border-[#EAB308]'
                  : 'text-slate-600 hover:text-slate-950'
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
                  <label htmlFor="kte-route" className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Pilih Rute Pengiriman
                  </label>
                  <select
                    id="kte-route"
                    value={routeId}
                    onChange={(e) => setRouteId(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold"
                  >
                    {ROUTES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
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
                      <span>Kargo Laut</span>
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
                  <div className="flex justify-between text-xs font-bold uppercase text-slate-600 mb-1.5">
                    <label htmlFor="kte-weight">Berat Barang (Kg)</label>
                    <span className="font-mono text-sm text-slate-950 tabular-nums">
                      {weight} Kg
                    </span>
                  </div>
                  <input
                    id="kte-weight"
                    type="range"
                    min={5}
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
                  <div className="text-xs text-[#EAB308]">HASIL ESTIMASI TARIF</div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Tarif / Kg</span>
                    <span>{formatIDR(tariffEstimate.rate)}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Berat Tagih Min.</span>
                    <span>{tariffEstimate.billableKg} Kg</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Estimasi Tiba</span>
                    <span>{tariffEstimate.eta}</span>
                  </div>
                </div>
                <div className="pt-4">
                  <div className="text-xs text-slate-400">Perkiraan Total Biaya</div>
                  <div className="text-3xl font-bold text-[#EAB308] mt-1">
                    {formatIDR(tariffEstimate.total)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="awb-input" className="sr-only">
                  Masukkan Nomor Resi
                </label>
                <input
                  id="awb-input"
                  type="text"
                  value={awbInput}
                  onChange={(e) => setAwbInput(e.target.value)}
                  placeholder="Masukkan nomor resi, mis. KTE-2601"
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 px-3.5 font-mono text-sm uppercase"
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
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <div>
                      <div className="font-mono text-xs text-slate-500">
                        {tracked.awb} | {tracked.service} ({tracked.weight})
                      </div>
                      <div className="text-lg font-bold text-slate-950 mt-0.5">{tracked.route}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">
                      <PackageCheck className="h-4 w-4" />
                      {tracked.status}
                    </span>
                  </div>

                  <ol className="space-y-3">
                    {tracked.steps.map((st, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-1.5 h-3 w-3 rounded-full shrink-0 ${
                            st.done ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                        />
                        <div>
                          <div className="font-mono text-xs text-slate-500">
                            {st.time} | {st.loc}
                          </div>
                          <div className="font-semibold text-slate-900">{st.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600">
                  Nomor resi tidak ditemukan. Silakan klik salah satu resi contoh:{' '}
                  <strong>KTE-2601</strong>, <strong>KTE-2602</strong>, atau{' '}
                  <strong>KTE-2603</strong>.
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
