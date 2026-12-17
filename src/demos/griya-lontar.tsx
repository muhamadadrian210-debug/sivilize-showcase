'use client';

import { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, Home, KeyRound, MapPin } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

interface HousingUnit {
  id: 't45' | 't65' | 't90';
  name: string;
  cluster: string;
  landArea: string;
  buildArea: string;
  rooms: string;
  price: number;
  image: string;
}

const UNITS: HousingUnit[] = [
  {
    id: 't45',
    name: 'Tipe 45 / 98 Acacia',
    cluster: 'Klaster Penfui Asri',
    landArea: '98 m2',
    buildArea: '45 m2',
    rooms: '2 KT | 1 KM | Carport',
    price: 525000000,
    image: DEMO_IMAGES.griyaT45,
  },
  {
    id: 't65',
    name: 'Tipe 65 / 120 Cendana',
    cluster: 'Klaster Oebobo Timur',
    landArea: '120 m2',
    buildArea: '65 m2',
    rooms: '3 KT | 2 KM | Taman Belakang',
    price: 760000000,
    image: DEMO_IMAGES.griyaT65,
  },
  {
    id: 't90',
    name: 'Tipe 90 / 150 Lontar Dua Lantai',
    cluster: 'Klaster Oebobo Utama',
    landArea: '150 m2',
    buildArea: '90 m2',
    rooms: '3+1 KT | 3 KM | 2 Carport',
    price: 1180000000,
    image: DEMO_IMAGES.griyaHero,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function GriyaLontarDemo() {
  const [filterUnit, setFilterUnit] = useState<'all' | 't45' | 't65' | 't90'>('all');
  const [calcUnitId, setCalcUnitId] = useState<'t45' | 't65' | 't90'>('t65');
  const [dpPercent, setDpPercent] = useState(20);
  const [tenorYears, setTenorYears] = useState(15);
  const [interestRate, setInterestRate] = useState(7.25);
  const [surveyBooked, setSurveyBooked] = useState(false);

  const visibleUnits = useMemo(() => {
    if (filterUnit === 'all') return UNITS;
    return UNITS.filter((u) => u.id === filterUnit);
  }, [filterUnit]);

  const selectedUnit = useMemo(
    () => UNITS.find((u) => u.id === calcUnitId) ?? UNITS[1],
    [calcUnitId]
  );

  const kpr = useMemo(() => {
    const dpAmount = Math.round((selectedUnit.price * dpPercent) / 100);
    const principal = selectedUnit.price - dpAmount;
    const monthlyRate = interestRate / 100 / 12;
    const months = tenorYears * 12;
    const monthlyInstallment =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    return {
      dpAmount,
      principal,
      monthlyInstallment: Math.round(monthlyInstallment),
    };
  }, [selectedUnit, dpPercent, tenorYears, interestRate]);

  return (
    <div className="min-h-screen bg-[#F2F1EE] text-[#1B3B2B] pb-24">
      {/* Header Properti */}
      <header className="border-b border-[#DCD9D0] bg-[#F2F1EE]/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-[#1B3B2B] text-[#F2F1EE] flex items-center justify-center">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <div className="font-syne font-bold text-base leading-none">Griya Lontar</div>
              <div className="text-xs text-[#436152]">Hunian Tropis Oebobo & Penfui</div>
            </div>
          </div>

          <a
            href="#kpr"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#1B3B2B] px-4 text-sm font-semibold text-white hover:bg-[#9E7630] transition-colors"
          >
            Simulasi KPR
          </a>
        </div>
      </header>

      {/* Hero Properti */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 border-b border-[#DCD9D0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7F5D21] mb-4">
              <KeyRound className="h-4 w-4" />
              <span>SHM Pecah Per Kavling | Siap KPR Bank Mitra</span>
            </div>
            <h1 className="font-syne text-4xl sm:text-5xl font-bold leading-[1.1]">
              Hunian teduh dengan sirkulasi silang untuk iklim Kupang.
            </h1>
            <p className="mt-4 text-base text-[#355344] leading-relaxed">
              Dirancang dengan plafon tinggi 3,6 meter, tandon air bawah tanah 3.000 liter, dan
              keamanan satu gerbang di lokasi bebas banjir Oebobo dan Penfui.
            </p>
            <div className="mt-6 rounded-2xl bg-[#1B3B2B] text-[#F2F1EE] p-5 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-xs text-[#D4B475]">El Tari</div>
                <div className="font-mono font-bold text-sm mt-0.5">8 Menit</div>
              </div>
              <div>
                <div className="text-xs text-[#D4B475]">Gubernur NTT</div>
                <div className="font-mono font-bold text-sm mt-0.5">10 Menit</div>
              </div>
              <div>
                <div className="text-xs text-[#D4B475]">RS & Mall</div>
                <div className="font-mono font-bold text-sm mt-0.5">12 Menit</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D4CFC2] shadow-lg">
              <img
                src={DEMO_IMAGES.griyaHero}
                alt="Fasad rumah klaster modern dua lantai Griya Lontar Kupang"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Klaster */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-syne text-2xl font-bold">Pilihan Tipe Unit</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Semua Tipe' },
              { id: 't45', label: 'Tipe 45' },
              { id: 't65', label: 'Tipe 65' },
              { id: 't90', label: 'Tipe 90' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilterUnit(btn.id as 'all' | 't45' | 't65' | 't90')}
                className={`min-h-[44px] rounded-lg px-4 text-sm font-semibold border transition-colors ${
                  filterUnit === btn.id
                    ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                    : 'bg-white text-[#1B3B2B] border-[#C9C4B8] hover:bg-stone-100'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleUnits.map((unit) => (
            <div
              key={unit.id}
              className="rounded-2xl bg-white border border-[#DCD9D0] overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#EAE7DF]">
                  <img
                    src={unit.image}
                    alt={`${unit.name} - ${unit.cluster}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 pb-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7F5D21]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{unit.cluster}</span>
                  </div>
                  <h3 className="font-syne text-xl font-bold mt-2">{unit.name}</h3>
                  <div className="mt-3 text-xs text-[#355344] space-y-1">
                    <div>
                      Luas Tanah {unit.landArea} | Bangunan {unit.buildArea}
                    </div>
                    <div className="font-medium">{unit.rooms}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-4 mt-5 border-t border-[#EAE7DF] flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase text-[#436152]">Harga Tunai</div>
                  <div className="font-bold text-lg tabular-nums">{formatIDR(unit.price)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCalcUnitId(unit.id);
                    setSurveyBooked(false);
                    document.getElementById('kpr')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="min-h-[44px] rounded-lg bg-[#F2F1EE] px-3.5 text-xs font-bold text-[#1B3B2B] hover:bg-[#9E7630] hover:text-white transition-colors"
                >
                  Hitung KPR
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Kalkulator KPR Aktif */}
      <section id="kpr" className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="rounded-3xl bg-white border border-[#DCD9D0] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#7F5D21]">
              <Calculator className="h-5 w-5" />
              <span>KALKULATOR SIMULASI CICILAN KPR</span>
            </div>

            <div>
              <label htmlFor="kpr-unit" className="block text-sm font-semibold mb-1.5">
                Pilih Unit Rumah
              </label>
              <select
                id="kpr-unit"
                value={calcUnitId}
                onChange={(e) => setCalcUnitId(e.target.value as 't45' | 't65' | 't90')}
                className="min-h-[44px] w-full rounded-lg border border-[#C9C4B8] bg-[#F8F7F4] px-3.5 text-sm font-medium"
              >
                {UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({formatIDR(u.price)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label htmlFor="kpr-dp" className="font-semibold">
                  Uang Muka (DP)
                </label>
                <span className="font-mono font-bold tabular-nums">
                  {dpPercent}% ({formatIDR(kpr.dpAmount)})
                </span>
              </div>
              <input
                id="kpr-dp"
                type="range"
                min={10}
                max={40}
                step={5}
                value={dpPercent}
                onChange={(e) => setDpPercent(Number(e.target.value))}
                className="w-full accent-[#1B3B2B] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-sm font-semibold mb-1.5">Tenor Pinjaman</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[5, 10, 15, 20].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTenorYears(t)}
                      className={`min-h-[44px] rounded-lg text-sm font-semibold border ${
                        tenorYears === t
                          ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                          : 'bg-[#F8F7F4] text-[#1B3B2B] border-[#C9C4B8]'
                      }`}
                    >
                      {t} Th
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="kpr-rate" className="block text-sm font-semibold mb-1.5">
                  Suku Bunga Tahunan (%)
                </label>
                <select
                  id="kpr-rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-lg border border-[#C9C4B8] bg-[#F8F7F4] px-3 text-sm"
                >
                  <option value={5.5}>5,50% (Promo Fixed 3 Th)</option>
                  <option value={7.25}>7,25% (Standar Bank Mitra)</option>
                  <option value={9.0}>9,00% (Estimasi Floating)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#1B3B2B] text-[#F2F1EE] p-6 flex flex-col justify-between">
            <div className="space-y-3 text-sm">
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">
                Hasil Simulasi Angsuran
              </div>
              <div className="flex justify-between border-b border-[#315442] pb-2">
                <span>Plafon Pinjaman</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatIDR(kpr.principal)}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#315442] pb-2">
                <span>Tenor & Bunga</span>
                <span className="font-mono tabular-nums">
                  {tenorYears} Tahun ({interestRate}%)
                </span>
              </div>
              <div className="pt-2">
                <div className="text-xs text-[#C7D6CD]">Perkiraan Angsuran / Bulan</div>
                <div className="font-syne text-3xl font-bold text-[#E6C98F] mt-1 tabular-nums">
                  {formatIDR(kpr.monthlyInstallment)}
                </div>
              </div>
            </div>

            <div className="mt-6">
              {surveyBooked ? (
                <div className="rounded-xl bg-[#274D3A] border border-[#9E7630] p-4 text-xs flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#E6C98F] shrink-0 mt-0.5" />
                  <span>
                    Jadwal kunjungan rumah contoh {selectedUnit.name} dicatat. Staf marketing akan
                    menghubungi untuk rincian berkas KPR.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSurveyBooked(true)}
                  className="w-full min-h-[48px] rounded-xl bg-[#9E7630] font-bold text-white hover:bg-[#B2873B] transition-colors"
                >
                  Jadwalkan Survei Rumah Contoh
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
