'use client';

import { useMemo, useState } from 'react';
import { BedDouble, Check, Coffee, PlaneLanding, Sun, Waves } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

interface SuiteInfo {
  id: 'ocean' | 'cliff' | 'garden';
  name: string;
  size: string;
  capacity: string;
  rate: number;
  summary: string;
  perks: string[];
}

const SUITES: SuiteInfo[] = [
  {
    id: 'ocean',
    name: 'Ocean Pavilion',
    size: '54 m2',
    capacity: '2 Dewasa',
    rate: 1650000,
    summary: 'Balkon kayu jati menghadap langsung ke garis cakrawala Teluk Kupang.',
    perks: ['Akses langsung pantai batu karang', 'Bathtub teraso semi-terbuka', 'Kopi Flores harian'],
  },
  {
    id: 'cliff',
    name: 'Cliffside Pool Villa',
    size: '88 m2',
    capacity: '3 Dewasa',
    rate: 2850000,
    summary: 'Kolam renang privat di tepi tebing karang dengan paviliun santai terpisah.',
    perks: ['Kolam renang pribadi 6 meter', 'Sarapan terapung opsional', 'Area kerja tenang'],
  },
  {
    id: 'garden',
    name: 'Garden Lontar Suite',
    size: '46 m2',
    capacity: '2 Dewasa + 1 Anak',
    rate: 1250000,
    summary: 'Dikelilingi taman pohon lontar dan kaktus lokal dengan beranda teduh.',
    perks: ['Beranda pribadi', 'Pancuran hujan tropis', 'Wi-Fi fiber khusus kerja'],
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function TerasTimoraDemo() {
  const [activeSuiteId, setActiveSuiteId] = useState<'ocean' | 'cliff' | 'garden'>('ocean');
  const [nights, setNights] = useState(2);
  const [addBreakfast, setAddBreakfast] = useState(true);
  const [addAirportPickup, setAddAirportPickup] = useState(false);
  const [booked, setBooked] = useState(false);

  const activeSuite = useMemo(
    () => SUITES.find((s) => s.id === activeSuiteId) ?? SUITES[0],
    [activeSuiteId]
  );

  const breakdown = useMemo(() => {
    const roomTotal = activeSuite.rate * nights;
    const breakfastTotal = addBreakfast ? 180000 * nights : 0;
    const pickupTotal = addAirportPickup ? 220000 : 0;
    return {
      roomTotal,
      breakfastTotal,
      pickupTotal,
      grandTotal: roomTotal + breakfastTotal + pickupTotal,
    };
  }, [activeSuite, nights, addBreakfast, addAirportPickup]);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1C1B19] pb-24">
      {/* Top Bar */}
      <header className="border-b border-[#DFD8CA]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8" fill="none">
              <rect x="3" y="3" width="26" height="26" stroke="#1C1B19" strokeWidth="1.5" />
              <line x1="3" y1="20" x2="29" y2="20" stroke="#9A7438" strokeWidth="1.5" />
              <circle cx="16" cy="12" r="4" fill="#9A7438" />
            </svg>
            <span className="font-cormorant text-2xl font-semibold tracking-wide">
              Teras Timora
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#575248]">
            <span>Pantai Lasiana, Kupang</span>
            <span>|</span>
            <a href="#reservasi" className="text-[#1C1B19] font-semibold hover:text-[#9A7438]">
              Cek Kamar
            </a>
          </div>
        </div>
      </header>

      {/* Hero Editorial */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs uppercase tracking-[0.24em] text-[#83602B] font-semibold mb-4">
              Resor Tebing Pesisir Timur
            </p>
            <h1 className="font-cormorant text-5xl sm:text-7xl font-medium leading-[1.02] tracking-tight">
              Ketenangan senja di atas tebing karang Lasiana.
            </h1>
          </div>
          <div className="lg:col-span-4 border-l border-[#9A7438] pl-5">
            <p className="text-sm text-[#4A463F] leading-relaxed">
              Dua belas paviliun arsitektur batu alam berjarak 18 menit dari Bandara El Tari
              Kupang. Dirancang untuk istirahat privat dan perjalanan kerja eksekutif.
            </p>
          </div>
        </div>

        {/* Foto Banner Resor Tepi Tebing */}
        <div className="mt-8 relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-2xl border border-[#DFD8CA] shadow-md">
          <img
            src={DEMO_IMAGES.timoraHero}
            alt="Kolam renang tanpa batas Teras Timora Resort menghadap laut"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F2EB]">
            <span className="font-semibold tracking-wider uppercase">Pantai Lasiana, Kota Kupang</span>
            <span>12 Paviliun Privat Menghadap Teluk</span>
          </div>
        </div>

        {/* Visual Band Minimal */}
        <div className="mt-6 rounded-2xl border border-[#DFD8CA] bg-[#EBE5D8] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <Sun className="h-5 w-5 text-[#9A7438] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-sm">Pemandangan Matahari Terbenam</h2>
              <p className="text-xs text-[#575248] mt-1">
                Orientasi barat penuh ke arah Teluk Kupang tanpa penghalang bangunan.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Waves className="h-5 w-5 text-[#9A7438] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-sm">Akses Tangga Karang Privat</h2>
              <p className="text-xs text-[#575248] mt-1">
                Jalur turun eksklusif khusus tamu menginap menuju bibir pantai tenang.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <PlaneLanding className="h-5 w-5 text-[#9A7438] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-sm">Antar-Jemput Bandara El Tari</h2>
              <p className="text-xs text-[#575248] mt-1">
                Penjemputan langsung sesuai jadwal kedatangan pesawat Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Kamar & Simulasi Menginap */}
      <section id="reservasi" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 border-t border-[#DFD8CA]">
        <div className="mb-8">
          <h2 className="font-cormorant text-3xl sm:text-4xl font-semibold">
            Pilihan Paviliun & Simulasi Menginap
          </h2>
          <p className="text-sm text-[#575248] mt-1">
            Pilih tipe kamar dan durasi malam untuk melihat rincian biaya secara transparan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              {SUITES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveSuiteId(s.id);
                    setBooked(false);
                  }}
                  className={`min-h-[44px] px-4 text-sm font-medium border transition-colors ${
                    activeSuiteId === s.id
                      ? 'bg-[#1C1B19] text-[#F5F2EB] border-[#1C1B19]'
                      : 'bg-white/70 text-[#1C1B19] border-[#D1C8B6] hover:bg-white'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <div className="border border-[#DFD8CA] bg-white overflow-hidden">
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#DFD8CA]">
                <img
                  src={activeSuiteId === 'cliff' ? DEMO_IMAGES.timoraHero : DEMO_IMAGES.timoraSuite}
                  alt={`Interior ${activeSuite.name} Teras Timora Resort`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFECE4] pb-4">
                  <div>
                    <h3 className="font-cormorant text-3xl font-semibold">{activeSuite.name}</h3>
                    <div className="text-xs text-[#575248] mt-1 flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="h-3.5 w-3.5" /> {activeSuite.size}
                      </span>
                      <span>|</span>
                      <span>Kapasitas {activeSuite.capacity}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-semibold text-[#83602B] tabular-nums">
                      {formatIDR(activeSuite.rate)}
                    </div>
                    <div className="text-xs text-[#575248]">per malam</div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#4A463F] leading-relaxed">{activeSuite.summary}</p>

                <ul className="mt-5 space-y-2">
                  {activeSuite.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm text-[#1C1B19]">
                      <Check className="h-4 w-4 text-[#9A7438] shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Panel Ringkasan Malam & Add-on */}
          <div className="lg:col-span-5 border border-[#1C1B19] bg-[#1C1B19] text-[#F5F2EB] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="text-xs uppercase tracking-[0.2em] text-[#D8B67C]">
                Rincian Reservasi
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Durasi Menginap</span>
                  <span className="font-semibold tabular-nums">{nights} Malam</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setNights(n);
                        setBooked(false);
                      }}
                      className={`min-h-[44px] border text-sm font-medium ${
                        nights === n
                          ? 'bg-[#9A7438] border-[#9A7438] text-white'
                          : 'border-[#403D37] text-[#F5F2EB] hover:bg-[#2B2925]'
                      }`}
                    >
                      {n}M
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#34312C]">
                <label className="flex min-h-[44px] items-center justify-between gap-3 cursor-pointer text-sm">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addBreakfast}
                      onChange={(e) => {
                        setAddBreakfast(e.target.checked);
                        setBooked(false);
                      }}
                      className="h-4 w-4 accent-[#9A7438]"
                    />
                    <Coffee className="h-4 w-4 text-[#D8B67C]" />
                    <span>Sarapan Khas Timor (2 Tamu)</span>
                  </span>
                  <span className="text-xs text-[#D5CEC2] tabular-nums">+Rp 180rb/mlm</span>
                </label>

                <label className="flex min-h-[44px] items-center justify-between gap-3 cursor-pointer text-sm">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addAirportPickup}
                      onChange={(e) => {
                        setAddAirportPickup(e.target.checked);
                        setBooked(false);
                      }}
                      className="h-4 w-4 accent-[#9A7438]"
                    />
                    <PlaneLanding className="h-4 w-4 text-[#D8B67C]" />
                    <span>Jemput Bandara El Tari</span>
                  </span>
                  <span className="text-xs text-[#D5CEC2] tabular-nums">+Rp 220rb</span>
                </label>
              </div>

              <div className="space-y-2 border-t border-[#34312C] pt-4 text-sm">
                <div className="flex justify-between text-[#D5CEC2]">
                  <span>
                    {activeSuite.name} x {nights} malam
                  </span>
                  <span className="tabular-nums">{formatIDR(breakdown.roomTotal)}</span>
                </div>
                {addBreakfast && (
                  <div className="flex justify-between text-[#D5CEC2]">
                    <span>Paket sarapan</span>
                    <span className="tabular-nums">{formatIDR(breakdown.breakfastTotal)}</span>
                  </div>
                )}
                {addAirportPickup && (
                  <div className="flex justify-between text-[#D5CEC2]">
                    <span>Jemput Bandara El Tari</span>
                    <span className="tabular-nums">{formatIDR(breakdown.pickupTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-3 border-t border-[#34312C]">
                  <span className="font-semibold">Total Perkiraan</span>
                  <span className="font-cormorant text-3xl font-semibold text-[#E8C892] tabular-nums">
                    {formatIDR(breakdown.grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              {booked ? (
                <div className="border border-[#9A7438] bg-[#262420] p-4 text-xs leading-relaxed text-[#F5F2EB]">
                  Permintaan reservasi untuk <strong>{activeSuite.name}</strong> ({nights} malam)
                  telah dicatat. Resepsionis Lasiana segera mengirim konfirmasi ketersediaan.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="w-full min-h-[48px] bg-[#9A7438] text-sm font-semibold text-white hover:bg-[#AE8646] transition-colors"
                >
                  Ajukan Pemesanan Paviliun
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
