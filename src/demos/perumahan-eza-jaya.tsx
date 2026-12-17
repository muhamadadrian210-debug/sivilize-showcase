'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calculator, Home, KeyRound, MapPin } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

interface HouseUnit {
  id: 'subsidi' | 'komersial36' | 'klaster60';
  name: string;
  cluster: string;
  specs: string;
  price: number;
  image: string;
}

const UNITS: HouseUnit[] = [
  {
    id: 'subsidi',
    name: 'Tipe 36 / 90 Hunian Subsidi',
    cluster: 'Area Kupang Barat & Maulafa',
    specs: '2 Kamar Tidur | 1 Kamar Mandi | Carport',
    price: 185000000,
    image: DEMO_IMAGES.ezaHouse2,
  },
  {
    id: 'komersial36',
    name: 'Tipe 45 / 105 Komersial',
    cluster: 'Klaster Penfui Timur',
    specs: '2 Kamar Tidur | 1 Kamar Mandi | Halaman Belakang',
    price: 465000000,
    image: DEMO_IMAGES.ezaHero,
  },
  {
    id: 'klaster60',
    name: 'Tipe 60 / 120 Sudut Taman',
    cluster: 'Klaster Utama Kota Kupang',
    specs: '3 Kamar Tidur | 2 Kamar Mandi | Teras Teduh',
    price: 685000000,
    image: DEMO_IMAGES.ezaHero,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function PerumahanEzaJayaDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const [filterUnit, setFilterUnit] = useState<'all' | HouseUnit['id']>('all');
  const [calcUnitId, setCalcUnitId] = useState<HouseUnit['id']>('komersial36');
  const [dpPercent, setDpPercent] = useState(15);
  const [tenorYears, setTenorYears] = useState(15);
  const [interestRate, setInterestRate] = useState(5.0);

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
    const r = interestRate / 100 / 12;
    const n = tenorYears * 12;
    const monthly =
      r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return { dpAmount, principal, monthly: Math.round(monthly) };
  }, [selectedUnit, dpPercent, tenorYears, interestRate]);

  const handleBookSurvey = () => {
    saveDraft('perumahan-eza-jaya', {
      itemTitle: `Survei & Pengajuan KPR: ${selectedUnit.name}`,
      details: `DP ${dpPercent}% (${formatIDR(kpr.dpAmount)}) · Tenor ${tenorYears} Tahun · Bunga ${interestRate}%`,
      estimatedTotal: `${formatIDR(kpr.monthly)} / bulan`,
      updatedAt: new Date().toISOString(),
    });
    router.push('/demo/perumahan-eza-jaya/kontak');
  };

  return (
    <div className="min-h-screen bg-[#F2F1EE] text-[#1B3B2B] flex flex-col">
      <DemoHeader
        slug="perumahan-eza-jaya"
        brandName="Perumahan Eza Jaya Kupang"
        subtitle="Hunian Keluarga Subsidi & Komersial Kupang"
        serviceTabLabel="Klaster & KPR"
        ctaLabel="Ajukan Survei"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 rounded-lg bg-[#1B3B2B] text-[#F2F1EE] flex items-center justify-center">
            <Home className="h-5 w-5" />
          </div>
        }
        headerClassName="border-[#DCD9D0] bg-[#F2F1EE]/95"
        titleClassName="font-syne font-bold text-base text-[#1B3B2B]"
        subtitleClassName="text-[#436152]"
        activeTabClassName="bg-[#1B3B2B] text-white"
        inactiveTabClassName="text-[#1B3B2B] hover:bg-stone-200"
        ctaClassName="bg-[#9E7630] text-white hover:bg-[#826024]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#7F5D21] mb-3">
                  <KeyRound className="h-4 w-4" />
                  <span>KPR Subsidi FLPP & Komersial Kota Kupang</span>
                </div>
                <h1 className="font-syne text-4xl sm:text-5xl font-bold leading-[1.1] text-balance break-words min-w-0">
                  Rumah keluarga terjangkau dengan akses mudah di Kota Kupang.
                </h1>
                <p className="mt-4 text-base text-[#355344] leading-relaxed max-w-[65ch] text-pretty">
                  Perumahan Eza Jaya Kupang menyediakan hunian keluarga dengan legalitas SHM siap
                  proses KPR melalui perbankan rekanan seperti BTN maupun Bank NTT.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/demo/perumahan-eza-jaya/layanan"
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-[#1B3B2B] px-5 text-sm font-semibold text-white hover:bg-[#9E7630] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Buka Pilihan Tipe & Hitung KPR
                  </Link>
                  <Link
                    href="/demo/perumahan-eza-jaya/kontak"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[#1B3B2B] px-5 text-sm font-semibold text-[#1B3B2B] hover:bg-stone-200 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Syarat Berkas KPR
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10 shadow-md">
                  <img
                    src={DEMO_IMAGES.ezaHero}
                    alt="Tampak depan rumah tinggal klaster modern Perumahan Eza Jaya Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-[#1B3B2B] text-[#F2F1EE] p-5 grid grid-cols-3 gap-3 text-center text-xs">
                  <div>
                    <div className="text-[#D4B475]">Sertifikat</div>
                    <div className="font-bold text-sm mt-0.5">SHM Pecah</div>
                  </div>
                  <div>
                    <div className="text-[#D4B475]">Skema Bayar</div>
                    <div className="font-bold text-sm mt-0.5">KPR & Tunai</div>
                  </div>
                  <div>
                    <div className="text-[#D4B475]">Lingkungan</div>
                    <div className="font-bold text-sm mt-0.5">Jalan Cor</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="font-syne text-3xl font-bold">Pilihan Tipe Rumah & Kalkulator KPR</h1>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Semua Tipe' },
                    { id: 'subsidi', label: 'Subsidi 36' },
                    { id: 'komersial36', label: 'Tipe 45' },
                    { id: 'klaster60', label: 'Tipe 60' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setFilterUnit(b.id as 'all' | HouseUnit['id'])}
                      className={`min-h-[44px] rounded-lg px-4 text-sm font-semibold border active:scale-[0.96] transition-transform duration-150 ease-out ${
                        filterUnit === b.id
                          ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                          : 'bg-white text-[#1B3B2B] border-[#C9C4B8]'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {visibleUnits.map((unit) => (
                  <div
                    key={unit.id}
                    className="rounded-2xl bg-white border border-[#DCD9D0] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                        <img src={unit.image} alt={unit.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7F5D21]">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{unit.cluster}</span>
                        </div>
                        <h2 className="font-syne text-lg font-bold mt-1.5">{unit.name}</h2>
                        <p className="text-xs text-[#355344] mt-2">{unit.specs}</p>
                      </div>
                    </div>
                    <div className="p-5 pt-4 border-t border-[#EAE7DF] flex items-center justify-between">
                      <span className="font-bold text-base tabular-nums">{formatIDR(unit.price)}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setCalcUnitId(unit.id);
                          setInterestRate(unit.id === 'subsidi' ? 5.0 : 7.25);
                          document.getElementById('kpr-calc')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="min-h-[44px] rounded-lg bg-[#F2F1EE] px-3.5 text-xs font-bold hover:bg-[#9E7630] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Hitung KPR
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="kpr-calc"
              className="rounded-3xl bg-white border border-[#DCD9D0] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#7F5D21]">
                  <Calculator className="h-5 w-5" />
                  <span>Kalkulator Angsuran KPR</span>
                </div>

                <div>
                  <label htmlFor="eza-unit" className="block text-sm font-semibold mb-1.5">
                    Pilih Unit
                  </label>
                  <select
                    id="eza-unit"
                    value={calcUnitId}
                    onChange={(e) => setCalcUnitId(e.target.value as HouseUnit['id'])}
                    className="min-h-[44px] w-full rounded-lg border border-[#C9C4B8] bg-[#F8F7F4] px-3.5 text-base sm:text-sm"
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
                    <label htmlFor="eza-dp" className="font-semibold">
                      Uang Muka (DP)
                    </label>
                    <span className="font-mono font-bold tabular-nums">
                      {dpPercent}% ({formatIDR(kpr.dpAmount)})
                    </span>
                  </div>
                  <input
                    id="eza-dp"
                    type="range"
                    min={5}
                    max={40}
                    step={5}
                    value={dpPercent}
                    onChange={(e) => setDpPercent(Number(e.target.value))}
                    className="w-full accent-[#1B3B2B] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-sm font-semibold mb-1.5">Tenor</span>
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
                    <label htmlFor="eza-rate" className="block text-sm font-semibold mb-1.5">
                      Suku Bunga
                    </label>
                    <select
                      id="eza-rate"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="min-h-[44px] w-full rounded-lg border border-[#C9C4B8] bg-[#F8F7F4] px-3 text-base sm:text-sm"
                    >
                      <option value={5.0}>5,00% (KPR Subsidi FLPP)</option>
                      <option value={7.25}>7,25% (Komersial Fixed)</option>
                      <option value={9.0}>9,00% (Estimasi Floating)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#1B3B2B] text-[#F2F1EE] p-6 flex flex-col justify-between">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-[#315442] pb-2">
                    <span>Pokok Pinjaman</span>
                    <span className="font-mono font-semibold tabular-nums">
                      {formatIDR(kpr.principal)}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-[#C7D6CD]">Perkiraan Cicilan / Bulan</div>
                    <div className="font-syne text-3xl font-bold text-[#E6C98F] mt-1 tabular-nums">
                      {formatIDR(kpr.monthly)}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleBookSurvey}
                    className="w-full min-h-[48px] rounded-xl bg-[#9E7630] font-bold text-white hover:bg-[#B2873B] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Ajukan Survei Unit Ini
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug="perumahan-eza-jaya"
            brandName="Perumahan Eza Jaya Kupang"
            prefix="EZA"
            theme="light"
            accentBgClass="bg-[#1B3B2B] hover:bg-[#9E7630]"
            headingFontClass="font-syne"
            address="Kota Kupang, Nusa Tenggara Timur"
            hours="Setiap Hari, 08.30 - 17.00 WITA"
            mapsQuery="Perumahan+Eza+Jaya+Kupang"
            pageTitle="Lokasi Proyek & Pendaftaran Survei KPR"
            pageIntro="Jadwalkan kunjungan ke rumah contoh dan konsultasikan kelengkapan berkas KPR subsidi maupun komersial."
            formTitle="Formulir Survei & Pengajuan Unit"
            nameLabel="Nama Lengkap Calon Pembeli"
            namePlaceholder="Masukkan nama lengkap sesuai KTP"
            dateLabel="Tanggal Rencana Survei Lokasi"
            notesPlaceholder="Informasi pekerjaan (ASN / Swasta / Wirausaha) atau bank pilihan"
            submitLabel="Konfirmasi Jadwal Survei"
            defaultSummary="Survei Unit Perumahan Eza Jaya Kupang"
            defaultTotal="Mulai Rp 185.000.000 (Subsidi)"
            highlights={[
              'Syarat KPR: Fotokopi KTP, KK, NPWP, slip gaji 3 bulan terakhir, dan rekening koran.',
              'Pendampingan pemberkasan ke BTN dan Bank NTT hingga akad kredit.',
            ]}
          />
        )}
      </main>

      <DemoFooter
        slug="perumahan-eza-jaya"
        brandName="Perumahan Eza Jaya Kupang"
        address="Kota Kupang, Nusa Tenggara Timur"
        hours="Setiap Hari, 08.30 - 17.00 WITA"
        mapsQuery="Perumahan+Eza+Jaya+Kupang"
        serviceTabLabel="Klaster & KPR"
        footerClassName="border-[#DCD9D0] bg-[#E7E4DC] text-[#1B3B2B]"
        linkClassName="text-[#7F5D21] hover:text-[#1B3B2B]"
        mutedClassName="text-[#355344]"
      />
    </div>
  );
}
