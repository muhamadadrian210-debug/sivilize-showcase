'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartPulse,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'my-dental-care-kupang';

const DOCTORS = [
  {
    id: 'ortodonti',
    name: 'drg. Maya Lerrick, Sp.Ort',
    specialty: 'Ortodonti (Behel & Penjajaran Gigi)',
    schedule: 'Senin, Rabu, Jumat (14.00 - 20.00 WITA)',
    notes: 'Penanganan pemasangan behel metal, self-ligating, serta perapian susunan rahang anak dan dewasa.',
  },
  {
    id: 'bedah-mulut',
    name: 'drg. Hendra Tallo, Sp.BM',
    specialty: 'Bedah Mulut & Pencabutan Gigi Bungsu',
    schedule: 'Selasa, Kamis, Sabtu (10.00 - 16.00 WITA)',
    notes: 'Tindakan odontektomi gigi impaksi dengan bius lokal nyaman, pencabutan kompleks, dan perawatan implan.',
  },
  {
    id: 'konservasi',
    name: 'drg. Clarissa Ndoen, Sp.KG',
    specialty: 'Konservasi Gigi & Perawatan Saluran Akar',
    schedule: 'Senin - Sabtu (09.00 - 17.00 WITA)',
    notes: 'Tambal gigi estetik sewarna gigi, perawatan saraf endodontik tanpa nyeri berulang, serta veneer.',
  },
];

const TREATMENTS = [
  {
    title: 'Ortodonti & Perapian Rahang',
    desc: 'Konsultasi rencana kawat gigi konvensional maupun self-ligating dengan cetakan dan rontgen terukur.',
  },
  {
    title: 'Bedah Mulut & Odontektomi',
    desc: 'Pengangkatan gigi bungsu miring atau tertanam oleh dokter gigi spesialis bedah mulut bersertifikat.',
  },
  {
    title: 'Konservasi & Saluran Akar',
    desc: 'Mempertahankan gigi asli berlubang dalam agar tidak perlu dicabut melalui terapi endodontik modern.',
  },
  {
    title: 'Pencegahan & Perawatan Anak',
    desc: 'Scaling karang gigi ultrasonik serta ruang pemeriksaan ramah anak tanpa bunyi instrumen mendadak.',
  },
];

const VISIT_FLOW = [
  { step: '01', title: 'Pilih Dokter & Jam Hadir', desc: 'Kunci slot konsultasi online agar terhindar dari antrean panjang di ruang tunggu.' },
  { step: '02', title: 'Foto Kamera Intraoral HD', desc: 'Pasien melihat langsung kondisi tiap gigi di layar monitor sebelum tindakan apa pun disepakati.' },
  { step: '03', title: 'Persetujuan Biaya Transparan', desc: 'Dokter menjelaskan rincian estimasi tindakan dan pilihan perawatan yang sesuai anggaran pasien.' },
  { step: '04', title: 'Perawatan Instrumen Steril', desc: 'Seluruh alat dibuka langsung dari kemasan vakum Autoclave Class B di hadapan pasien.' },
];

const PATIENT_NOTES = [
  {
    segment: 'Pasien Operasi Gigi Bungsu (Sp.BM)',
    quote: 'Penjelasannya tenang sebelum dibius, proses pencabutan gigi miring berlangsung jauh lebih singkat dari yang saya bayangkan.',
    author: 'Pasien Dewasa, Kelapa Lima Kupang',
  },
  {
    segment: 'Keluarga Pemeriksaan Gigi Anak',
    quote: 'Anak saya biasanya menangis di klinik, di sini dokternya sabar mengenalkan alat dulu sampai anaknya mau membuka mulut sendiri.',
    author: 'Orang Tua Pasien, Fatululi Kupang',
  },
];

const SLOTS = ['09:00 WITA', '11:30 WITA', '15:00 WITA', '18:30 WITA'];

