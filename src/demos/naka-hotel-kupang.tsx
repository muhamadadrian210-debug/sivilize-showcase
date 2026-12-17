'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { BedDouble, Check, CheckCircle2, Coffee, MapPin, PlaneLanding, Utensils } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

interface RoomType {
  id: 'deluxe' | 'executive' | 'family';
  name: string;
  size: string;
  capacity: string;
  rate: number;
  summary: string;
  image: string;
  perks: string[];
}

const ROOMS: RoomType[] = [
  {
    id: 'deluxe',
    name: 'Superior & Deluxe Room',
    size: '28 m2',
    capacity: '2 Tamu',
    rate: 620000,
    summary: 'Kamar fungsional dengan meja kerja, Wi-Fi stabil, dan akses cepat ke area parkir utama.',
    image: DEMO_IMAGES.nakaRoom,
    perks: ['Tempat tidur Queen / Twin', 'Kopi & teh dalam kamar', 'Pemanas air 24 jam'],
  },
  {
    id: 'executive',
    name: 'Executive Business Suite',
    size: '42 m2',
    capacity: '2 Tamu + Sofa Tamu',
    rate: 940000,
    summary: 'Dirancang bagi tamu dinas pemerintahan dan perusahaan di koridor Jalan Frans Seda.',
    image: DEMO_IMAGES.nakaRoom,
    perks: ['Area duduk terpisah', 'Prioritas check-in', 'Sarapan untuk 2 orang'],
  },
  {
    id: 'family',
    name: 'Pool & Balcony Pavilion',
    size: '52 m2',
    capacity: '3 Tamu',
    rate: 1280000,
    summary: 'Ruang ekstra lapang dengan balkon santai untuk kunjungan keluarga maupun akhir pekan.',
    image: DEMO_IMAGES.nakaHero,
    perks: ['Balkon hadap area terbuka', 'Bathtub terpisah', 'Layanan antar bandara opsional'],
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function NakaHotelKupangDemo({ page }: { page: DemoSubpage }) {
  const [activeRoomId, setActiveRoomId] = useState<'deluxe' | 'executive' | 'family'>('deluxe');
  const [nights, setNights] = useState(2);
  const [addBreakfast, setAddBreakfast] = useState(true);
  const [addPickup, setAddPickup] = useState(false);
  const [booked, setBooked] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const activeRoom = useMemo(
    () => ROOMS.find((r) => r.id === activeRoomId) ?? ROOMS[0],
    [activeRoomId]
  );

  const total = useMemo(() => {
    const room = activeRoom.rate * nights;
    const breakfast = addBreakfast ? 150000 * nights : 0;
    const pickup = addPickup ? 180000 : 0;
    return { room, breakfast, pickup, grand: room + breakfast + pickup };
  }, [activeRoom, nights, addBreakfast, addPickup]);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1C1B19] flex flex-col">
      <DemoHeader
        slug="naka-hotel-kupang"
        brandName="Naka Hotel Kupang"
        subtitle="Jl. Frans Seda No. 21, Fatululi, Oebobo"
        serviceTabLabel="Kamar & Reservasi"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 border border-[#1C1B19] bg-[#1C1B19] text-[#F5F2EB] flex items-center justify-center font-cormorant text-xl font-bold">
            N
          </div>
        }
        headerClassName="border-[#DFD8CA] bg-[#F5F2EB]/95"
        titleClassName="font-cormorant text-xl font-semibold text-[#1C1B19]"
        subtitleClassName="text-[#575248]"
        activeTabClassName="bg-[#1C1B19] text-[#F5F2EB]"
        inactiveTabClassName="text-[#1C1B19] hover:bg-[#E7E0D2]"
        ctaClassName="bg-[#9A7438] text-white hover:bg-[#82602B]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <>
            <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <p className="text-sm font-semibold text-[#83602B] mb-3">
                    Akomodasi Pusat Kota Kupang
                  </p>
                  <h1 className="font-cormorant text-4xl sm:text-6xl font-semibold leading-[1.06] text-balance break-words min-w-0">
                    Istirahat nyaman di koridor bisnis Jalan Frans Seda, Fatululi.
                  </h1>
                </div>
                <div className="lg:col-span-4 border-l-2 border-[#9A7438] pl-5">
                  <p className="text-sm text-[#4A463F] leading-relaxed text-pretty">
                    Berlokasi strategis dekat perkantoran pemerintahan, pusat perbelanjaan, dan
                    hanya sekitar 15 menit menuju Bandara El Tari Kupang.
                  </p>
                </div>
              </div>

              <div className="mt-8 relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10 shadow-md">
                <img
                  src={DEMO_IMAGES.nakaHero}
                  alt="Area kolam dan suasana tenang konsep Naka Hotel Kupang"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F2EB]">
                  <span className="font-semibold">Jl. Frans Seda No. 21, Fatululi, Kota Kupang</span>
                  <Link
                    href="/demo/naka-hotel-kupang/layanan"
                    className="rounded-lg bg-[#9A7438] px-4 py-2 font-semibold text-white hover:bg-[#AD8442]"
                  >
                    Cek Tipe Kamar & Tarif
                  </Link>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: MapPin, t: 'Pusat Bisnis Oebobo', d: 'Dekat kantor dinas, perbankan, dan restoran di Jalan Frans Seda.' },
                  { icon: Utensils, t: 'Restoran & Ruang Rapat', d: 'Tersedia paket sarapan dan aula pertemuan untuk kegiatan instansi.' },
                  { icon: PlaneLanding, t: 'Akses Bandara El Tari', d: 'Mobilitas cepat sekitar 15 menit dari dan menuju bandara.' },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.t} className="rounded-xl border border-[#DFD8CA] bg-white p-6">
                      <Icon className="h-5 w-5 text-[#9A7438] mb-3" />
                      <h2 className="font-bold text-base">{f.t}</h2>
                      <p className="text-sm text-[#575248] mt-1 leading-relaxed">{f.d}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
            <div className="mb-8">
              <h1 className="font-cormorant text-3xl sm:text-5xl font-semibold text-balance">
                Pilihan Kamar & Simulasi Menginap
              </h1>
              <p className="text-sm text-[#575248] mt-1">
                Pilih tipe kamar dan durasi malam untuk menghitung perkiraan biaya menginap Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {ROOMS.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => {
                        setActiveRoomId(room.id);
                        setBooked(false);
                      }}
                      className={`min-h-[44px] px-4 rounded-lg text-sm font-medium border active:scale-[0.96] transition-transform duration-150 ease-out ${
                        activeRoomId === room.id
                          ? 'bg-[#1C1B19] text-[#F5F2EB] border-[#1C1B19]'
                          : 'bg-white text-[#1C1B19] border-[#D1C8B6] hover:bg-stone-50'
                      }`}
                    >
                      {room.name}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#DFD8CA] bg-white overflow-hidden">
                  <div className="relative aspect-[16/9] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                    <img
                      src={activeRoom.image}
                      alt={activeRoom.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFECE4] pb-4">
                      <div>
                        <h2 className="font-cormorant text-3xl font-semibold">{activeRoom.name}</h2>
                        <div className="text-xs text-[#575248] mt-1 flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <BedDouble className="h-3.5 w-3.5" /> {activeRoom.size}
                          </span>
                          <span>Kapasitas {activeRoom.capacity}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-[#83602B] tabular-nums">
                          {formatIDR(activeRoom.rate)}
                        </div>
                        <div className="text-xs text-[#575248]">per malam</div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-[#4A463F] leading-relaxed">{activeRoom.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {activeRoom.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-[#9A7438] shrink-0" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#1C1B19] text-[#F5F2EB] p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="text-xs font-semibold text-[#D8B67C]">Rincian Simulasi</div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Lama Menginap</span>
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
                          className={`min-h-[44px] rounded-lg border text-sm font-medium ${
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

                  <div className="space-y-2 pt-2 border-t border-[#34312C]">
                    <label className="flex min-h-[44px] items-center justify-between gap-2 cursor-pointer text-sm">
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
                        <span>Sarapan Pagi (2 Tamu)</span>
                      </span>
                      <span className="text-xs text-[#D5CEC2] tabular-nums">+Rp 150rb/mlm</span>
                    </label>

                    <label className="flex min-h-[44px] items-center justify-between gap-2 cursor-pointer text-sm">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={addPickup}
                          onChange={(e) => {
                            setAddPickup(e.target.checked);
                            setBooked(false);
                          }}
                          className="h-4 w-4 accent-[#9A7438]"
                        />
                        <PlaneLanding className="h-4 w-4 text-[#D8B67C]" />
                        <span>Antar-Jemput El Tari</span>
                      </span>
                      <span className="text-xs text-[#D5CEC2] tabular-nums">+Rp 180rb</span>
                    </label>
                  </div>

                  <div className="space-y-2 border-t border-[#34312C] pt-4 text-sm">
                    <div className="flex justify-between text-[#D5CEC2]">
                      <span>Kamar x {nights} malam</span>
                      <span className="tabular-nums">{formatIDR(total.room)}</span>
                    </div>
                    {addBreakfast && (
                      <div className="flex justify-between text-[#D5CEC2]">
                        <span>Paket sarapan</span>
                        <span className="tabular-nums">{formatIDR(total.breakfast)}</span>
                      </div>
                    )}
                    {addPickup && (
                      <div className="flex justify-between text-[#D5CEC2]">
                        <span>Jemput Bandara</span>
                        <span className="tabular-nums">{formatIDR(total.pickup)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-baseline pt-3 border-t border-[#34312C]">
                      <span className="font-semibold">Total Perkiraan</span>
                      <span className="font-cormorant text-3xl font-semibold text-[#E8C892] tabular-nums">
                        {formatIDR(total.grand)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  {booked ? (
                    <div className="rounded-lg border border-[#9A7438] bg-[#262420] p-4 text-xs leading-relaxed">
                      Simulasi pemesanan <strong>{activeRoom.name}</strong> ({nights} malam)
                      tersimpan pada demo ini.
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setBooked(true)}
                      className="w-full min-h-[48px] rounded-lg bg-[#9A7438] text-sm font-semibold text-white hover:bg-[#AE8646] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Kunci Simulasi Pemesanan
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-cormorant text-3xl sm:text-4xl font-semibold">
                Lokasi & Kebijakan Check-In
              </h1>
              <p className="text-sm text-[#4A463F] leading-relaxed max-w-[65ch]">
                Konsep redesain Naka Hotel Kupang memudahkan tamu rombongan maupun dinas memesan
                kamar sekaligus menanyakan ketersediaan ruang rapat.
              </p>
              <div className="rounded-xl border border-[#DFD8CA] bg-white p-6 space-y-2.5 text-sm">
                <div>
                  <strong>Alamat:</strong> Jl. Frans Seda No. 21, Fatululi, Kec. Oebobo, Kota Kupang
                </div>
                <div>
                  <strong>Check-in:</strong> 14.00 WITA | <strong>Check-out:</strong> 12.00 WITA
                </div>
                <div>
                  <strong>Fasilitas Umum:</strong> Parkir luas, Wi-Fi area publik & kamar, ruang meeting.
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setInquirySent(true);
              }}
              className="lg:col-span-6 rounded-2xl border border-[#DFD8CA] bg-white p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-cormorant text-2xl font-semibold">Pertanyaan Kamar & Rombongan</h2>
              <div>
                <label htmlFor="naka-guest" className="block text-xs font-semibold mb-1.5">
                  Nama Tamu / Penyelenggara
                </label>
                <input
                  id="naka-guest"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    setInquirySent(false);
                  }}
                  placeholder="Contoh: Ibu Maria / Panitia Rakor Kupang"
                  className="min-h-[44px] w-full rounded-lg border border-[#C9C0AF] px-3.5 text-base sm:text-sm"
                />
              </div>
              {inquirySent ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-700 p-4 text-sm text-emerald-950 flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Pertanyaan atas nama {guestName} tercatat pada halaman demo.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-lg bg-[#1C1B19] text-sm font-semibold text-white hover:bg-[#9A7438] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Permintaan Informasi
                </button>
              )}
            </form>
          </section>
        )}
      </main>

      <DemoFooter
        slug="naka-hotel-kupang"
        brandName="Naka Hotel Kupang"
        address="Jl. Frans Seda No. 21, Fatululi, Kec. Oebobo, Kota Kupang, NTT"
        mapsQuery="Naka+Hotel+Kupang"
        serviceTabLabel="Kamar & Reservasi"
        footerClassName="border-[#DFD8CA] bg-[#EBE5D8] text-[#1C1B19]"
        linkClassName="text-[#83602B] hover:text-[#1C1B19]"
        mutedClassName="text-[#4A463F]"
      />
    </div>
  );
}
