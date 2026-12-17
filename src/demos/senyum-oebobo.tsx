'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, HeartPulse, Shield, Stethoscope } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

interface DoctorItem {
  id: string;
  name: string;
  specialty: string;
  days: ('Senin' | 'Rabu' | 'Sabtu')[];
  slots: string[];
}

const DOCTORS: DoctorItem[] = [
  {
    id: 'drg-nadia',
    name: 'drg. Nadia Lerrick, Sp.Ort',
    specialty: 'Ortodonti & Kawat Gigi',
    days: ['Senin', 'Rabu', 'Sabtu'],
    slots: ['09.00', '10.30', '14.00', '16.00'],
  },
  {
    id: 'drg-rendy',
    name: 'drg. Rendy Messakh',
    specialty: 'Konservasi Gigi & Scaling',
    days: ['Senin', 'Rabu'],
    slots: ['08.30', '11.00', '15.30', '18.30'],
  },
  {
    id: 'drg-clara',
    name: 'drg. Clara Taneo, Sp.BM',
    specialty: 'Bedah Mulut & Impaksi',
    days: ['Rabu', 'Sabtu'],
    slots: ['10.00', '13.30', '17.00'],
  },
];

const SERVICES = [
  'Scaling & Pembersihan Karang Gigi (Rp 300.000)',
  'Konsultasi & Pemasangan Behel (Mulai Rp 4.500.000)',
  'Penambalan Estetik Komposit (Rp 350.000)',
  'Pencabutan Gigi Bungsu Impaksi (Mulai Rp 1.250.000)',
];