const TREATMENT_FEES = [
  { name: 'Konsultasi & Pemeriksaan Kamera Intraoral', est: 'Rp 150.000', dur: '20 Menit' },
  { name: 'Scaling Karang Gigi Ultrasonik Lengkap + Polish', est: 'Rp 350.000', dur: '40 Menit' },
  { name: 'Penambalan Gigi Estetik Komposit (Per Gigi)', est: 'Mulai Rp 300.000', dur: '35 Menit' },
  { name: 'Perawatan Saluran Akar Endodontik', est: 'Mulai Rp 950.000', dur: '2-3 Kunjungan' },
  { name: 'Pencabutan Gigi Bungsu / Odontektomi Sp.BM', est: 'Mulai Rp 1.800.000', dur: '60 Menit' },
  { name: 'Pemasangan Behel Konvensional / Self-Ligating', est: 'Mulai Rp 6.500.000', dur: 'Kontrol Bulanan' },
];

const DENTAL_FAQ = [
  {
    q: 'Apakah pasien harus mendaftar terlebih dahulu sebelum datang ke Jl. Frans Seda?',
    a: 'Sangat disarankan mendaftar jadwal dokter melalui situs ini agar waktu tunggu di klinik tidak lama dan slot pemeriksaan spesialis sudah dikunci.',
  },
  {
    q: 'Bagaimana prosedur sterilisasi alat di My Dental Care Kupang?',
    a: 'Setiap instrumen medis dicuci dalam bak ultrasonik lalu disterilkan memakai Autoclave Kelas B vakum dan dikemas rapat sekali buka di hadapan pasien.',
  },
  {
    q: 'Apakah anak-anak takut dokter gigi bisa ditangani dengan nyaman?',
    a: 'Ruang pemeriksaan didesain tenang, dokter memperkenalkan alat secara bertahap tanpa suara mendadak, dan orang tua diperbolehkan mendampingi di kursi samping.',
  },
];

