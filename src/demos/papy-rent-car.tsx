'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Car, Fuel, Minus, Plus, ShieldCheck, Users } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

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
  const router = useRouter();
  const [category, setCategory] = useState<FleetCat>('Semua');
  const [withDriver, setWithDriver] = useState(true);
  const [days, setDays] = useState(3);

  const visibleFleet = useMemo(() => {
    if (category === 'Semua') return FLEET;
    return FLEET.filter((c) => c.category === category);
  }, [category]);

  const handleBookUnit = (car: CarUnit) => {
    const daily = withDriver ? car.withDriverRate : car.selfDriveRate;
    const total = daily * days;
    saveDraft('papy-rent-car', {
      itemTitle: car.name,
      details: `${days} hari · ${withDriver ? 'Dengan Sopir' : 'Lepas Kunci'} · ${car.transmission}`,
      estimatedTotal: formatIDR(total),
      updatedAt: new Date().toISOString(),
    });
    router.push('/demo/papy-rent-car/kontak');
  };

  return (
    <div className="min-h-screen bg-[#111315] text-[#F4F4F5] flex flex-col">
      <DemoHeader
        slug="papy-rent-car"
        brandName="Papy Rent Car Kupang"
        subtitle="Rental Mobil Harian, Dinas & Wisata Kupang"
        serviceTabLabel="Armada & Tarif"
        ctaLabel="Pesan Unit"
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
                      Lihat Semua Armada & Tarif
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
                  <h2 className="font-space text-2xl sm:text-3xl font-bold">Unit Siap Pakai</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Seluruh kendaraan diperiksa kondisi mesin, AC, dan ban sebelum penyerahan.
                  </p>
                </div>
                <Link
                  href="/demo/papy-rent-car/layanan"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-700 px-4 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  Hitung Tarif Lengkap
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
                        <button
                          type="button"
                          onClick={() => handleBookUnit(car)}
                          className="min-h-[40px] rounded-lg bg-[#DC2626] px-3 text-xs font-semibold text-white hover:bg-red-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                        >
                          Pesan Unit
                        </button>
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
                Pilih kelas kendaraan, layanan lepas kunci atau sopir, dan jumlah hari, lalu klik
                Pesan Unit untuk mengisi jadwal pengambilan.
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

                return (
                  <div
                    key={car.id}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/70 overflow-hidden flex flex-col justify-between"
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
                        onClick={() => handleBookUnit(car)}
                        className="w-full min-h-[44px] rounded-xl bg-[#DC2626] text-sm font-bold text-white hover:bg-red-500 active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Pesan Unit Ini
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug="papy-rent-car"
            brandName="Papy Rent Car Kupang"
            prefix="PRC"
            theme="dark"
            accentBgClass="bg-[#DC2626] hover:bg-red-500"
            headingFontClass="font-space"
            address="Kota Kupang, Nusa Tenggara Timur"
            hours="Buka 24 Jam (Antar-Jemput Bandara El Tari)"
            mapsQuery="Papy+Rent+Car+Kupang+NTT"
            pageTitle="Lokasi Penjemputan & Konfirmasi Booking"
            pageIntro="Serah terima armada tersedia langsung di garasi Kota Kupang, Bandara El Tari, maupun hotel tempat Anda menginap."
            formTitle="Formulir Pemesanan Armada"
            nameLabel="Nama Lengkap Pemesan / Instansi"
            namePlaceholder="Contoh: Bpk. Andre / Dinas PUPR"
            dateLabel="Tanggal Mulai Sewa"
            notesPlaceholder="Titik jemput (misal: Bandara El Tari jam 09.30) atau rute luar kota"
            submitLabel="Konfirmasi & Terbitkan Kode Booking"
            defaultSummary="Sewa Mobil Harian Papy Rent Car Kupang (3 Hari · Dengan Sopir)"
            defaultTotal="Mulai Rp 375.000 / hari"
            highlights={[
              'Syarat lepas kunci: KTP aktif, SIM A berlaku, dan verifikasi jadwal tinggal.',
              'Layanan sopir menguasai rute Kota Kupang, Soe, Kefa, dan Atambua.',
            ]}
          />
        )}
      </main>

      <DemoFooter
        slug="papy-rent-car"
        brandName="Papy Rent Car Kupang"
        address="Kota Kupang, Nusa Tenggara Timur"
        hours="Buka 24 Jam · Antar-Jemput Bandara El Tari"
        mapsQuery="Papy+Rent+Car+Kupang+NTT"
        serviceTabLabel="Armada & Tarif"
        footerClassName="border-zinc-800 bg-[#0B0C0E] text-zinc-200"
        linkClassName="text-red-400 hover:text-red-300"
        mutedClassName="text-zinc-400"
      />
    </div>
  );
}
