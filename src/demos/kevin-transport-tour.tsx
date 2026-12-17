'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Anchor, Calendar, CheckCircle2, Compass, MapPin, ShieldCheck, Users } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

type DestId = 'all' | 'bajo' | 'komodo' | 'kupang';

interface TourPkg {
  id: string;
  dest: Exclude<DestId, 'all'>;
  title: string;
  route: string;
  duration: string;
  pricePerPax: number;
  highlight: string;
  image: string;
}

const TOUR_PKGS: TourPkg[] = [
  {
    id: 'bajo-sailing',
    dest: 'bajo',
    title: 'Pelayaran Taman Nasional Labuan Bajo',
    route: 'Labuan Bajo - Pulau Padar - Pink Beach',
    duration: '3 Hari 2 Malam',
    pricePerPax: 3450000,
    highlight: 'Transportasi pelabuhan, kapal AC, makan selama pelayaran, dan pemandu resmi.',
    image: DEMO_IMAGES.kevinBajo,
  },
  {
    id: 'komodo-trek',
    dest: 'komodo',
    title: 'Ekspedisi Pulau Komodo & Rinca',
    route: 'Loh Liang - Taka Makassar - Manta Point',
    duration: '2 Hari 1 Malam',
    pricePerPax: 2600000,
    highlight: 'Pendampingan ranger taman nasional, alat snorkel, dan dokumentasi perjalanan.',
    image: DEMO_IMAGES.kevinKomodo,
  },
  {
    id: 'kupang-timor',
    dest: 'kupang',
    title: 'Tur Kota Kupang, Gua Kristal & Oenesu',
    route: 'Bandara El Tari - Pantai Lasiana - Gua Kristal',
    duration: 'Full Day / 2H1M',
    pricePerPax: 950000,
    highlight: 'Mobil ber-AC beserta pengemudi berpengalaman dan fleksibel untuk tamu kantor.',
    image: DEMO_IMAGES.kevinKupang,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function KevinTransportTourDemo({ page }: { page: DemoSubpage }) {
  const [filter, setFilter] = useState<DestId>('all');
  const [selectedDest, setSelectedDest] = useState<'bajo' | 'komodo' | 'kupang'>('bajo');
  const [duration, setDuration] = useState<'2D1N' | '3D2N'>('3D2N');
  const [boatClass, setBoatClass] = useState<'standard' | 'private'>('private');
  const [participants, setParticipants] = useState(6);
  const [submitted, setSubmitted] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [contactSaved, setContactSaved] = useState(false);

  const visiblePackages = useMemo(() => {
    if (filter === 'all') return TOUR_PKGS;
    return TOUR_PKGS.filter((p) => p.dest === filter);
  }, [filter]);

  const estimate = useMemo(() => {
    const base =
      selectedDest === 'bajo' ? 2850000 : selectedDest === 'komodo' ? 2350000 : 850000;
    const durMult = duration === '3D2N' ? 1.28 : 1;
    const extra = boatClass === 'private' ? 650000 : 0;
    const rawPerPax = Math.round(base * durMult + extra);
    const discount = participants >= 10 ? 0.92 : participants >= 6 ? 0.95 : 1;
    const finalPerPax = Math.round(rawPerPax * discount);
    return {
      perPerson: finalPerPax,
      total: finalPerPax * participants,
      hasDiscount: discount < 1,
    };
  }, [selectedDest, duration, boatClass, participants]);

  return (
    <div className="min-h-screen bg-[#EFE9DC] text-[#0F2A38] flex flex-col">
      <DemoHeader
        slug="kevin-transport-tour"
        brandName="Kevin Transport & Tour Kupang"
        subtitle="Sewa Mobil & Paket Wisata Kupang - Labuan Bajo"
        serviceTabLabel="Paket Wisata"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 rounded-full bg-[#0F2A38] text-[#EFE9DC] flex items-center justify-center">
            <Compass className="h-5 w-5" />
          </div>
        }
        headerClassName="border-[#D7CEBA] bg-[#EFE9DC]/95"
        titleClassName="font-playfair font-bold text-base sm:text-lg text-[#0F2A38]"
        subtitleClassName="text-[#335262]"
        activeTabClassName="bg-[#0F2A38] text-[#EFE9DC]"
        inactiveTabClassName="text-[#0F2A38] hover:bg-[#E3DAC6]"
        ctaClassName="bg-[#C85A32] text-white hover:bg-[#A84623]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <>
            <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#A2401E] mb-3">
                    <MapPin className="h-4 w-4" />
                    <span>Operasional Kupang dan Labuan Bajo</span>
                  </p>
                  <h1 className="font-playfair text-4xl sm:text-5xl font-bold leading-[1.1] text-balance break-words min-w-0">
                    Transportasi darat Pulau Timor dan wisata bahari Labuan Bajo dalam satu kendali.
                  </h1>
                  <p className="mt-4 text-base text-[#264352] leading-relaxed max-w-[65ch] text-pretty">
                    Dari penjemputan Bandara El Tari di Kupang hingga tur kapal di Taman Nasional
                    Komodo, jadwal perjalanan ditata rapi untuk tamu dinas maupun keluarga.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/demo/kevin-transport-tour/layanan"
                      className="inline-flex min-h-[44px] items-center rounded-full bg-[#C85A32] px-6 text-sm font-semibold text-white hover:bg-[#A84623] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Pilih Paket & Hitung Biaya
                    </Link>
                    <Link
                      href="/demo/kevin-transport-tour/kontak"
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[#0F2A38] px-6 text-sm font-semibold text-[#0F2A38] hover:bg-[#0F2A38] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Konsultasi Rute
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-3xl bg-[#0F2A38] text-[#EFE9DC] overflow-hidden shadow-lg ring-1 ring-inset ring-black/10">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={DEMO_IMAGES.kevinBajo}
                        alt="Pelabuhan dan perahu wisata Labuan Bajo NTT"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5 grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="font-playfair text-xl font-bold">2 Kota</div>
                        <div className="text-xs text-[#CBD5E1]">Kupang & Bajo</div>
                      </div>
                      <div>
                        <div className="font-playfair text-xl font-bold">Privat</div>
                        <div className="text-xs text-[#CBD5E1]">Grup & Dinas</div>
                      </div>
                      <div>
                        <div className="font-playfair text-xl font-bold">Terjadwal</div>
                        <div className="text-xs text-[#CBD5E1]">Jemput Bandara</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 border-t border-[#D7CEBA] pt-10">
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold mb-6">
                Sorotan Destinasi NTT
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TOUR_PKGS.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-2xl border border-[#D7CEBA] bg-white overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                      <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-semibold text-[#A2401E]">{pkg.duration}</div>
                      <h3 className="font-playfair text-lg font-bold mt-1">{pkg.title}</h3>
                      <p className="text-xs text-[#335262] mt-1">{pkg.route}</p>
                      <div className="mt-4 pt-3 border-t border-[#ECE4D4] flex items-center justify-between">
                        <span className="font-bold text-sm tabular-nums">
                          Mulai {formatIDR(pkg.pricePerPax)}
                        </span>
                        <Link
                          href="/demo/kevin-transport-tour/layanan"
                          className="text-xs font-bold text-[#C85A32] hover:underline"
                        >
                          Simulasi Biaya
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
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-playfair text-3xl sm:text-4xl font-bold">
                  Katalog Rute & Kalkulator Biaya Wisata
                </h1>
                <p className="text-sm text-[#335262] mt-1">
                  Saring paket wisata dan sesuaikan jumlah peserta untuk melihat perkiraan anggaran.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'Semua' },
                  { id: 'bajo', label: 'Labuan Bajo' },
                  { id: 'komodo', label: 'Komodo' },
                  { id: 'kupang', label: 'Kupang & Timor' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFilter(t.id as DestId)}
                    className={`min-h-[44px] rounded-full px-4 text-sm font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
                      filter === t.id
                        ? 'bg-[#0F2A38] text-[#EFE9DC]'
                        : 'border border-[#B9AE97] bg-white text-[#0F2A38]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visiblePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-2xl border border-[#D7CEBA] bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                      <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-semibold text-[#A2401E]">{pkg.duration}</div>
                      <h2 className="font-playfair text-xl font-bold mt-1">{pkg.title}</h2>
                      <p className="text-xs text-[#335262] mt-1">{pkg.route}</p>
                      <p className="text-sm text-[#264352] mt-3 leading-relaxed">{pkg.highlight}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-4 border-t border-[#ECE4D4] flex items-center justify-between">
                    <span className="font-bold tabular-nums">{formatIDR(pkg.pricePerPax)}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDest(pkg.dest);
                        setSubmitted(false);
                      }}
                      className="min-h-[44px] rounded-full bg-[#EFE9DC] px-4 text-xs font-bold text-[#0F2A38] hover:bg-[#C85A32] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Pilih Rute Ini
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-[#0F2A38] text-[#EFE9DC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold">
                  Estimator Anggaran Rombongan
                </h2>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'bajo', label: 'Labuan Bajo' },
                    { id: 'komodo', label: 'Pulau Komodo' },
                    { id: 'kupang', label: 'Kupang & Timor' },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDest(d.id as 'bajo' | 'komodo' | 'kupang');
                        setSubmitted(false);
                      }}
                      className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold border ${
                        selectedDest === d.id
                          ? 'bg-[#C85A32] border-[#C85A32] text-white'
                          : 'border-[#2E5468] bg-[#16384A] text-white'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#E5C9A8] mb-2">
                      <Calendar className="h-3.5 w-3.5" /> Durasi Paket
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['2D1N', '3D2N'] as const).map((dur) => (
                        <button
                          key={dur}
                          type="button"
                          onClick={() => setDuration(dur)}
                          className={`min-h-[44px] rounded-xl text-sm font-semibold border ${
                            duration === dur
                              ? 'bg-[#EFE9DC] text-[#0F2A38] border-[#EFE9DC]'
                              : 'border-[#2E5468] bg-[#16384A] text-white'
                          }`}
                        >
                          {dur === '2D1N' ? '2H 1M' : '3H 2M'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#E5C9A8] mb-2">
                      <Anchor className="h-3.5 w-3.5" /> Layanan
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'standard', label: 'Sharing' },
                        { id: 'private', label: 'Privat' },
                      ].map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setBoatClass(c.id as 'standard' | 'private')}
                          className={`min-h-[44px] rounded-xl text-sm font-semibold border ${
                            boatClass === c.id
                              ? 'bg-[#EFE9DC] text-[#0F2A38] border-[#EFE9DC]'
                              : 'border-[#2E5468] bg-[#16384A] text-white'
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#E5C9A8] mb-2">
                    <label htmlFor="kevin-pax" className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" /> Jumlah Peserta
                    </label>
                    <span className="tabular-nums text-white">{participants} Orang</span>
                  </div>
                  <input
                    id="kevin-pax"
                    type="range"
                    min={2}
                    max={20}
                    value={participants}
                    onChange={(e) => {
                      setParticipants(Number(e.target.value));
                      setSubmitted(false);
                    }}
                    className="w-full accent-[#C85A32] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#16384A] border border-[#2E5468] p-6 flex flex-col justify-between">
                <div className="space-y-3 text-sm">
                  <div className="text-xs font-semibold text-[#E5C9A8]">Ringkasan Estimasi</div>
                  <div className="flex justify-between border-b border-[#2E5468] pb-2">
                    <span className="text-[#CBD5E1]">Per orang</span>
                    <span className="font-semibold tabular-nums">{formatIDR(estimate.perPerson)}</span>
                  </div>
                  {estimate.hasDiscount && (
                    <div className="text-xs text-emerald-300">
                      Potongan grup aktif ({participants >= 10 ? '8%' : '5%'})
                    </div>
                  )}
                  <div className="pt-2">
                    <div className="text-xs text-[#CBD5E1]">Total ({participants} orang)</div>
                    <div className="font-playfair text-3xl font-bold mt-1 tabular-nums">
                      {formatIDR(estimate.total)}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  {submitted ? (
                    <div className="rounded-xl bg-emerald-950/70 border border-emerald-500/40 p-4 text-xs text-emerald-100 flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Estimasi untuk {participants} peserta tersimpan di halaman demo.</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      className="w-full min-h-[48px] rounded-xl bg-[#C85A32] font-semibold text-white hover:bg-[#D96A41] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Simpan Estimasi Perjalanan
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
              <h1 className="font-playfair text-3xl sm:text-4xl font-bold">
                Standar Layanan & Permintaan Itinerary
              </h1>
              <p className="text-sm text-[#264352] leading-relaxed max-w-[65ch]">
                Koordinasi lapangan di Kota Kupang maupun Labuan Bajo mencakup jadwal jemput
                bandara, daftar peserta kapal, dan pengaturan hotel.
              </p>
              <div className="rounded-2xl border border-[#D7CEBA] bg-white p-6 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" />
                  <span>Armada darat ber-AC dan mitra kapal berizin resmi Syahbandar.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-5 w-5 text-[#C85A32] shrink-0 mt-0.5" />
                  <span>Operasional Kota Kupang & Labuan Bajo, NTT.</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSaved(true);
              }}
              className="lg:col-span-6 rounded-2xl border border-[#D7CEBA] bg-white p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-playfair text-2xl font-bold">Konsultasi Rute Wisata</h2>
              <div>
                <label htmlFor="kevin-name" className="block text-xs font-semibold mb-1.5">
                  Nama Koordinator Rombongan
                </label>
                <input
                  id="kevin-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    setContactSaved(false);
                  }}
                  placeholder="Contoh: Ibu Sinta / Rombongan Kantor Kupang"
                  className="min-h-[44px] w-full rounded-lg border border-[#C6BBA5] px-3.5 text-base sm:text-sm"
                />
              </div>
              {contactSaved ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-700 p-4 text-sm text-emerald-950">
                  Permintaan jadwal atas nama <strong>{guestName}</strong> dicatat pada halaman demo.
                </div>
              ) : (
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-lg bg-[#0F2A38] text-sm font-semibold text-white hover:bg-[#C85A32] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Permintaan Rute
                </button>
              )}
            </form>
          </section>
        )}
      </main>

      <DemoFooter
        slug="kevin-transport-tour"
        brandName="Kevin Transport & Tour Kupang"
        address="Kota Kupang & Labuan Bajo, Nusa Tenggara Timur"
        mapsQuery="Kevin+Transport+Kupang+NTT"
        serviceTabLabel="Paket Wisata"
        footerClassName="border-[#D7CEBA] bg-[#E5DEC9] text-[#0F2A38]"
        linkClassName="text-[#A2401E] hover:text-[#0F2A38]"
        mutedClassName="text-[#335262]"
      />
    </div>
  );
}
