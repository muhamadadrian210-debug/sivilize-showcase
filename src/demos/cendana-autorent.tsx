'use client';

import { useMemo, useState } from 'react';
import { Car, CheckCircle2, Fuel, Minus, Plus, ShieldCheck, Users } from 'lucide-react';

type FleetCat = 'Semua' | 'MPV' | 'SUV 4x4' | 'Minibus Wisata';

interface CarUnit {
  id: string;
  name: string;
  category: Exclude<FleetCat, 'Semua'>;
  seats: number;
  transmission: string;
  selfDriveRate: number;
  withDriverRate: number;
}

const FLEET: CarUnit[] = [
  {
    id: 'avanza-fwd',
    name: 'Toyota Avanza Veloz 1.5',
    category: 'MPV',
    seats: 7,
    transmission: 'CVT / Manual',
    selfDriveRate: 375000,
    withDriverRate: 575000,
  },
  {
    id: 'innova-zenix',
    name: 'Kijang Innova Zenix V',
    category: 'MPV',
    seats: 7,
    transmission: 'Otomatis',
    selfDriveRate: 650000,
    withDriverRate: 850000,
  },
  {
    id: 'fortuner-4x4',
    name: 'Toyota Fortuner VRZ 4x4',
    category: 'SUV 4x4',
    seats: 7,
    transmission: '4WD Otomatis',
    selfDriveRate: 1250000,
    withDriverRate: 1450000,
  },
  {
    id: 'hilux-dc',
    name: 'Hilux Double Cabin 4x4 Proyek',
    category: 'SUV 4x4',
    seats: 5,
    transmission: '4WD Manual',
    selfDriveRate: 1150000,
    withDriverRate: 1350000,
  },
  {
    id: 'hiace-premio',
    name: 'Toyota Hiace Premio Rombongan',
    category: 'Minibus Wisata',
    seats: 14,
    transmission: 'Manual (Wajib Sopir)',
    selfDriveRate: 1350000,
    withDriverRate: 1350000,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function CendanaAutoRentDemo() {
  const [category, setCategory] = useState<FleetCat>('Semua');
  const [withDriver, setWithDriver] = useState(true);
  const [days, setDays] = useState(3);
  const [selectedCar, setSelectedCar] = useState<CarUnit | null>(null);

  const visibleFleet = useMemo(() => {
    if (category === 'Semua') return FLEET;
    return FLEET.filter((car) => car.category === category);
  }, [category]);

  return (
    <div className="min-h-screen bg-[#111315] text-[#F4F4F5] pb-24">
      {/* Header Tegas */}
      <header className="border-b border-zinc-800 bg-[#111315]/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
              <Car className="h-5 w-5" />
            </div>
            <div>
              <div className="font-space font-bold text-base leading-none">
                Cendana Auto Rent
              </div>
              <div className="text-[11px] text-zinc-400">Penfui - Bandara El Tari, Kupang</div>
            </div>
          </div>

          <div className="text-xs font-mono text-zinc-300 hidden sm:block">
            SIAP ANTAR BANDARA 24 JAM
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 border-b border-zinc-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded bg-red-950/70 border border-red-800 px-3 py-1 text-xs font-bold text-red-200 mb-4">
            <ShieldCheck className="h-4 w-4 text-[#DC2626]" />
            <span>UNIT TAHUN 2023 - 2025 | ASURANSI ALL-RISK</span>
          </div>
          <h1 className="font-space text-4xl sm:text-5xl font-bold leading-[1.08]">
            Armada dinas, proyek lapangan 4x4, dan wisata keliling Timor.
          </h1>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed">
            Atur mode sewa lepas kunci atau dengan sopir berpengalaman rute Kupang, Soe, Kefa,
            dan Atambua, lalu hitung biaya total sesuai jumlah hari Anda.
          </p>
        </div>
      </section>

      {/* Kontrol Mode, Hari & Filter */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
          <div className="flex flex-wrap gap-2">
            {(['Semua', 'MPV', 'SUV 4x4', 'Minibus Wisata'] as FleetCat[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                  category === cat
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
              <button
                type="button"
                onClick={() => setWithDriver(false)}
                className={`min-h-[40px] rounded-md px-3 text-xs font-bold transition-colors ${
                  !withDriver ? 'bg-white text-zinc-950' : 'text-zinc-300'
                }`}
              >
                Lepas Kunci
              </button>
              <button
                type="button"
                onClick={() => setWithDriver(true)}
                className={`min-h-[40px] rounded-md px-3 text-xs font-bold transition-colors ${
                  withDriver ? 'bg-white text-zinc-950' : 'text-zinc-300'
                }`}
              >
                Dengan Sopir
              </button>
            </div>

            <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1">
              <span className="text-xs text-zinc-400 pl-1">Durasi:</span>
              <button
                type="button"
                aria-label="Kurangi hari"
                onClick={() => setDays((d) => Math.max(1, d - 1))}
                className="h-9 w-9 rounded bg-zinc-800 flex items-center justify-center hover:bg-zinc-700"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-mono text-sm font-bold px-2 tabular-nums">{days} Hari</span>
              <button
                type="button"
                aria-label="Tambah hari"
                onClick={() => setDays((d) => Math.min(30, d + 1))}
                className="h-9 w-9 rounded bg-zinc-800 flex items-center justify-center hover:bg-zinc-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid Mobil */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleFleet.map((car) => {
            const daily = withDriver ? car.withDriverRate : car.selfDriveRate;
            const total = daily * days;
            const isSelected = selectedCar?.id === car.id;

            return (
              <div
                key={car.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'bg-zinc-900 border-[#DC2626]'
                    : 'bg-zinc-900/70 border-zinc-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-red-400 mb-2">
                    <span>{car.category}</span>
                    <span>{car.transmission}</span>
                  </div>
                  <h2 className="font-space text-xl font-bold text-white">{car.name}</h2>

                  <div className="mt-3 flex items-center gap-4 text-xs text-zinc-300">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-zinc-400" /> {car.seats} Kursi
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Fuel className="h-3.5 w-3.5 text-zinc-400" /> Servis Rutin
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-zinc-400">
                      Tarif / hari ({withDriver ? 'Sopir' : 'Lepas Kunci'})
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {formatIDR(daily)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-zinc-300">Total {days} Hari</span>
                    <span className="font-space text-xl font-bold text-white tabular-nums">
                      {formatIDR(total)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCar(car)}
                    className="w-full min-h-[44px] rounded-xl bg-[#DC2626] text-sm font-bold text-white hover:bg-red-500 transition-colors"
                  >
                    Pesan Unit Ini
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {selectedCar && (
          <div className="mt-8 rounded-2xl border border-emerald-600 bg-emerald-950/60 p-5 flex items-start gap-3 text-sm text-emerald-100">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              Unit <strong>{selectedCar.name}</strong> untuk <strong>{days} hari</strong> (mode{' '}
              {withDriver ? 'Dengan Sopir' : 'Lepas Kunci'}) siap disiapkan dengan estimasi total{' '}
              <strong className="font-mono tabular-nums">
                {formatIDR((withDriver ? selectedCar.withDriverRate : selectedCar.selfDriveRate) * days)}
              </strong>
              .
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