export function MyDentalCareKupangDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [specFilter, setSpecFilter] = useState<'Semua' | 'ortodonti' | 'bedah-mulut' | 'konservasi'>('Semua');
  const [selectedDoctorId, setSelectedDoctorId] = useState('ortodonti');
  const [selectedSlot, setSelectedSlot] = useState('15:00 WITA');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleDoctors =
    specFilter === 'Semua' ? DOCTORS : DOCTORS.filter((d) => d.id === specFilter);
  const activeDoctor = DOCTORS.find((d) => d.id === selectedDoctorId) ?? DOCTORS[0];

  const handleBookSlot = () => {
    saveDraft(SLUG, {
      itemTitle: `Jadwal Konsultasi: ${activeDoctor.name}`,
      details: `${activeDoctor.specialty} | Jam pilih: ${selectedSlot}`,
      estimatedTotal: 'Biaya tindakan sesuai pemeriksaan dokter',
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
    <div className="min-h-screen bg-[#F3F9F7] text-[#0D4A42]">
      {/* Nordic Clean Clinical Header */}
      <header className="sticky top-0 z-40 border-b border-[#0D4A42]/15 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={40} />
            <span className="hidden md:inline text-xs font-medium text-slate-600 border-l border-slate-300 pl-3">
              Klinik Gigi Spesialis Fatululi, Kota Kupang
            </span>
          </Link>

          <nav aria-label="Navigasi My Dental Care" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#0D4A42] text-white'
                      : 'text-[#0D4A42] hover:bg-[#E4F2EE]'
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
            {/* Section 1: Calm Nordic Clinical Hero Stage + Inset Hours Card */}
            <section className="relative overflow-hidden bg-[#0D4A42] text-white">
              <img
                src={DEMO_IMAGES.dentalHero}
                alt="Ruang Perawatan My Dental Care Kupang"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D4A42] via-[#0D4A42]/92 to-[#0D4A42]/55" />

              <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-100">
                    <MapPin className="h-3.5 w-3.5 text-[#F4A28C]" />
                    <span>Jl. Frans Seda (sebelah Ja&apos;o Caffe), Fatululi, Kota Kupang</span>
                  </div>
                  <h1 className="text-4xl font-bold leading-tight sm:text-5xl text-balance">
                    Klinik gigi spesialis modern dengan standar sterilisasi rumah sakit di Kupang.
                  </h1>
                  <p className="text-base leading-relaxed text-emerald-50/90 max-w-[56ch]">
                    Didukung dokter gigi spesialis ortodonti, bedah mulut, dan konservasi yang
                    berkomitmen menjelaskan kondisi serta perkiraan biaya sebelum perawatan dimulai.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#D95F43] px-6 text-sm font-bold text-white hover:bg-[#BD4C32] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Pilih Dokter &amp; Jam Praktik</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[48px] items-center rounded-xl border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white hover:border-white"
                    >
                      Daftar Estimasi Biaya
                    </Link>
                  </div>
                </div>

                {/* Inset Clinic Info Panel */}
                <div className="lg:col-span-5 rounded-2xl bg-white text-[#0D4A42] p-6 space-y-4">
                  <div className="text-xs font-bold text-[#D95F43]">Jadwal Layanan Praktik</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span className="font-semibold">Senin - Jumat</span>
                      <span className="font-mono font-bold tabular-nums">09.00 - 20.00 WITA</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span className="font-semibold">Sabtu</span>
                      <span className="font-mono font-bold tabular-nums">09.00 - 17.00 WITA</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Pemegang antrean online memperoleh prioritas masuk ruang tindakan tanpa menunggu lama.
                  </p>
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#0D4A42] text-xs font-bold text-white hover:bg-[#093630]"
                  >
                    Daftar Antrean Kunjungan
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 2: Profil Klinik & Standar Sterilisasi */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.dentalCare}
                  alt="Konsultasi Dokter Gigi Spesialis My Dental Care Kupang"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs font-bold text-[#D95F43]">Tentang My Dental Care Kupang</div>
                <h2 className="text-3xl font-bold text-[#0D4A42]">
                  Menghapus rasa cemas ke dokter gigi lewat ruang tenang dan instrumen vakum steril.
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Seluruh alat medis kami melewati pencucian ultrasonik serta sterilisasi Autoclave Kelas B
                  dalam kemasan individu sekali buka. Pemeriksaan diawali pengambilan gambar kamera intraoral
                  sehingga pasien dapat melihat sendiri kondisi giginya dengan jernih.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold">
                  <div className="flex items-center gap-2 rounded-xl bg-white border border-[#0D4A42]/15 p-3">
                    <CheckCircle2 className="h-4 w-4 text-[#D95F43] shrink-0" />
                    <span>Sterilisasi Autoclave Class B Vakum</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white border border-[#0D4A42]/15 p-3">
                    <CheckCircle2 className="h-4 w-4 text-[#D95F43] shrink-0" />
                    <span>Rencana biaya terbuka sebelum tindakan</span>
                  </div>
                </div>
                <div className="pt-1">
                  <Link
                    href={`/demo/${SLUG}/tentang`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0D4A42] hover:text-[#D95F43] underline underline-offset-4"
                  >
                    <span>Lihat Visi, Misi &amp; Fasilitas Klinik</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 3: 4 Divisi Layanan Gigi */}
            <section className="border-y border-[#0D4A42]/15 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-8">
                <div>
                  <div className="text-xs font-bold text-[#D95F43]">Bidang Perawatan</div>
                  <h2 className="text-3xl font-bold mt-1">Empat Layanan Gigi Terpadu</h2>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {TREATMENTS.map((t) => (
                    <article key={t.title} className="rounded-2xl border border-[#0D4A42]/15 bg-[#F3F9F7] p-5 space-y-2.5">
                      <ShieldCheck className="h-5 w-5 text-[#D95F43]" />
                      <h3 className="text-base font-bold">{t.title}</h3>
                      <p className="text-xs leading-relaxed text-slate-700">{t.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 4: Tim 3 Dokter Gigi Spesialis */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#D95F43]">Tenaga Medis</div>
                  <h2 className="text-3xl font-bold">Dokter Gigi Spesialis Kami</h2>
                </div>
                <Link href={`/demo/${SLUG}/layanan`} className="text-xs font-bold text-[#D95F43] underline underline-offset-4">
                  Filter Jadwal &amp; Pilih Jam &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {DOCTORS.map((doc) => (
                  <article key={doc.id} className="rounded-2xl border border-[#0D4A42]/15 bg-white p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-xs font-bold text-[#D95F43]">{doc.specialty}</div>
                      <h3 className="text-xl font-bold mt-1">{doc.name}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-700">{doc.notes}</p>
                    </div>
                    <div className="border-t border-[#0D4A42]/15 pt-3 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#0D4A42]">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{doc.schedule}</span>
                      </div>
                      <Link
                        href={`/demo/${SLUG}/layanan`}
                        onClick={() => setSelectedDoctorId(doc.id)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#0D4A42] text-xs font-bold text-white hover:bg-[#D95F43] active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Booking Jadwal Dokter
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 5 & 6: Alur Kunjungan & Ulasan Pasien */}
            <section className="border-t border-[#0D4A42]/15 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-12">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Prosedur Kunjungan Pasien yang Nyaman</h2>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {VISIT_FLOW.map((v) => (
                      <div key={v.step} className="rounded-2xl bg-[#F3F9F7] border border-[#0D4A42]/15 p-5 space-y-2">
                        <div className="font-mono text-xs font-bold text-[#D95F43]">Langkah {v.step}</div>
                        <h3 className="text-base font-bold">{v.title}</h3>
                        <p className="text-xs leading-relaxed text-slate-700">{v.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {PATIENT_NOTES.map((pn) => (
                    <blockquote key={pn.segment} className="rounded-2xl border border-[#0D4A42]/15 bg-[#F3F9F7] p-6 space-y-3">
                      <div className="text-xs font-bold text-[#D95F43]">{pn.segment}</div>
                      <p className="text-sm leading-relaxed text-slate-800">&ldquo;{pn.quote}&rdquo;</p>
                      <footer className="text-xs text-slate-600 border-t border-[#0D4A42]/10 pt-2">{pn.author}</footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 7: Final CTA Band */}
            <section className="bg-[#0D4A42] text-white">
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-bold">
                    Kunci jadwal dokter spesialis Anda hari ini tanpa mengantre di tempat.
                  </h2>
                  <p className="text-sm text-emerald-100/85">
                    Pilih jam kunjungan yang paling sesuai dengan waktu luang Anda di Fatululi, Kupang.
                  </p>
                </div>
                <Link
                  href={`/demo/${SLUG}/layanan`}
                  className="inline-flex min-h-[48px] shrink-0 items-center rounded-xl bg-[#D95F43] px-6 text-sm font-bold text-white hover:bg-[#BD4C32]"
                >
                  Pilih Dokter &amp; Slot Jam
                </Link>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center border-b border-[#0D4A42]/15 pb-10">
              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs font-bold text-[#D95F43]">Profil Klinik Gigi</div>
                <h1 className="text-3xl font-bold sm:text-4xl">
                  Standar Keselamatan &amp; Sterilisasi Klinik Gigi Modern
                </h1>
                <p className="text-base leading-relaxed text-slate-700">
                  Berlokasi strategis di Jalan Frans Seda, Fatululi, klinik kami memisahkan ruang
                  sterilisasi instrumen, ruang tindakan bedah mulut, serta area pemeriksaan anak agar
                  pasien merasa nyaman sebelum duduk di kursi perawatan.
                </p>
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#0D4A42]/15 bg-white p-4 space-y-1">
                    <ShieldCheck className="h-5 w-5 text-[#D95F43]" />
                    <div className="font-bold text-sm">Autoclave Class B Vakum</div>
                    <p className="text-xs text-slate-600">
                      Menjamin alat berlubang maupun handpiece benar-benar bebas bakteri dan virus antar pasien.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#0D4A42]/15 bg-white p-4 space-y-1">
                    <HeartPulse className="h-5 w-5 text-[#D95F43]" />
                    <div className="font-bold text-sm">Kamera Intraoral HD</div>
                    <p className="text-xs text-slate-600">
                      Pasien melihat langsung kondisi giginya di layar monitor sebelum tindakan apa pun disepakati.
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.dentalCare}
                  alt="Konsultasi Dokter Gigi Spesialis My Dental Care Kupang"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#0D4A42]/15 bg-white p-6 space-y-2">
                <h2 className="text-xl font-bold">Visi Klinik</h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Menjadi pusat layanan kesehatan gigi keluarga terdepan di Kota Kupang dengan kualitas
                  dokter spesialis yang setara standar klinik besar nasional.
                </p>
              </div>
              <div className="rounded-2xl border border-[#0D4A42]/15 bg-white p-6 space-y-2">
                <h2 className="text-xl font-bold">Misi Pelayanan Medis</h2>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                  <li>Menegakkan sterilisasi instrumen vakum kelas B pada setiap pergantian pasien.</li>
                  <li>Memberikan edukasi visual kamera intraoral dan transparansi rincian biaya tindakan.</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 border-b border-[#0D4A42]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold sm:text-4xl">
                  Jadwal Dokter Spesialis &amp; Pilih Jam Kunjungan
                </h1>
                <p className="mt-1 text-sm text-slate-700">
                  Saring bidang spesialisasi, pilih dokter, lalu kunci jam konsultasi yang tersedia.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'Semua', label: 'Semua Dokter' },
                    { key: 'ortodonti', label: 'Behel / Ortodonti' },
                    { key: 'bedah-mulut', label: 'Bedah Mulut' },
                    { key: 'konservasi', label: 'Tambal & Saraf' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSpecFilter(item.key)}
                    className={`min-h-[44px] rounded-xl px-4 text-xs font-bold border ${
                      specFilter === item.key
                        ? 'border-[#0D4A42] bg-[#0D4A42] text-white'
                        : 'border-[#0D4A42]/20 bg-white text-[#0D4A42]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-4">
                {visibleDoctors.map((doc) => {
                  const active = doc.id === activeDoctor.id;
                  return (
                    <article
                      key={doc.id}
                      className={`rounded-2xl border bg-white p-5 space-y-3 ${
                        active ? 'border-2 border-[#D95F43]' : 'border-[#0D4A42]/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#D95F43]">{doc.specialty}</span>
                        <span className="text-xs font-medium text-slate-600">{doc.schedule}</span>
                      </div>
                      <h2 className="text-xl font-bold">{doc.name}</h2>
                      <p className="text-sm leading-relaxed text-slate-700">{doc.notes}</p>
                      <button
                        type="button"
                        onClick={() => setSelectedDoctorId(doc.id)}
                        className={`min-h-[44px] rounded-xl px-5 text-xs font-bold active:scale-[0.96] transition-transform duration-150 ease-out ${
                          active
                            ? 'bg-[#D95F43] text-white'
                            : 'bg-[#0D4A42] text-white hover:bg-[#D95F43]'
                        }`}
                      >
                        {active ? 'Dokter Terpilih' : 'Pilih Dokter Ini'}
                      </button>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#0D4A42]/20 bg-white p-6 space-y-5">
                <div className="border-b border-[#0D4A42]/15 pb-3">
                  <div className="text-xs font-bold text-[#D95F43]">Pengunci Antrean Klinik</div>
                  <h2 className="text-xl font-bold mt-0.5">{activeDoctor.name}</h2>
                  <p className="text-xs text-slate-600 mt-1">{activeDoctor.schedule}</p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">Pilih Slot Jam Kunjungan</div>
                  <div className="grid grid-cols-2 gap-2">
                    {SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`min-h-[44px] rounded-xl border text-xs font-bold tabular-nums active:scale-[0.96] transition-transform duration-150 ease-out ${
                          selectedSlot === slot
                            ? 'border-[#0D4A42] bg-[#0D4A42] text-white'
                            : 'border-[#0D4A42]/20 bg-[#F3F9F7] text-[#0D4A42]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#F3F9F7] p-4 text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-[#0D4A42] flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Ringkasan Pilihan Anda</span>
                  </div>
                  <div>Dokter: {activeDoctor.name}</div>
                  <div>Jam Hadir: {selectedSlot}</div>
                </div>

                <button
                  type="button"
                  onClick={handleBookSlot}
                  className="min-h-[48px] w-full rounded-xl bg-[#D95F43] px-5 text-sm font-bold text-white hover:bg-[#BD4C32] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kunci Antrean &amp; Isi Data Pasien &rarr;
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-[#0D4A42]/15 pb-5">
              <h1 className="text-3xl font-bold sm:text-4xl">
                Estimasi Biaya Tindakan &amp; Pertanyaan Pasien
              </h1>
              <p className="mt-1.5 text-sm text-slate-700 max-w-[65ch]">
                Rencana biaya diinformasikan di awal sebelum tindakan dimulai agar pasien nyaman dan tidak ragu bertanya.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#0D4A42]/20 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#0D4A42]/15 bg-[#E4F2EE] text-xs font-bold text-[#0D4A42]">
                  <tr>
                    <th className="px-5 py-3.5">Jenis Layanan Gigi</th>
                    <th className="px-5 py-3.5">Perkiraan Durasi</th>
                    <th className="px-5 py-3.5">Estimasi Biaya</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0D4A42]/10">
                  {TREATMENT_FEES.map((fee) => (
                    <tr key={fee.name}>
                      <td className="px-5 py-3.5 font-semibold text-[#0D4A42]">{fee.name}</td>
                      <td className="px-5 py-3.5 text-slate-600">{fee.dur}</td>
                      <td className="px-5 py-3.5 font-mono font-bold tabular-nums text-[#D95F43]">
                        {fee.est}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0D4A42]">Pertanyaan Pasien Baru</h2>
              <div className="divide-y divide-[#0D4A42]/15 rounded-2xl border border-[#0D4A42]/20 bg-white overflow-hidden">
                {DENTAL_FAQ.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3 text-left text-sm font-bold text-[#0D4A42] hover:bg-[#F3F9F7]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`h-4 w-4 shrink-0 ${open ? 'rotate-180 text-[#D95F43]' : ''}`} />
                      </button>
                      {open && (
                        <div className="border-t border-[#0D4A42]/10 bg-[#F3F9F7] px-5 py-4 text-sm leading-relaxed text-slate-700">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="MDC"
            theme="light"
            accentBgClass="bg-[#0D4A42] hover:bg-[#093630]"
            address="Jl. Frans Seda (sebelah Ja'o Caffe), Fatululi, Oebobo, Kota Kupang"
            hours="Senin - Sabtu, 09.00 - 20.00 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Pendaftaran Kunjungan Pasien"
            pageIntro="Isi data pasien untuk mengonfirmasi jam kedatangan di klinik gigi My Dental Care Kupang."
            formTitle="Tiket Antrean Pasien My Dental Care"
            nameLabel="Nama Lengkap Pasien"
            namePlaceholder="Contoh: Beatriks Lay"
            dateLabel="Pilih Tanggal Pemeriksaan"
            notesPlaceholder="Keluhan utama gigi (misalnya gigi ngilu saat minum dingin, konsultasi behel, atau scaling)..."
            submitLabel="Terbitkan Tiket Antrean Klinik"
            defaultSummary="Konsultasi & Pemeriksaan Gigi Spesialis (15:00 WITA)"
            defaultTotal="Rp 150.000 (Konsultasi Awal)"
            highlights={[
              'Harap tiba 10 menit sebelum jam pilihan untuk verifikasi data rekam medis.',
              'Pembayaran di resepsionis menerima tunai, debit bank, dan transfer.',
            ]}
          />
        )}
      </main>

      {/* 4-Column Clinical Corporate Footer */}
      <footer className="border-t border-[#0D4A42]/15 bg-[#0D4A42] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="text-base font-bold">My Dental Care Kupang</div>
            <p className="leading-relaxed text-emerald-100/80">
              Klinik gigi spesialis ortodonti, bedah mulut, dan konservasi berstandar sterilisasi tinggi di Fatululi.
            </p>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Navigasi Klinik</div>
            <ul className="space-y-2">
              {navItems.map((n) => (
                <li key={n.key}>
                  <Link href={n.href} className="hover:underline underline-offset-4 text-emerald-50">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Poli Spesialis</div>
            <ul className="space-y-2 text-emerald-100/80">
              <li>Poli Ortodonti &amp; Behel</li>
              <li>Bedah Mulut &amp; Odontektomi</li>
              <li>Konservasi &amp; Saluran Akar</li>
              <li>Scaling &amp; Gigi Anak</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Alamat &amp; Jam Praktik</div>
            <div className="text-emerald-100/80">Jl. Frans Seda, Fatululi, Kota Kupang</div>
            <div className="text-emerald-100/80">Senin - Sabtu, 09.00 - 20.00 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-[#F4A28C] hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
