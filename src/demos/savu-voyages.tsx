'use client';

import { useMemo, useState } from 'react';
import { Compass, Users, Calendar, Anchor, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';

type DestId = 'all' | 'bajo' | 'sumba' | 'rote';

interface PackageItem {
  id: string;
  dest: Exclude<DestId, 'all'>;
  title: string;
  route: string;
  duration: string;
  pricePerPax: number;
  highlight: string;
}

const PACKAGES: PackageItem[] = [
  {
    id: 'komodo-phinisi',
    dest: 'bajo',
    title: 'Pelayaran Phinisi Taman Nasional Komodo',
    route: 'Labuan Bajo - Padar - Pink Beach - Manta Point',
    duration: '3 Hari 2 Malam',
    pricePerPax: 3450000,
    highlight: 'Kabin AC, makan 7x, dokumentasi drone & snorkel set',
  },
  {
    id: 'sumba-overland',
    dest: 'sumba',
    title: 'Ekspedisi Savana Sumba Timur & Barat',
    route: 'Waingapu - Bukit Wairinding - Weekuri - Ratenggaro',
    duration: '4 Hari 3 Malam',
    pricePerPax: 4100000,
    highlight: 'Unit 4x4 terawat, penginapan tepi pantai, pemandu lokal',
  },
  {
    id: 'rote-nemberala',
    dest: 'rote',
    title: 'Retret Laut Selatan Pulau Rote & Ndana',
    route: 'Pelabuhan Bolok - Pantai Nemberala - Mulut Seribu',
    duration: '3 Hari 2 Malam',
    pricePerPax: 2650000,
    highlight: 'Tiket kapal cepat PP, villa laut, tur perahu Mulut Seribu',
  },
];

function formatIDR(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SavuVoyagesDemo() {
  const [filter, setFilter] = useState<DestId>('all');
  const [participants, setParticipants] = useState(6);
  const [duration, setDuration] = useState<'3D2N' | '4D3N'>('3D2N');
  const [boatClass, setBoatClass] = useState<'standard' | 'phinisi'>('phinisi');
  const [selectedDest, setSelectedDest] = useState<'bajo' | 'sumba' | 'rote'>('bajo');
  const [submitted, setSubmitted] = useState(false);

  const visiblePackages = useMemo(() => {
    if (filter === 'all') return PACKAGES;
    return PACKAGES.filter((p) => p.dest === filter);
  }, [filter]);

  const estimate = useMemo(() => {
    const basePerPax =
      selectedDest === 'bajo' ? 2850000 : selectedDest === 'sumba' ? 3200000 : 2150000;
    const durationMultiplier = duration === '4D3N' ? 1.32 : 1;
    const classExtra = boatClass === 'phinisi' ? 750000 : 0;
    const perPerson = Math.round(basePerPax * durationMultiplier + classExtra);
    const groupDiscount = participants >= 10 ? 0.92 : participants >= 6 ? 0.95 : 1;
    const finalPerPerson = Math.round(perPerson * groupDiscount);
    return {
      perPerson: finalPerPerson,
      total: finalPerPerson * participants,
      hasDiscount: groupDiscount < 1,
    };
  }, [selectedDest, duration, boatClass, participants]);

  return (
    <div className="min-h-screen bg-[#EFE9DC] text-[#0F2A38] pb-24">
      {/* Header */}
      <header className="border-b border-[#D7CEBA] bg-[#EFE9DC]/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <svg aria-hidden="true" viewBox="0 0 36 36" className="h-9 w-9" fill="none">
              <circle cx="18" cy="18" r="16" stroke="#0F2A38" strokeWidth="2" />
              <path d="M9 22 C14 14, 22 14, 27 22" stroke="#C85A32" strokeWidth="2.5" />
              <polygon points="18,8 22,19 14,19" fill="#0F2A38" />
            </svg>
            <div>
              <span className="font-playfair text-lg font-bold tracking-tight block leading-none">
                Savu Voyages
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#335262]">
                Ekspedisi Timur Nusantara
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#destinasi" className="hover:text-[#C85A32] transition-colors">
              Rute Pilihan
            </a>
            <a href="#kalkulator" className="hover:text-[#C85A32] transition-colors">
              Kalkulator Trip
            </a>
            <a href="#standar" className="hover:text-[#C85A32] transition-colors">
              Standar Keselamatan
            </a>
          </nav>

          <a
            href="#kalkulator"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F2A38] px-5 text-sm font-semibold text-[#EFE9DC] hover:bg-[#C85A32] transition-colors"
          >
            Hitung Biaya Trip
          </a>
        </div>
      </header>

      {/* Hero Asimetris */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A2401E] mb-4">
              <Compass className="h-4 w-4" />
              <span>Labuan Bajo, Sumba & Pulau Rote</span>
            </p>
            <h1 className="font-playfair text-4xl sm:text-6xl font-bold leading-[1.08] tracking-tight text-[#0F2A38]">
              Menjelajahi garis pantai timur dengan rute privat dan transparan.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#264352] leading-relaxed max-w-xl">
              Kami merancang perjalanan laut dan darat untuk keluarga, komunitas, maupun
              rombongan kantor di Nusa Tenggara Timur tanpa biaya tersembunyi.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#kalkulator"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#C85A32] px-6 text-sm font-semibold text-white hover:bg-[#A84623] transition-colors"
              >
                Simulasi Harga Rombongan
              </a>
              <a
                href="#destinasi"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#0F2A38] px-6 text-sm font-semibold text-[#0F2A38] hover:bg-[#0F2A38] hover:text-white transition-colors"
              >
                Lihat Daftar Rute
              </a>
            </div>
          </div>

          {/* Kartu Ilustrasi Peta Laut */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#0F2A38] text-[#EFE9DC] p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#E5C9A8]">
                <span>Koridor Laut Savu</span>
                <span>08°50&apos;S 119°53&apos;E</span>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 320 190"
                className="w-full h-44 my-4"
                fill="none"
              >
                <path
                  d="M20 140 Q 90 95, 160 120 T 300 75"
                  stroke="#C85A32"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M15 160 C 80 145, 140 175, 220 150 C 260 138, 290 155, 310 148"
                  stroke="#3A6377"
                  strokeWidth="1.5"
                />
                <circle cx="48" cy="130" r="7" fill="#C85A32" />
                <text x="36" y="114" fill="#EFE9DC" fontSize="11" fontWeight="600">
                  Labuan Bajo
                </text>
                <circle cx="165" cy="118" r="7" fill="#EFE9DC" />
                <text x="148" y="102" fill="#EFE9DC" fontSize="11" fontWeight="600">
                  Sumba
                </text>
                <circle cx="272" cy="82" r="7" fill="#C85A32" />
                <text x="255" y="66" fill="#EFE9DC" fontSize="11" fontWeight="600">
                  Pulau Rote
                </text>
              </svg>
              <div className="grid grid-cols-3 gap-3 border-t border-[#234759] pt-4 text-center">
                <div>
                  <div className="text-xl font-bold font-playfair">14</div>
                  <div className="text-[11px] text-[#CBD5E1]">Armada Mitra</div>
                </div>
                <div>
                  <div className="text-xl font-bold font-playfair">100%</div>
                  <div className="text-[11px] text-[#CBD5E1]">Izin Syahbandar</div>
                </div>
                <div>
                  <div className="text-xl font-bold font-playfair">4.9/5</div>
                  <div className="text-[11px] text-[#CBD5E1]">Kepuasan Tamu</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Paket */}
      <section id="destinasi" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 border-t border-[#D7CEBA]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-playfair text-3xl font-bold">Rute Ekspedisi Terkurasi</h2>
            <p className="mt-1 text-sm text-[#335262]">
              Pilih wilayah tujuan untuk menyaring jadwal keberangkatan tersedia.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Semua Tujuan' },
              { id: 'bajo', label: 'Labuan Bajo' },
              { id: 'sumba', label: 'Sumba' },
              { id: 'rote', label: 'Pulau Rote' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as DestId)}
                className={`min-h-[44px] rounded-full px-4 text-sm font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#0F2A38] text-[#EFE9DC]'
                    : 'border border-[#B9AE97] bg-white/60 text-[#0F2A38] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visiblePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-[#D7CEBA] bg-white p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#A2401E] mb-2">
                  <span>{pkg.duration}</span>
                  <MapPin className="h-4 w-4" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-[#0F2A38]">{pkg.title}</h3>
                <p className="mt-2 text-xs font-medium text-[#335262]">{pkg.route}</p>
                <p className="mt-3 text-sm text-[#264352] leading-relaxed">{pkg.highlight}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#ECE4D4] flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#4B6675]">
                    Mulai dari
                  </div>
                  <div className="text-lg font-bold text-[#0F2A38] tabular-nums">
                    {formatIDR(pkg.pricePerPax)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDest(pkg.dest);
                    document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="min-h-[44px] rounded-full bg-[#EFE9DC] px-4 text-xs font-bold text-[#0F2A38] hover:bg-[#C85A32] hover:text-white transition-colors"
                >
                  Hitung Paket
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Kalkulator Trip Rombongan */}
      <section id="kalkulator" className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="rounded-3xl bg-[#0F2A38] text-[#EFE9DC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-playfair text-3xl font-bold">
                Kalkulator Estimasi Biaya Trip
              </h2>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Sesuaikan destinasi, jumlah peserta, dan kelas kapal untuk estimasi langsung.
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#E5C9A8] mb-2">
                1. Pilih Wilayah Destinasi
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'bajo', label: 'Labuan Bajo' },
                  { id: 'sumba', label: 'Sumba' },
                  { id: 'rote', label: 'Pulau Rote' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setSelectedDest(d.id as 'bajo' | 'sumba' | 'rote');
                      setSubmitted(false);
                    }}
                    className={`min-h-[44px] rounded-xl text-sm font-semibold border transition-colors ${
                      selectedDest === d.id
                        ? 'bg-[#C85A32] border-[#C85A32] text-white'
                        : 'border-[#2E5468] bg-[#16384A] text-[#EFE9DC] hover:bg-[#1E485E]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5C9A8] mb-2">
                  <Calendar className="h-3.5 w-3.5" /> 2. Durasi
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['3D2N', '4D3N'] as const).map((dur) => (
                    <button
                      key={dur}
                      type="button"
                      onClick={() => {
                        setDuration(dur);
                        setSubmitted(false);
                      }}
                      className={`min-h-[44px] rounded-xl text-sm font-semibold border ${
                        duration === dur
                          ? 'bg-[#EFE9DC] text-[#0F2A38] border-[#EFE9DC]'
                          : 'border-[#2E5468] bg-[#16384A] text-white'
                      }`}
                    >
                      {dur === '3D2N' ? '3H 2M' : '4H 3M'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5C9A8] mb-2">
                  <Anchor className="h-3.5 w-3.5" /> 3. Kelas Armada
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'standard', label: 'Standar AC' },
                    { id: 'phinisi', label: 'Phinisi Kabin' },
                  ].map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setBoatClass(c.id as 'standard' | 'phinisi');
                        setSubmitted(false);
                      }}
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
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="pax-range"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5C9A8]"
                >
                  <Users className="h-3.5 w-3.5" /> 4. Jumlah Peserta
                </label>
                <span className="text-base font-bold tabular-nums">{participants} Orang</span>
              </div>
              <input
                id="pax-range"
                type="range"
                min={2}
                max={20}
                value={participants}
                onChange={(e) => {
                  setParticipants(Number(e.target.value));
                  setSubmitted(false);
                }}
                className="w-full accent-[#C85A32] h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#CBD5E1] mt-1">
                <span>2 Orang</span>
                <span>Diskon grup mulai 6+ orang</span>
                <span>20 Orang</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#16384A] border border-[#2E5468] p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#E5C9A8]">
                Ringkasan Estimasi Biaya
              </div>
              <div className="mt-4 space-y-3 text-sm border-b border-[#2E5468] pb-4">
                <div className="flex justify-between">
                  <span className="text-[#CBD5E1]">Destinasi</span>
                  <span className="font-semibold uppercase">{selectedDest}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#CBD5E1]">Paket</span>
                  <span className="font-semibold">
                    {duration === '3D2N' ? '3 Hari 2 Malam' : '4 Hari 3 Malam'} ({boatClass})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#CBD5E1]">Biaya per orang</span>
                  <span className="font-semibold tabular-nums">
                    {formatIDR(estimate.perPerson)}
                  </span>
                </div>
                {estimate.hasDiscount && (
                  <div className="text-xs text-emerald-300 font-medium">
                    Potongan rombongan aktif ({participants >= 10 ? '8%' : '5%'})
                  </div>
                )}
              </div>

              <div className="mt-4">
                <div className="text-xs text-[#CBD5E1]">Total Estimasi ({participants} orang)</div>
                <div className="text-3xl font-playfair font-bold text-white mt-1 tabular-nums">
                  {formatIDR(estimate.total)}
                </div>
              </div>
            </div>

            <div className="mt-6">
              {submitted ? (
                <div className="rounded-xl bg-emerald-950/70 border border-emerald-500/40 p-4 text-sm text-emerald-100 flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Draft itinerary untuk {participants} peserta sudah tersimpan. Tim operasi
                    Labuan Bajo siap memeriksa ketersediaan tanggal Anda.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="w-full min-h-[48px] rounded-xl bg-[#C85A32] font-semibold text-white hover:bg-[#D96A41] transition-colors"
                >
                  Kunci Estimasi & Minta Jadwal
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Standar Operasional */}
      <section id="standar" className="mx-auto max-w-6xl px-4 sm:px-6 py-8 border-t border-[#D7CEBA]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Manifes Resmi Syahbandar',
              desc: 'Setiap pelayaran membawa izin berlayar aktif dan daftar penumpang terdaftar.',
            },
            {
              title: 'Kapten & Kru Lokal NTT',
              desc: 'Didampingi kru berpengalaman membaca arus Laut Sawu dan Selat Komodo.',
            },
            {
              title: 'Jadwal Fleksibel Cuaca',
              desc: 'Opsi penjadwalan ulang gratis apabila otoritas pelabuhan menunda pelayaran.',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#C85A32] shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-base">{item.title}</h3>
                <p className="text-sm text-[#335262] mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
