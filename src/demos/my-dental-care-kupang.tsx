'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, CheckCircle2, Clock, HeartPulse, Shield, Stethoscope } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

interface DoctorItem {
  id: string;
  name: string;
  specialty: string;
  days: ('Senin' | 'Rabu' | 'Sabtu')[];
  slots: string[];
}

const DOCTORS: DoctorItem[] = [
  {
    id: 'sp-ort',
    name: 'Tim Spesialis Ortodonti (Behel)',
    specialty: 'Ortodonti & Perapihan Gigi',
    days: ['Senin', 'Rabu', 'Sabtu'],
    slots: ['09.00', '11.00', '15.00', '17.30'],
  },
  {
    id: 'sp-kg',
    name: 'Tim Spesialis Konservasi Gigi',
    specialty: 'Perawatan Saluran Akar & Tambal Estetik',
    days: ['Senin', 'Rabu'],
    slots: ['09.30', '13.30', '16.00', '19.00'],
  },
  {
    id: 'sp-bm',
    name: 'Tim Spesialis Bedah Mulut',
    specialty: 'Operasi Gigi Bungsu & Impaksi',
    days: ['Rabu', 'Sabtu'],
    slots: ['10.00', '14.00', '16.30'],
  },
];

const SERVICES = [
  'Scaling & Pemeriksaan Lengkap + Kamera Intraoral',
  'Konsultasi Pemasangan Behel (Ortodonti)',
  'Perawatan Saluran Akar (Endodontik Mikroskop)',
  'Tindakan Gigi Bungsu Impaksi (Bedah Mulut)',
];

