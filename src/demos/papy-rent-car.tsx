'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Car, CheckCircle2, Fuel, MapPin, Minus, Plus, ShieldCheck, Users } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

type FleetCat = 'Semua' | 'MPV' | 'SUV 4x4' | 'Minibus Wisata';

interface CarUnit {
  id: string;
  name: string;
  category: Exclude<FleetCat, 'Semua'>;
  seats: number;
  transmission: string;
  selfDriveRate: number;
  withDriverRate: number;
  image: string;
}

const FLEET: CarUnit[] = [
  {
    id: 'zenix-v',
    name: 'Toyota Kijang Innova Zenix',
    category: 'MPV',
    seats: 7,
    transmission: 'Otomatis CVT',
    selfDriveRate: 650000,
    withDriverRate: 850000,
    image: DEMO_IMAGES.papyHero,
  },
  {
    id: 'avanza-g',
    name: 'Toyota Avanza 1.5 G',
    category: 'MPV',
    seats: 7,
    transmission: 'Manual / CVT',
    selfDriveRate: 375000,
    withDriverRate: 575000,
    image: DEMO_IMAGES.papyAvanza,
  },
  {
    id: 'fortuner-vrz',
    name: 'Toyota Fortuner 4x4',
    category: 'SUV 4x4',
    seats: 7,
    transmission: '4WD Otomatis',
    selfDriveRate: 1250000,
    withDriverRate: 1450000,
    image: DEMO_IMAGES.papyFortuner,
  },
  {
    id: 'hiace-premio',
    name: 'Toyota HiAce Rombongan',
    category: 'Minibus Wisata',
    seats: 14,
    transmission: 'Manual (Dengan Sopir)',
    selfDriveRate: 1350000,
    withDriverRate: 1350000,
    image: DEMO_IMAGES.papyHiace,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function PapyRentCarDemo({ page }: { page: DemoSubpage }) {
  const [category, setCategory] = useState<FleetCat>('Semua');
  const [withDriver, setWithDriver] = useState(true);
  const [days, setDays] = useState(3);
  const [selectedCar, setSelectedCar] = useState<CarUnit | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [pickupPoint, setPickupPoint] = useState('Bandara El Tari Kupang');
  const [contactSent, setContactSent] = useState(false);

  const visibleFleet = useMemo(() => {
    if (category === 'Semua') return FLEET;
    return FLEET.filter((c) => c.category === category);
  }, [category]);

  return (
    <div className="min-h-screen bg-[#111315] text-[#F4F4F5] flex flex-col">
      <DemoHeader
        slug="papy-rent-car"
        brandName="Papy Rent Car Kupang"
        subtitle="Rental Mobil Harian, Dinas & Wisata Kupang"
        serviceTabLabel="Armada & Tarif"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
            <Car className="h-5 w-5" />
          </div>
        }
        headerClassName="border-zinc-800 bg-[#111315]/95"
        titleClassName="font-space font-bold text-base text-white"
        subtitleClassName="text-zinc-400"
        activeTabClassName="bg-[#DC2626] text-white"
        inactiveTabClassName="text-zinc-300 hover:bg-zinc-800"
        ctaClassName="bg-white text-zinc-950 hover:bg-zinc-200"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <>
            <section className="border-b border-zinc-800 bg-gradient-to-br from-[#0B0C0E] via-[#111315] to-[#1D1214]">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded bg-[#DC2626] px-3 py-1 text-xs font-bold text-white mb-4">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Sewa mobil Kupang siap 24 jam</span>
                  </span>
                  <h1 className="font-space text-4xl sm:text-5xl font-bold leading-[1.08] text-balance break-words min-w-0">
                    Armada bersih dan terawat untuk dinas, proyek, dan keluarga di Timor.
                  </h1>
                  <p className="mt-4 text-base text-zinc-300 leading-relaxed max-w-[65ch] text-pretty">
                    Papy Rent Car Kupang melayani penyewaan lepas kunci bersyarat maupun paket
                    dengan sopir lokal berpengalaman rute Kota Kupang, Soe, Kefa, hingga Atambua.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/demo/papy-rent-car/layanan"
                      className="inline-flex min-h-[44px] items-center rounded-xl bg-[#DC2626] px-5 text-sm font-bold text-white hover:bg-red-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Lihat Semua Armada & Hitung Tarif
                    </Link>
                    <Link
                      href="/demo/papy-rent-car/kontak"
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-zinc-700 px-5 text-sm font-semibold text-white hover:bg-zinc-800 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Syarat Lepas Kunci & Lokasi
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-white/10 shadow-xl">
                    <img
                      src={DEMO_IMAGES.papyHero}
                      alt="Toyota Innova Zenix armada andalan Papy Rent Car Kupang"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-100">
                      <span>Toyota Innova Zenix, Avanza, Fortuner & HiAce</span>
                      <span className="rounded bg-[#DC2626] px-2 py-0.5 font-bold">Kota Kupang</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-space text-2xl sm:text-3xl font-bold">Unit Populer Minggu Ini</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Seluruh unit menjalani inspeksi rem, ban, dan kebersihan kabin sebelum serah terima.
                  </p>
                </div>
                <Link
                  href="/demo/papy-rent-car/layanan"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-700 px-4 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  Simulasi Harga Lengkap
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {FLEET.slice(1).map((car) => (
                  <div
                    key={car.id}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/70 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-white/10">
                      <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-mono text-red-400">{car.category}</div>
                        <h3 className="font-space text-lg font-bold mt-1">{car.name}</h3>
                        <p className="text-xs text-zinc-400 mt-1">
                          {car.seats} Kursi | {car.transmission}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
                        <span className="font-mono text-sm font-bold tabular-nums">
                          {formatIDR(car.selfDriveRate)} / hari
                        </span>
                        <Link
                          href="/demo/papy-rent-car/layanan"
                          className="text-xs font-semibold text-red-400 hover:text-red-300"
                        >
                          Pesan Unit
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
            <div className="max-w-2xl mb-8">
              <h1 className="font-space text-3xl sm:text-4xl font-bold text-balance">
                Daftar Armada & Kalkulator Sewa Harian
              </h1>
              <p className="mt-2 text-sm text-zinc-300 text-pretty">
                Atur kategori kendaraan, pilihan lepas kunci atau sopir, serta jumlah hari sewa
                untuk melihat perkiraan biaya secara langsung.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'MPV', 'SUV 4x4', 'Minibus Wisata'] as FleetCat[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] rounded-lg px-4 text-sm font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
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
                    className={`min-h-[40px] rounded-md px-3 text-xs font-bold ${
                      !withDriver ? 'bg-white text-zinc-950' : 'text-zinc-300'
                    }`}
                  >
                    Lepas Kunci
                  </button>
                  <button
                    type="button"
                    onClick={() => setWithDriver(true)}
                    className={`min-h-[40px] rounded-md px-3 text-xs font-bold ${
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
                    aria-label="Kurangi jumlah hari"
                    onClick={() => setDays((d) => Math.max(1, d - 1))}
                    className="h-10 w-10 rounded bg-zinc-800 flex items-center justify-center hover:bg-zinc-700"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-sm font-bold px-2 tabular-nums">
                    {days} Hari
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah jumlah hari"
                    onClick={() => setDays((d) => Math.min(30, d + 1))}
                    className="h-10 w-10 rounded bg-zinc-800 flex items-center justify-center hover:bg-zinc-700"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleFleet.map((car) => {
                const daily = withDriver ? car.withDriverRate : car.selfDriveRate;
                const total = daily * days;
                const isSelected = selectedCar?.id === car.id;

                return (
                  <div
                    key={car.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${
                      isSelected ? 'bg-zinc-900 border-[#DC2626]' : 'bg-zinc-900/70 border-zinc-800'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-white/10">
                        <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="p-6 pb-0">
                        <div className="text-xs font-mono text-red-400">{car.category}</div>
                        <h2 className="font-space text-xl font-bold text-white mt-1">{car.name}</h2>
                        <div className="mt-2 flex items-center gap-4 text-xs text-zinc-300">
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-zinc-400" /> {car.seats} Kursi
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Fuel className="h-3.5 w-3.5 text-zinc-400" /> {car.transmission}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-4 mt-5 border-t border-zinc-800 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-zinc-400">
                          Tarif / hari ({withDriver ? 'Dengan Sopir' : 'Lepas Kunci'})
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
                        className="w-full min-h-[44px] rounded-xl bg-[#DC2626] text-sm font-bold text-white hover:bg-red-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Pilih Unit Ini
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
                  Pilihan sementara: <strong>{selectedCar.name}</strong> selama{' '}
                  <strong>{days} hari</strong> ({withDriver ? 'Dengan Sopir' : 'Lepas Kunci'}),
                  estimasi total{' '}
                  <strong className="font-mono tabular-nums">
                    {formatIDR(
                      (withDriver ? selectedCar.withDriverRate : selectedCar.selfDriveRate) * days
                    )}
                  </strong>
                  . Lanjutkan konfirmasi jadwal di halaman{' '}
                  <Link href="/demo/papy-rent-car/kontak" className="underline font-bold">
                    Profil & Kontak
                  </Link>
                  .
                </div>
              </div>
            )}
          </section>
        )}

        {page === 'kontak' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h1 className="font-space text-3xl sm:text-4xl font-bold">
                  Syarat Sewa & Lokasi Pengambilan
                </h1>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed max-w-[65ch]">
                  Penyerahan unit dapat dilakukan langsung di garasi Kota Kupang maupun
                  antar-jemput kedatangan di Bandara El Tari dan hotel area kota.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-3 text-sm">
                <h2 className="font-bold text-base">Ketentuan Lepas Kunci & Dinas</h2>
                <ul className="space-y-2 text-zinc-300">
                  <li>1. Menunjukkan KTP aktif, SIM A yang masih berlaku, dan bukti tiket PP/hotel.</li>
                  <li>2. Pemakaian luar kota (Soe, Kefa, Atambua) disarankan paket dengan sopir.</li>
                  <li>3. Harga sewa belum termasuk bahan bakar, parkir, dan makan sopir luar kota.</li>
                </ul>
                <div className="pt-3 flex items-center gap-2 text-xs text-red-400 font-semibold">
                  <MapPin className="h-4 w-4" />
                  <span>Area layanan utama: Kota Kupang & Pulau Timor</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
              }}
              className="lg:col-span-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-space text-2xl font-bold">Form Cek Ketersediaan Unit</h2>
              <div>
                <label htmlFor="papy-name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Nama Pemesan / Instansi
                </label>
                <input
                  id="papy-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setContactSent(false);
                  }}
                  placeholder="Contoh: Bpk. Andre / Dinas Kehutanan"
                  className="min-h-[44px] w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 text-base sm:text-sm text-white"
                />
              </div>

              <div>
                <label htmlFor="papy-pickup" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Titik Antar Unit
                </label>
                <select
                  id="papy-pickup"
                  value={pickupPoint}
                  onChange={(e) => setPickupPoint(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 text-base sm:text-sm text-white"
                >
                  <option>Bandara El Tari Kupang</option>
                  <option>Hotel / Kantor Area Oebobo & Fatululi</option>
                  <option>Ambil Langsung di Lokasi Garasi Kupang</option>
                </select>
              </div>

              {contactSent ? (
                <div className="rounded-xl border border-emerald-600 bg-emerald-950/60 p-4 text-sm text-emerald-100">
                  Permintaan jadwal atas nama <strong>{customerName}</strong> (antar di{' '}
                  <strong>{pickupPoint}</strong>) telah dicatat pada halaman demo.
                </div>
              ) : (
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-xl bg-[#DC2626] font-bold text-sm text-white hover:bg-red-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Permintaan Ketersediaan
                </button>
              )}
            </form>
          </section>
        )}
      </main>

      <DemoFooter
        slug="papy-rent-car"
        brandName="Papy Rent Car Kupang"
        address="Kota Kupang, Nusa Tenggara Timur"
        mapsQuery="Papy+Rent+Car+Kupang+NTT"
        serviceTabLabel="Armada & Tarif"
        footerClassName="border-zinc-800 bg-[#0B0C0E] text-zinc-200"
        linkClassName="text-red-400 hover:text-red-300"
        mutedClassName="text-zinc-400"
      />
    </div>
  );
}
