'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Minus, Plus, Users } from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'naka-hotel-kupang';

const ROOMS = [
  {
    id: 'superior',
    name: 'Superior Twin / Queen',
    size: '24 m2',
    guests: '2 Tamu',
    rate: 520000,
    image: DEMO_IMAGES.nakaRoom,
    perks: 'Sarapan 2 orang, Wi-Fi cepat, AC tenang, meja kerja kayu, pembuat kopi.',
  },
  {
    id: 'deluxe',
    name: 'Deluxe King Business',
    size: '30 m2',
    guests: '2 Tamu + Anak',
    rate: 690000,
    image: DEMO_IMAGES.nakaHero,
    perks: 'Menghadap kota Fatululi, sofa santai, minibar, sarapan prasmanan 2 orang.',
  },
  {
    id: 'suite',
    name: 'Naka Executive Suite',
    size: '46 m2',
    guests: '2-4 Tamu',
    rate: 1150000,
    image: DEMO_IMAGES.nakaRoom,
    perks: 'Ruang tamu terpisah, bathtub, prioritas check-in awal, antar jemput El Tari.',
  },
];

const MEETING_PACKAGES = [
  {
    id: 'cendana',
    title: 'Ruang Rapat Cendana (Half Day)',
    capacity: 'Kapasitas 30 Kursi (U-Shape / Classroom)',
    price: 1850000,
    includes: 'Coffee break 1x, makan siang prasmanan, layar proyektor HD, sound system wireless.',
  },
  {
    id: 'timor-ballroom',
    title: 'Timor Ballroom Full Day Meeting',
    capacity: 'Kapasitas 120 Kursi (Seminar / Rapat Dinas)',
    price: 4900000,
    includes: 'Coffee break 2x, makan siang, panggung modular, pencahayaan presentasi, Wi-Fi dedikasi.',
  },
  {
    id: 'gala-dinner',
    title: 'Paket Jamuan Makan Malam & Resepsi',
    capacity: 'Minimal 100 Tamu Undangan',
    price: 14500000,
    includes: 'Dekorasi meja standar hotel, 6 menu utama Nusantara & Timor, tim tata layanan penuh.',
  },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export function NakaHotelKupangDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [selectedRoomId, setSelectedRoomId] = useState('deluxe');
  const [nights, setNights] = useState(2);
  const [airportPickup, setAirportPickup] = useState(true);
  const [facilityTab, setFacilityTab] = useState<'kamar' | 'rapat' | 'kuliner'>('kamar');

  const activeRoom = ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[1];
  const pickupFee = airportPickup && activeRoom.id !== 'suite' ? 120000 : 0;
  const totalStay = activeRoom.rate * nights + pickupFee;

  const handleReserveRoom = () => {
    saveDraft(SLUG, {
      itemTitle: `${activeRoom.name} (${nights} Malam)`,
      details: `${activeRoom.size} | ${
        airportPickup ? 'Termasuk jemput Bandara El Tari' : 'Check-in mandiri di resepsionis'
      }`,
      estimatedTotal: formatRp(totalStay),
      updatedAt: new Date().toISOString(),
    });
    router.push(`/demo/${SLUG}/kontak`);
  };

  const handleBookMeeting = (pkg: (typeof MEETING_PACKAGES)[number]) => {
    saveDraft(SLUG, {
      itemTitle: pkg.title,
      details: `${pkg.capacity} | ${pkg.includes}`,
      estimatedTotal: formatRp(pkg.price),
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
    <div className="min-h-screen bg-[#F7F4EE] font-jakarta text-[#1C1B19]">
      {/* Centered Classical Beige Hospitality Header */}
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-[#F7F4EE]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div className="text-xs text-stone-600 hidden sm:block">
              Jl. Frans Seda No. 21, Fatululi, Kupang
            </div>
            <Link href={`/demo/${SLUG}`} className="flex items-center gap-3 text-left sm:text-center">
              <BrandLogo slug={SLUG} size={38} />
              <div>
                <div className="font-playfair text-2xl font-bold tracking-tight text-[#1C1B19]">
                  Naka Hotel
                </div>
                <div className="text-[11px] font-medium text-[#7A5924]">Kupang, Nusa Tenggara Timur</div>
              </div>
            </Link>
            <Link
              href={`/demo/${SLUG}/kontak`}
              className="hidden sm:inline-flex min-h-[40px] items-center rounded-md bg-[#7A5924] px-4 text-xs font-semibold text-white hover:bg-[#61461B] active:scale-[0.96] transition-transform duration-150 ease-out"
            >
              Reservasi Kamar
            </Link>
          </div>

          <nav
            aria-label="Navigasi Naka Hotel Kupang"
            className="mt-2.5 flex flex-wrap items-center justify-center gap-1 border-t border-stone-300/70 pt-2 sm:gap-4"
          >
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border-b-2 px-2.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'border-[#7A5924] text-[#7A5924] font-bold'
                      : 'border-transparent text-stone-700 hover:text-[#1C1B19]'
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
            {/* Balanced Hospitality Split Hero + Integrated Quick Reservation Bar */}
            <section className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 space-y-6">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="text-xs font-semibold text-[#7A5924]">
                    PT Putra Gemilang Perkasa, Jl. Frans Seda No. 21, Fatululi
                  </div>
                  <h1 className="font-playfair text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#1C1B19] sm:text-5xl text-balance">
                    Akomodasi urban yang tenang di jantung pusat bisnis Kupang.
                  </h1>
                  <p className="text-sm sm:text-base leading-relaxed text-stone-700">
                    Lima menit dari kawasan pemerintahan dan pusat perbelanjaan dengan kamar nyaman serta
                    Timor Ballroom untuk agenda rapat resmi.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1C1B19] px-5 text-sm font-semibold text-white hover:bg-[#7A5924] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Pilih Kamar</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/tentang`}
                      className="inline-flex min-h-[44px] items-center rounded-md border border-stone-400 bg-white px-4 text-sm font-medium text-[#1C1B19] hover:border-[#1C1B19]"
                    >
                      Profil &amp; Fasilitas
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.nakaHero}
                    alt="Lobi dan Fasad Naka Hotel Kupang Fatululi"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Quiet Integrated Reservation Control Bar */}
              <div className="rounded-xl border border-stone-300 bg-white p-4 sm:p-5 grid grid-cols-1 gap-4 sm:grid-cols-4 sm:items-end">
                <div>
                  <label htmlFor="quick-room" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Pilih Tipe Kamar
                  </label>
                  <select
                    id="quick-room"
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-stone-300 bg-[#F7F4EE] px-3 text-base sm:text-sm font-medium"
                  >
                    {ROOMS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({formatRp(r.rate)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="text-xs font-semibold text-stone-600 mb-1.5">Lama Menginap</div>
                  <div className="flex min-h-[44px] items-center justify-between rounded-md border border-stone-300 bg-[#F7F4EE] px-3">
                    <button
                      type="button"
                      aria-label="Kurangi malam"
                      onClick={() => setNights((n) => Math.max(1, n - 1))}
                      className="h-8 w-8 flex items-center justify-center hover:bg-stone-200 rounded"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono text-sm font-bold tabular-nums">{nights} Malam</span>
                    <button
                      type="button"
                      aria-label="Tambah malam"
                      onClick={() => setNights((n) => Math.min(14, n + 1))}
                      className="h-8 w-8 flex items-center justify-center hover:bg-stone-200 rounded"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-stone-600 mb-1.5">Estimasi Total</div>
                  <div className="min-h-[44px] flex items-center font-mono text-lg font-bold tabular-nums text-[#7A5924]">
                    {formatRp(totalStay)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReserveRoom}
                  className="min-h-[44px] w-full rounded-md bg-[#7A5924] px-4 text-sm font-semibold text-white hover:bg-[#61461B] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Pesan Kamar Ini
                </button>
              </div>
            </section>

            {/* Alternating Asymmetric Room Folio Spreads */}
            <section className="border-y border-stone-300 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-200 pb-4">
                  <div>
                    <div className="text-xs font-semibold text-[#7A5924]">Koleksi Akomodasi</div>
                    <h2 className="font-playfair text-3xl font-bold">Kamar Tamu &amp; Executive Suite</h2>
                  </div>
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A5924] underline underline-offset-4"
                  >
                    <span>Kalkulator Menginap &amp; Antar Bandara</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="space-y-10">
                  {ROOMS.map((room, idx) => (
                    <article
                      key={room.id}
                      className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center border-b border-stone-200 pb-10 last:border-b-0 last:pb-0"
                    >
                      <div className={`md:col-span-6 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-stone-200 ring-1 ring-inset ring-black/10">
                          <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
                        </div>
                      </div>
                      <div className={`md:col-span-6 space-y-3 ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                        <div className="text-xs font-mono text-stone-600">
                          {room.size} / {room.guests}
                        </div>
                        <h3 className="font-playfair text-2xl sm:text-3xl font-bold">{room.name}</h3>
                        <p className="text-sm leading-relaxed text-stone-700">{room.perks}</p>
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                          <span className="font-mono text-lg font-bold tabular-nums text-[#7A5924]">
                            {formatRp(room.rate)} / malam
                          </span>
                          <Link
                            href={`/demo/${SLUG}/layanan`}
                            onClick={() => setSelectedRoomId(room.id)}
                            className="inline-flex min-h-[42px] items-center rounded-md border border-[#1C1B19] px-4 text-xs font-bold hover:bg-[#1C1B19] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                          >
                            Pilih Tipe Ini
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Timor Ballroom & Ruang Rapat Fatululi */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-6">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center pb-2">
                <div className="lg:col-span-7 space-y-2">
                  <div className="text-xs font-semibold text-[#7A5924]">Timor Ballroom &amp; Ruang Rapat Fatululi</div>
                  <h2 className="font-playfair text-3xl font-bold">
                    Kapasitas 30 hingga 120 kursi untuk rapat dinas, seminar, dan jamuan resmi di Kupang.
                  </h2>
                  <p className="text-sm leading-relaxed text-stone-700 max-w-[58ch]">
                    Didukung proyektor HD, sound system wireless, dan layanan coffee break maupun prasmanan
                    dapur hotel bagi instansi pemerintahan dan swasta.
                  </p>
                </div>
                <div className="lg:col-span-5 aspect-[16/9] overflow-hidden rounded-xl border border-stone-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.nakaRoom}
                    alt="Interior dan Fasilitas Naka Hotel Fatululi Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="divide-y divide-stone-300 border border-stone-300 bg-white rounded-xl overflow-hidden">
                {MEETING_PACKAGES.map((pkg) => (
                  <div key={pkg.id} className="p-5 sm:p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1 max-w-[60ch]">
                      <div className="font-playfair text-lg font-bold">{pkg.title}</div>
                      <div className="text-xs text-stone-600">{pkg.capacity} - {pkg.includes}</div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-base font-bold tabular-nums text-[#7A5924]">
                        {formatRp(pkg.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBookMeeting(pkg)}
                        className="min-h-[40px] rounded-md bg-[#1C1B19] px-4 text-xs font-semibold text-white hover:bg-[#7A5924] active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Ajukan Ruang
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/demo/${SLUG}/galeri`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#7A5924] px-5 text-xs font-semibold text-white hover:bg-[#61461B] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  <span>Detail Ruang Rapat</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/demo/${SLUG}/kontak`}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-stone-400 bg-white px-5 text-xs font-semibold text-[#1C1B19] hover:border-[#1C1B19]"
                >
                  Hubungi Reservasi Hotel
                </Link>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-stone-300 pb-6 space-y-3">
              <div className="text-xs font-semibold text-[#7A5924]">Profil Perusahaan &amp; Properti</div>
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Tentang Naka Hotel Kupang
              </h1>
              <p className="max-w-[65ch] text-base leading-relaxed text-stone-700">
                Beroperasi sejak April 2016 di bawah manajemen PT Putra Gemilang Perkasa, Naka Hotel
                Kupang hadir sebagai akomodasi urban berstandar bintang tiga di Jalan Frans Seda
                No. 21, Fatululi, melayani tamu kedinasan kementerian, pelaku bisnis, dan wisatawan keluarga.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-stone-300 bg-white rounded-xl p-6 space-y-2">
                <h2 className="font-playfair text-xl font-bold">Visi Hospitality</h2>
                <p className="text-sm leading-relaxed text-stone-700">
                  Menjadi hotel pilihan utama tamu dinas dan penyelenggara pertemuan bisnis di Kota Kupang
                  dengan kehangatan layanan lokal dan konsistensi standar kebersihan kamar.
                </p>
              </div>
              <div className="border border-stone-300 bg-white rounded-xl p-6 space-y-2">
                <h2 className="font-playfair text-xl font-bold">Misi Pelayanan</h2>
                <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
                  <li>Menyediakan kamar bersih kedap bising dengan dukungan akses Wi-Fi stabil bagi pekerja bisnis.</li>
                  <li>Mendukung kelancaran acara seminar melalui ruang rapat bermutu dengan sajian dapur sendiri.</li>
                  <li>Mempermudah proses reservasi serta administrasi dokumen SPJ dinas secara jujur dan cepat.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap gap-2 border-b border-stone-300 pb-3">
                {(
                  [
                    { key: 'kamar', label: 'Standar Kamar Tidur' },
                    { key: 'rapat', label: 'Ballroom & Ruang Rapat' },
                    { key: 'kuliner', label: 'Restoran & Sarapan' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFacilityTab(tab.key)}
                    className={`min-h-[44px] rounded-md px-4 text-xs font-bold transition-colors duration-150 ${
                      facilityTab === tab.key
                        ? 'bg-[#1C1B19] text-white'
                        : 'border border-stone-300 bg-white text-stone-700 hover:text-[#1C1B19]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-8 rounded-xl border border-stone-300 bg-white p-6 md:grid-cols-12 items-center">
                <div className="md:col-span-5 aspect-[4/3] overflow-hidden rounded-lg bg-stone-200 ring-1 ring-inset ring-black/10">
                  <img
                    src={facilityTab === 'kamar' ? DEMO_IMAGES.nakaRoom : DEMO_IMAGES.nakaHero}
                    alt="Fasilitas Naka Hotel Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-3">
                  {facilityTab === 'kamar' && (
                    <>
                      <h2 className="font-playfair text-2xl font-bold">Desain Kamar Tenang &amp; Bersih</h2>
                      <p className="text-sm leading-relaxed text-stone-700">
                        Setiap kamar dilengkapi seprai katun 300-thread-count, pencahayaan hangat yang
                        nyaman untuk membaca dokumen malam, serta brankas elektronik.
                      </p>
                    </>
                  )}
                  {facilityTab === 'rapat' && (
                    <>
                      <h2 className="font-playfair text-2xl font-bold">Ruang Pertemuan Hingga 120 Orang</h2>
                      <p className="text-sm leading-relaxed text-stone-700">
                        Dilengkapi sistem audio jernih, proyektor resolusi tinggi, dan akses langsung dari
                        lobi agar tamu seminar tidak perlu mencari arah menuju ruang rapat.
                      </p>
                    </>
                  )}
                  {facilityTab === 'kuliner' && (
                    <>
                      <h2 className="font-playfair text-2xl font-bold">Sajian Hangat Pagi Hari</h2>
                      <p className="text-sm leading-relaxed text-stone-700">
                        Restoran lantai dasar menyajikan pilihan sarapan Nusantara, se&apos;i sapi hangat,
                        bubur manado, roti panggang, dan kopi lokal Flores setiap pukul 06.00 WITA.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-stone-300 pb-5">
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Pilihan Kamar &amp; Kalkulator Menginap
              </h1>
              <p className="mt-1 text-sm text-stone-700">
                Pilih tipe kamar, tentukan malam menginap, dan atur kebutuhan jemputan Bandara El Tari.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                {ROOMS.map((room) => {
                  const active = room.id === activeRoom.id;
                  return (
                    <article
                      key={room.id}
                      className={`grid grid-cols-1 sm:grid-cols-12 rounded-xl overflow-hidden border bg-white ${
                        active ? 'border-2 border-[#7A5924]' : 'border-stone-300'
                      }`}
                    >
                      <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden bg-stone-200 ring-1 ring-inset ring-black/10">
                        <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="sm:col-span-7 p-5 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs text-stone-500">
                            Luas {room.size} / {room.guests}
                          </div>
                          <h2 className="font-playfair text-xl font-bold mt-0.5">{room.name}</h2>
                          <p className="mt-1.5 text-xs leading-relaxed text-stone-700">{room.perks}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-stone-200 pt-3">
                          <span className="font-mono text-base font-bold tabular-nums text-[#1C1B19]">
                            {formatRp(room.rate)} / malam
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedRoomId(room.id)}
                            className={`min-h-[40px] rounded-md px-4 text-xs font-bold active:scale-[0.96] transition-transform duration-150 ease-out ${
                              active
                                ? 'bg-[#7A5924] text-white'
                                : 'bg-[#1C1B19] text-white hover:bg-[#7A5924]'
                            }`}
                          >
                            {active ? 'Kamar Terpilih' : 'Pilih Kamar'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-xl border border-stone-300 bg-white p-6 space-y-5">
                <div className="border-b border-stone-200 pb-3">
                  <div className="text-xs font-semibold text-[#7A5924]">Rincian Reservasi</div>
                  <h2 className="font-playfair text-2xl font-bold mt-0.5">{activeRoom.name}</h2>
                </div>

                <div className="flex items-center justify-between rounded-md border border-stone-300 bg-[#F7F4EE] p-3">
                  <span className="text-xs font-bold text-stone-800">Durasi Menginap</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Kurangi malam"
                      onClick={() => setNights((n) => Math.max(1, n - 1))}
                      className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white rounded active:scale-[0.96]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-16 text-center font-mono text-sm font-bold tabular-nums">
                      {nights} Malam
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah malam"
                      onClick={() => setNights((n) => Math.min(20, n + 1))}
                      className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white rounded active:scale-[0.96]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <label className="flex min-h-[48px] cursor-pointer items-center justify-between rounded-md border border-stone-300 px-4 py-2 text-xs font-medium">
                  <span>Antar-Jemput Bandara El Tari</span>
                  <input
                    type="checkbox"
                    checked={airportPickup}
                    onChange={(e) => setAirportPickup(e.target.checked)}
                    className="h-4 w-4 accent-[#7A5924]"
                  />
                </label>

                <div className="space-y-2 border-t border-stone-200 pt-4 text-sm">
                  <div className="flex justify-between text-stone-700">
                    <span>Sewa Kamar ({nights} malam)</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatRp(activeRoom.rate * nights)}
                    </span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Jemput Bandara</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {activeRoom.id === 'suite'
                        ? 'Gratis (Suite)'
                        : airportPickup
                        ? formatRp(120000)
                        : 'Rp 0'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold">
                    <span>Total Menginap</span>
                    <span className="font-mono text-xl text-[#7A5924] tabular-nums">
                      {formatRp(totalStay)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReserveRoom}
                  className="min-h-[48px] w-full rounded-md bg-[#7A5924] px-5 text-sm font-bold text-white hover:bg-[#61461B] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Lanjut Isi Data Tamu
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-stone-300 pb-5">
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Ruang Pertemuan, Ballroom &amp; Perjamuan Dinas
              </h1>
              <p className="mt-1.5 text-sm text-stone-700 max-w-[65ch]">
                Tersedia tata ruang fleksibel untuk rapat koordinasi daerah, pelatihan perusahaan,
                hingga jamuan makan malam resmi di Fatululi.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {MEETING_PACKAGES.map((pkg) => (
                <article key={pkg.id} className="flex flex-col rounded-xl border border-stone-300 bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#7A5924]">
                    <Users className="h-4 w-4" />
                    <span>{pkg.capacity}</span>
                  </div>
                  <h2 className="font-playfair text-xl font-bold text-[#1C1B19]">{pkg.title}</h2>
                  <p className="text-sm leading-relaxed text-stone-700">{pkg.includes}</p>
                  <div className="mt-auto border-t border-stone-200 pt-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-base font-bold tabular-nums">
                      {formatRp(pkg.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookMeeting(pkg)}
                      className="min-h-[44px] rounded-md bg-[#1C1B19] px-4 text-xs font-bold text-white hover:bg-[#7A5924] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Ajukan Paket
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="NAKA"
            theme="light"
            accentBgClass="bg-[#7A5924] hover:bg-[#61461B]"
            headingFontClass="font-playfair"
            address={showcase.address}
            hours="Check-in 14.00 WITA | Check-out 12.00 WITA (Resepsionis 24 Jam)"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Reservasi Kamar & Ruang Rapat"
            pageIntro="Terbitkan bukti reservasi sementara atau ajukan penawaran sewa ruang pertemuan di Naka Hotel Kupang."
            formTitle="Formulir Reservasi Tamu Naka Hotel"
            nameLabel="Nama Tamu / Penyelenggara"
            namePlaceholder="Contoh: Ibu Maria Goreti / Dinas Kesehatan NTT"
            dateLabel="Tanggal Check-in / Acara"
            notesPlaceholder="Permintaan kamar tenang jauh dari lift, lantai atas, atau kebutuhan konsumsi rapat..."
            submitLabel="Terbitkan Bukti Reservasi"
            defaultSummary="Deluxe King Business (1 Malam) + Sarapan"
            defaultTotal="Rp 690.000"
            highlights={[
              'Resepsionis 24 jam penuh di lobi utama Jl. Frans Seda.',
              'Dapat menerbitkan kwitansi resmi untuk pertanggungjawaban SPJ dinas.',
            ]}
          />
        )}
      </main>

      {/* Quiet Warm Sand Hospitality Footer */}
      <footer className="border-t border-stone-300 bg-[#EFECE3] text-stone-700 text-xs">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-playfair text-base font-bold text-[#1C1B19]">Naka Hotel Kupang</div>
              <div className="text-stone-600 mt-0.5">{showcase.address}</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            {navItems.map((n) => (
              <Link key={n.key} href={n.href} className="hover:text-[#7A5924] underline-offset-4 hover:underline">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