export function MyDentalCareKupangDemo({ page }: { page: DemoSubpage }) {
  const [selectedDay, setSelectedDay] = useState<'Semua' | 'Senin' | 'Rabu' | 'Sabtu'>('Semua');
  const [service, setService] = useState(SERVICES[0]);
  const [doctorId, setDoctorId] = useState(DOCTORS[0].id);
  const [slot, setSlot] = useState(DOCTORS[0].slots[0]);
  const [patientName, setPatientName] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);
  const [questionSent, setQuestionSent] = useState(false);

  const visibleDoctors = useMemo(() => {
    if (selectedDay === 'Semua') return DOCTORS;
    return DOCTORS.filter((d) => d.days.includes(selectedDay));
  }, [selectedDay]);

  const activeDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0],
    [doctorId]
  );

  return (
    <div className="min-h-screen bg-[#F3F9F7] text-[#0D4A42] flex flex-col">
      <DemoHeader
        slug="my-dental-care-kupang"
        brandName="My Dental Care Kupang"
        subtitle="Jl. Frans Seda, Fatululi, Kec. Oebobo, Kota Kupang"
        serviceTabLabel="Jadwal & Antrean"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 rounded-xl bg-[#0D4A42] text-white flex items-center justify-center">
            <HeartPulse className="h-5 w-5" />
          </div>
        }
        headerClassName="border-[#CFE5DF] bg-white/95"
        titleClassName="font-bold text-base text-[#0D4A42]"
        subtitleClassName="text-[#2B6860]"
        activeTabClassName="bg-[#0D4A42] text-white"
        inactiveTabClassName="text-[#0D4A42] hover:bg-teal-50"
        ctaClassName="bg-[#D95F43] text-white hover:bg-[#BF4B31]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#CFE5DF] px-3.5 py-1.5 text-xs font-semibold text-[#0D4A42] mb-4">
                  <Shield className="h-4 w-4 text-[#D95F43]" />
                  <span>Klinik Gigi Spesialis di Fatululi, Kupang</span>
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-balance break-words min-w-0">
                  Perawatan gigi terukur dengan dukungan dokter gigi spesialis di Kota Kupang.
                </h1>
                <p className="mt-4 text-base text-[#235750] leading-relaxed max-w-[65ch] text-pretty">
                  Konsep redesain My Dental Care Kupang menonjolkan transparansi jadwal poli
                  spesialis (Ortodonti, Konservasi Gigi, Bedah Mulut, Periodonsia) dan sistem
                  pendaftaran kunjungan online tanpa antre lama.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/demo/my-dental-care-kupang/layanan"
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#D95F43] px-5 text-sm font-semibold text-white hover:bg-[#BF4B31] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Cek Jadwal & Ambil Antrean
                  </Link>
                  <Link
                    href="/demo/my-dental-care-kupang/kontak"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#0D4A42] px-5 text-sm font-semibold text-[#0D4A42] hover:bg-[#0D4A42] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Lokasi & Jam Buka
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl ring-1 ring-inset ring-black/10 shadow-md">
                  <img
                    src={DEMO_IMAGES.dentalHero}
                    alt="Ruang perawatan klinik gigi modern dengan kursi pasien dan peralatan steril"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-white p-4 border border-[#CFE5DF] flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#D95F43] shrink-0" />
                    <span>Jadwal Terbuka Per Poli</span>
                  </div>
                  <div className="rounded-xl bg-white p-4 border border-[#CFE5DF] flex items-center gap-2.5">
                    <Stethoscope className="h-4 w-4 text-[#0D4A42] shrink-0" />
                    <span>Peralatan Rontgen & Lab</span>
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
                <div>
                  <h1 className="text-3xl font-bold">Jadwal Poli Spesialis & Reservasi</h1>
                  <p className="text-sm text-[#2B6860] mt-1">
                    Saring jadwal poli berdasarkan hari kunjungan Anda.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['Semua', 'Senin', 'Rabu', 'Sabtu'] as const).map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`min-h-[44px] rounded-xl px-4 text-sm font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
                        selectedDay === day
                          ? 'bg-[#0D4A42] text-white'
                          : 'bg-white border border-[#CFE5DF] text-[#0D4A42]'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {visibleDoctors.map((doc) => (
                  <div key={doc.id} className="rounded-2xl bg-white border border-[#CFE5DF] p-5">
                    <div className="text-xs font-semibold text-[#B54328]">{doc.specialty}</div>
                    <h2 className="text-lg font-bold mt-1">{doc.name}</h2>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {doc.days.map((d) => (
                        <span
                          key={d}
                          className="rounded-md bg-[#E6F2EF] px-2.5 py-1 text-xs font-medium"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDoctorId(doc.id);
                        setSlot(doc.slots[0]);
                        setConfirmedCode(null);
                      }}
                      className="mt-5 w-full min-h-[44px] rounded-xl border border-[#0D4A42] text-sm font-semibold text-[#0D4A42] hover:bg-[#0D4A42] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Pilih Poli Ini
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#CFE5DF] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#D95F43]">
                  <CalendarDays className="h-5 w-5" />
                  <span>Pemilih Slot Antrean Kunjungan</span>
                </div>
                <div>
                  <label htmlFor="mdc-service" className="block text-sm font-semibold mb-1.5">
                    Jenis Tindakan
                  </label>
                  <select
                    id="mdc-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setConfirmedCode(null);
                    }}
                    className="min-h-[44px] w-full rounded-xl border border-[#B5D6CD] bg-[#F8FCFB] px-3.5 text-base sm:text-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-semibold mb-2">
                    Jam Praktik ({activeDoctor.name})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeDoctor.slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          setSlot(s);
                          setConfirmedCode(null);
                        }}
                        className={`min-h-[44px] rounded-xl px-4 text-sm font-semibold border ${
                          slot === s
                            ? 'bg-[#0D4A42] text-white border-[#0D4A42]'
                            : 'bg-[#F3F9F7] text-[#0D4A42] border-[#B5D6CD]'
                        }`}
                      >
                        {s} WITA
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="mdc-patient" className="block text-sm font-semibold mb-1.5">
                    Nama Pasien
                  </label>
                  <input
                    id="mdc-patient"
                    type="text"
                    value={patientName}
                    onChange={(e) => {
                      setPatientName(e.target.value);
                      setConfirmedCode(null);
                    }}
                    placeholder="Masukkan nama lengkap pasien"
                    className="min-h-[44px] w-full rounded-xl border border-[#B5D6CD] px-3.5 text-base sm:text-sm"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.dentalCare}
                    alt="Pemeriksaan kesehatan gigi pasien oleh dokter gigi"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="rounded-2xl bg-[#F3F9F7] border border-[#CFE5DF] p-5 space-y-3 text-sm">
                  <div className="font-semibold">{service}</div>
                  <div className="text-xs text-[#2B6860]">{activeDoctor.name}</div>
                  <div className="text-lg font-extrabold text-[#D95F43]">Pukul {slot} WITA</div>
                  {confirmedCode ? (
                    <div className="rounded-xl bg-[#0D4A42] text-white p-4 text-xs space-y-1">
                      <div className="flex items-center gap-2 font-bold">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        <span>Kode Simulasi: {confirmedCode}</span>
                      </div>
                      <p className="text-teal-100">
                        Untuk {patientName || 'Pasien'}, jadwal pukul {slot} WITA dicatat pada demo.
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmedCode(`MDC-${slot.replace('.', '')}`)}
                      className="w-full min-h-[48px] rounded-xl bg-[#D95F43] font-semibold text-white hover:bg-[#BF4B31] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Terbitkan Nomor Antrean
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
              <h1 className="text-3xl sm:text-4xl font-bold">Lokasi Klinik & Info Kunjungan</h1>
              <p className="text-sm text-[#235750] leading-relaxed max-w-[65ch]">
                Terletak di koridor Jalan Frans Seda, Fatululi, Kota Kupang, agar mudah dijangkau
                oleh pasien keluarga dan pekerja kantor.
              </p>
              <div className="rounded-2xl bg-white border border-[#CFE5DF] p-6 space-y-2.5 text-sm">
                <div>
                  <strong>Alamat:</strong> Jl. Frans Seda, Fatululi, Kec. Oebobo, Kota Kupang
                </div>
                <div>
                  <strong>Layanan Tersedia:</strong> Ortodonti, Konservasi Gigi, Bedah Mulut, Periodonsia.
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setQuestionSent(true);
              }}
              className="lg:col-span-6 rounded-2xl bg-white border border-[#CFE5DF] p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-2xl font-bold">Tanya Jadwal Dokter Spesialis</h2>
              <div>
                <label htmlFor="mdc-q-name" className="block text-xs font-semibold mb-1.5">
                  Nama Pengirim
                </label>
                <input
                  id="mdc-q-name"
                  type="text"
                  required
                  placeholder="Nama lengkap Anda"
                  className="min-h-[44px] w-full rounded-xl border border-[#B5D6CD] px-3.5 text-base sm:text-sm"
                />
              </div>
              {questionSent ? (
                <div className="rounded-xl bg-[#0D4A42] text-white p-4 text-sm">
                  Pesan pertanyaan Anda telah dicatat pada halaman demo.
                </div>
              ) : (
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-xl bg-[#D95F43] font-semibold text-white hover:bg-[#BF4B31] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Pertanyaan
                </button>
              )}
            </form>
          </section>
        )}
      </main>

      <DemoFooter
        slug="my-dental-care-kupang"
        brandName="My Dental Care Kupang"
        address="Jl. Frans Seda, Fatululi, Kec. Oebobo, Kota Kupang, NTT"
        mapsQuery="My+Dental+Care+Kupang"
        serviceTabLabel="Jadwal & Antrean"
        footerClassName="border-[#CFE5DF] bg-white text-[#0D4A42]"
        linkClassName="text-[#B54328] hover:text-[#0D4A42]"
        mutedClassName="text-[#2B6860]"
      />
    </div>
  );
}