export function SenyumOeboboDemo() {
  const [selectedDay, setSelectedDay] = useState<'Semua' | 'Senin' | 'Rabu' | 'Sabtu'>('Semua');
  const [service, setService] = useState(SERVICES[0]);
  const [doctorId, setDoctorId] = useState(DOCTORS[0].id);
  const [slot, setSlot] = useState(DOCTORS[0].slots[0]);
  const [patientName, setPatientName] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const visibleDoctors = useMemo(() => {
    if (selectedDay === 'Semua') return DOCTORS;
    return DOCTORS.filter((d) => d.days.includes(selectedDay));
  }, [selectedDay]);

  const activeDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0],
    [doctorId]
  );

  return (
    <div className="min-h-screen bg-[#F3F9F7] text-[#0D4A42] pb-24">
      {/* Navbar Lembut Medis */}
      <header className="bg-white border-b border-[#CFE5DF] sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-[#0D4A42] text-white flex items-center justify-center">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-base leading-tight">Klinik Gigi Senyum Oebobo</div>
              <div className="text-xs text-[#2B6860]">Jl. W.J. Lalamentik No. 48, Kota Kupang</div>
            </div>
          </div>

          <a
            href="#antrean"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#D95F43] px-4 text-sm font-semibold text-white hover:bg-[#BF4B31] transition-colors"
          >
            Ambil Nomor Antrean
          </a>
        </div>
      </header>

      {/* Hero Medis */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#CFE5DF] px-3.5 py-1.5 text-xs font-semibold text-[#0D4A42] mb-4">
              <Shield className="h-4 w-4 text-[#D95F43]" />
              <span>Sterilisasi Autoclave Standar Rumah Sakit</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Perawatan gigi yang tenang, terjadwal, dan tanpa tunggu berjam-jam.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#235750] leading-relaxed">
              Mulai dari pemeriksaan anak, scaling rutin, hingga behel dan bedah mulut oleh dokter
              gigi spesialis di jantung Kecamatan Oebobo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
              <div className="rounded-xl bg-white px-4 py-3 border border-[#CFE5DF] flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D95F43]" />
                <span>Senin - Sabtu: 08.30 - 20.30 WITA</span>
              </div>
              <div className="rounded-xl bg-white px-4 py-3 border border-[#CFE5DF] flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-[#0D4A42]" />
                <span>Pembayaran QRIS, Debit & Asuransi Rekanan</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#CFE5DF] shadow-md">
              <img
                src={DEMO_IMAGES.senyumHero}
                alt="Ruang perawatan modern Klinik Gigi Senyum Oebobo Kupang"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-3xl bg-[#0D4A42] text-white p-6 shadow-lg">
              <h2 className="text-base font-bold mb-3">Alur Kunjungan Tanpa Antre Lama</h2>
              <ol className="space-y-3 text-sm">
                {[
                  { n: '01', t: 'Pilih Layanan & Hari Praktik', d: 'Sesuaikan tindakan yang dibutuhkan.' },
                  { n: '02', t: 'Kunci Jam Dokter Spesialis', d: 'Lihat jam yang masih tersedia di bawah.' },
                  { n: '03', t: 'Datang 10 Menit Sebelumnya', d: 'Tunjukkan kode antrean di meja resepsionis.' },
                ].map((step) => (
                  <li key={step.n} className="flex items-start gap-3">
                    <span className="h-7 w-7 rounded-full bg-[#D95F43] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {step.n}
                    </span>
                    <div>
                      <div className="font-semibold">{step.t}</div>
                      <div className="text-xs text-teal-100">{step.d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Jadwal Dokter + Foto Tim */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8 border-t border-[#CFE5DF]">
        <div className="mb-8 rounded-2xl bg-white border border-[#CFE5DF] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-5 relative aspect-[16/10] w-full overflow-hidden">
            <img
              src={DEMO_IMAGES.senyumDoctor}
              alt="Tim dokter gigi dan resepsionis Klinik Gigi Senyum Oebobo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#B54328]">
              Tim Medis Berpengalaman
            </div>
            <h2 className="text-2xl font-bold mt-1">Ditangani Langsung Dokter Gigi & Spesialis</h2>
            <p className="text-sm text-[#2B6860] mt-2 leading-relaxed">
              Setiap pasien mendapatkan penjelasan kondisi foto rontgen maupun rencana biaya
              perawatan secara terbuka sebelum tindakan dimulai.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold">Jadwal Praktik Tim Dokter</h2>
            <p className="text-sm text-[#2B6860]">Saring dokter berdasarkan hari kunjungan Anda.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['Semua', 'Senin', 'Rabu', 'Sabtu'] as const).map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`min-h-[44px] rounded-xl px-4 text-sm font-semibold transition-colors ${
                  selectedDay === day
                    ? 'bg-[#0D4A42] text-white'
                    : 'bg-white border border-[#CFE5DF] text-[#0D4A42] hover:bg-teal-50'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleDoctors.map((doc) => (
            <div key={doc.id} className="rounded-2xl bg-white border border-[#CFE5DF] p-5 shadow-sm">
              <div className="text-xs font-semibold text-[#B54328] uppercase tracking-wider">
                {doc.specialty}
              </div>
              <h3 className="text-lg font-bold mt-1">{doc.name}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {doc.days.map((d) => (
                  <span
                    key={d}
                    className="rounded-md bg-[#E6F2EF] px-2.5 py-1 text-xs font-medium text-[#0D4A42]"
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
                  document.getElementById('antrean')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-5 w-full min-h-[44px] rounded-xl border border-[#0D4A42] text-sm font-semibold text-[#0D4A42] hover:bg-[#0D4A42] hover:text-white transition-colors"
              >
                Pilih Dokter Ini
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Pemilih Slot Antrean */}
      <section id="antrean" className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="rounded-3xl bg-white border border-[#CFE5DF] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#D95F43]">
              <CalendarDays className="h-5 w-5" />
              <span>RESERVASI SLOT ANTREAN ONLINE</span>
            </div>

            <div>
              <label htmlFor="dental-service" className="block text-sm font-semibold mb-1.5">
                1. Jenis Tindakan
              </label>
              <select
                id="dental-service"
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  setConfirmedCode(null);
                }}
                className="min-h-[44px] w-full rounded-xl border border-[#B5D6CD] bg-[#F8FCFB] px-3.5 text-sm"
              >
                {SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dental-doctor" className="block text-sm font-semibold mb-1.5">
                2. Dokter Pilihan
              </label>
              <select
                id="dental-doctor"
                value={doctorId}
                onChange={(e) => {
                  const found = DOCTORS.find((d) => d.id === e.target.value) ?? DOCTORS[0];
                  setDoctorId(found.id);
                  setSlot(found.slots[0]);
                  setConfirmedCode(null);
                }}
                className="min-h-[44px] w-full rounded-xl border border-[#B5D6CD] bg-[#F8FCFB] px-3.5 text-sm"
              >
                {DOCTORS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.specialty})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-semibold mb-2">3. Jam Tersedia ({activeDoctor.name})</span>
              <div className="flex flex-wrap gap-2">
                {activeDoctor.slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSlot(s);
                      setConfirmedCode(null);
                    }}
                    className={`min-h-[44px] rounded-xl px-4 text-sm font-semibold border transition-colors ${
                      slot === s
                        ? 'bg-[#0D4A42] text-white border-[#0D4A42]'
                        : 'bg-[#F3F9F7] text-[#0D4A42] border-[#B5D6CD] hover:bg-teal-100'
                    }`}
                  >
                    {s} WITA
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="patient-name" className="block text-sm font-semibold mb-1.5">
                4. Nama Pasien
              </label>
              <input
                id="patient-name"
                type="text"
                value={patientName}
                onChange={(e) => {
                  setPatientName(e.target.value);
                  setConfirmedCode(null);
                }}
                placeholder="Masukkan nama lengkap pasien"
                className="min-h-[44px] w-full rounded-xl border border-[#B5D6CD] px-3.5 text-sm"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#F3F9F7] border border-[#CFE5DF] p-6 flex flex-col justify-between">
            <div className="space-y-3 text-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2B6860]">
                Ringkasan Tiket Kunjungan
              </div>
              <div className="border-b border-[#CFE5DF] pb-3">
                <div className="text-xs text-[#2B6860]">Layanan</div>
                <div className="font-semibold mt-0.5">{service}</div>
              </div>
              <div className="border-b border-[#CFE5DF] pb-3">
                <div className="text-xs text-[#2B6860]">Dokter</div>
                <div className="font-semibold mt-0.5">{activeDoctor.name}</div>
              </div>
              <div>
                <div className="text-xs text-[#2B6860]">Waktu Pilihan</div>
                <div className="text-xl font-extrabold text-[#D95F43] mt-0.5">
                  Pukul {slot} WITA
                </div>
              </div>
            </div>

            <div className="mt-6">
              {confirmedCode ? (
                <div className="rounded-xl bg-[#0D4A42] text-white p-4 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                    <span>Nomor Antrean Diterbitkan: {confirmedCode}</span>
                  </div>
                  <p className="text-xs text-teal-100">
                    Atas nama {patientName || 'Tamu Walk-in'}, silakan hadir pukul {slot} WITA di
                    Klinik Gigi Senyum Oebobo.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmedCode(`SO-${slot.replace('.', '')}-14`)}
                  className="w-full min-h-[48px] rounded-xl bg-[#D95F43] font-semibold text-white hover:bg-[#BF4B31] transition-colors"
                >
                  Konfirmasi Slot Kunjungan
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
