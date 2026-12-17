'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, ChevronDown, ShieldAlert } from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'ph-fernandez-law';

const PRACTICE_AREAS = [
  {
    id: 'agraria',
    title: 'Hukum Pertanahan, Sengketa Batas & Agraria NTT',
    summary:
      'Penanganan sengketa sertifikat ganda, pembebasan lahan ulayat/adat Timor, balik nama hak waris tanah, serta gugatan tata usaha negara pertanahan.',
    deliverables: [
      'Audit dokumen alas hak, girik/sporadik, dan riwayat SHM di BPN Kupang.',
      'Mediasi musyawarah kekeluargaan maupun pendampingan litigasi di Pengadilan Negeri/PTUN.',
    ],
  },
  {
    id: 'korporasi',
    title: 'Hukum Korporasi, Kontrak & Kepatuhan Bisnis',
    summary:
      'Penyusunan perjanjian kerja sama proyek konstruksi, kontrak vendor, perjanjian pemegang saham PT/CV, serta somasi piutang komersial.',
    deliverables: [
      'Drafting kontrak dua bahasa Indonesia-Inggris yang melindungi hak termin pembayaran.',
      'Pendapat hukum (Legal Opinion) untuk kepastian investasi atau akusisi usaha di NTT.',
    ],
  },
  {
    id: 'perdata',
    title: 'Litigasi Perdata, Keluarga & Hukum Pidana',
    summary:
      'Pendampingan perkara wanprestasi utang-piutang, pembagian harta bersama/waris, serta pembelaan hak tersangka/terdakwa pada tingkat penyidikan hingga kasasi.',
    deliverables: [
      'Surat kuasa khusus resmi advokat berlisensi PERADI.',
      'Pendampingan Berita Acara Pemeriksaan (BAP) di Polres/Polda NTT dan persidangan.',
    ],
  },
];

const LEGAL_GUIDES = [
  {
    title: 'Langkah Mengamankan Alas Hak Sebelum Membeli Tanah di Kabupaten Kupang',
    summary:
      'Lakukan pengecekan kesesuaian ploting di Kantor Pertanahan, verifikasi ahli waris sah apabila tanah berasal dari warisan adat, serta pastikan transaksi dituangkan di hadapan PPAT berwenang.',
  },
  {
    title: 'Unsur Penting dalam Kontrak Pemborongan Konstruksi Swasta maupun Daerah',
    summary:
      'Cantumkan rincian jadwal termin, denda keterlambatan harian, ketentuan keadaan kahar (force majeure) pengiriman material antar pulau, serta forum penyelesaian sengketa yang jelas.',
  },
  {
    title: 'Hak Warga Saat Dipanggil Saksi atau Dimintai Keterangan oleh Penyidik',
    summary:
      'Pelajari terlebih dahulu isi surat panggilan resmi, perhatikan pasal yang disangkakan, dan mintalah pendampingan penasihat hukum agar keterangan yang dituangkan di BAP akurat secara hukum.',
  },
];

export function PhFernandezLawDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [selectedPracticeId, setSelectedPracticeId] = useState('agraria');
  const [openGuideIdx, setOpenGuideIdx] = useState(0);

  const activePractice = PRACTICE_AREAS.find((p) => p.id === selectedPracticeId) ?? PRACTICE_AREAS[0];

  const handleBookLegal = (topicTitle: string, detailsText: string) => {
    saveDraft(SLUG, {
      itemTitle: `Konsultasi Hukum: ${topicTitle}`,
      details: detailsText,
      estimatedTotal: 'Biaya konsultasi awal disepakati di kantor Jl. El Tari II',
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
    <div className="min-h-screen bg-[#FAF9F6] text-[#0D1B2A]">
      {/* Classical Broadsheet Legal Header (0px geometry) */}
      <header className="sticky top-0 z-40 border-b-2 border-[#0D1B2A] bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-playfair text-lg font-bold leading-tight text-[#0D1B2A]">
                PH. Fernandez, SH. &amp; Rekan
              </div>
              <div className="text-xs text-slate-700">Advokat &amp; Konsultan Hukum | Jl. El Tari II, Kupang</div>
            </div>
          </Link>

          <nav aria-label="Navigasi PH Fernandez Law" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border px-3 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF9F6]'
                      : 'border-transparent text-[#0D1B2A] hover:border-slate-300'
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
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center border-b border-slate-300">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-block border-b-2 border-[#7C2D36] pb-1 text-xs font-bold text-[#7C2D36]">
                  Jl. El Tari II No. 3, Oebobo, Kota Kupang
                </div>
                <h1 className="font-playfair text-4xl font-bold leading-[1.12] text-[#0D1B2A] sm:text-5xl text-balance">
                  Pendampingan hukum yang jernih, terukur dokumen, dan menjunjung kerahasiaan klien.
                </h1>
                <p className="text-base leading-relaxed text-slate-700 max-w-[58ch]">
                  Kantor Advokat PH. Fernandez, SH. menangani perkara pertanahan, sengketa kontrak
                  perusahaan, litigasi perdata, dan pembelaan perkara pidana di seluruh wilayah hukum
                  Nusa Tenggara Timur.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/demo/${SLUG}/layanan`}
                    className="inline-flex min-h-[48px] items-center gap-2 bg-[#7C2D36] px-6 text-sm font-bold text-white hover:bg-[#612128] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    <span>Telusuri Bidang Praktik</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[48px] items-center border border-[#0D1B2A] px-5 text-sm font-semibold text-[#0D1B2A] hover:bg-[#0D1B2A] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Buat Janji Konsultasi Kantor
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.fernandezHero}
                    alt="Kantor Pengacara PH. Fernandez SH Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* 3 Broadsheet Columns */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
              <div className="grid grid-cols-1 divide-y md:divide-y-0 md:divide-x divide-slate-300 border border-slate-300 bg-white md:grid-cols-3">
                {PRACTICE_AREAS.map((area) => (
                  <article key={area.id} className="p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <h2 className="font-playfair text-xl font-bold text-[#0D1B2A]">{area.title}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{area.summary}</p>
                    </div>
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      onClick={() => setSelectedPracticeId(area.id)}
                      className="text-xs font-bold text-[#7C2D36] underline underline-offset-4"
                    >
                      Lihat Rincian Penanganan &rarr;
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center border-b border-slate-300 pb-10">
              <div className="lg:col-span-6 space-y-4">
                <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                  Profil Kantor Advokat &amp; Wilayah Hukum Praktik
                </h1>
                <p className="text-base leading-relaxed text-slate-700">
                  Berpraktik aktif di Kota Kupang dengan fokus mengutamakan penyelesaian masalah
                  melalui telaah alat bukti tertulis terlebih dahulu sebelum melangkah ke meja pengadilan.
                </p>
                <div className="border-l-2 border-[#7C2D36] pl-4 text-sm text-slate-800 space-y-1">
                  <div className="font-bold">Yurisdiksi Pendampingan:</div>
                  <div>Pengadilan Negeri &amp; PTUN Kupang, Soe, Kefamenanu, Atambua, hingga Labuan Bajo.</div>
                </div>
              </div>
              <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-slate-300 ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.fernandezOffice}
                  alt="Ruang Rapat Konsultasi Kantor Pengacara PH. Fernandez SH"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-slate-300 bg-white p-6 space-y-2">
                <ShieldAlert className="h-5 w-5 text-[#7C2D36]" />
                <h2 className="font-playfair text-xl font-bold">Prinsip Kerahasiaan Klien</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Seluruh kronologi perkara serta salinan sertifikat atau perjanjian kerja sama dijaga sesuai
                  Kode Etik Advokat Indonesia.
                </p>
              </div>
              <div className="border border-slate-300 bg-white p-6 space-y-2">
                <BookOpen className="h-5 w-5 text-[#7C2D36]" />
                <h2 className="font-playfair text-xl font-bold">Tahapan Konsultasi Jelas</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Dimulai dari gelar dokumen awal di kantor Jl. El Tari II sebelum klien memutuskan
                  pemberian Surat Kuasa Khusus maupun retainer bulanan korporasi.
                </p>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b-2 border-[#0D1B2A] pb-5">
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Eksplorasi Bidang Praktik Hukum
              </h1>
              <p className="mt-1 text-sm text-slate-700">
                Pilih bidang perkara untuk melihat fokus langkah hukum serta mendaftarkan jadwal konsultasi.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 space-y-2">
                {PRACTICE_AREAS.map((area) => {
                  const active = area.id === activePractice.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedPracticeId(area.id)}
                      className={`min-h-[56px] w-full border p-4 text-left text-sm font-bold transition-colors duration-150 ${
                        active
                          ? 'border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF9F6]'
                          : 'border-slate-300 bg-white text-[#0D1B2A] hover:border-[#0D1B2A]'
                      }`}
                    >
                      {area.title}
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 border border-slate-300 bg-white p-6 sm:p-8 space-y-5">
                <div className="text-xs font-bold text-[#7C2D36]">Rincian Penanganan</div>
                <h2 className="font-playfair text-2xl font-bold">{activePractice.title}</h2>
                <p className="text-sm leading-relaxed text-slate-700">{activePractice.summary}</p>
                <div className="border-t border-slate-200 pt-4 space-y-2">
                  <div className="text-xs font-bold text-[#0D1B2A]">Langkah Kerja Utama:</div>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                    {activePractice.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleBookLegal(activePractice.title, activePractice.summary)}
                    className="min-h-[48px] bg-[#7C2D36] px-6 text-sm font-bold text-white hover:bg-[#612128] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Daftarkan Konsultasi Bidang Ini &rarr;
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b-2 border-[#0D1B2A] pb-5">
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Panduan Ringkas Masalah Hukum di NTT
              </h1>
              <p className="mt-1.5 text-sm text-slate-700 max-w-[65ch]">
                Catatan praktis bagi pemilik usaha maupun keluarga sebelum mengambil langkah hukum.
              </p>
            </div>

            <div className="divide-y divide-slate-300 border border-slate-300 bg-white">
              {LEGAL_GUIDES.map((guide, idx) => {
                const open = openGuideIdx === idx;
                return (
                  <div key={guide.title}>
                    <button
                      type="button"
                      onClick={() => setOpenGuideIdx(open ? -1 : idx)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-playfair text-lg font-bold hover:bg-slate-50"
                    >
                      <span>{guide.title}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 ${open ? 'rotate-180 text-[#7C2D36]' : ''}`} />
                    </button>
                    {open && (
                      <div className="border-t border-slate-200 bg-[#FAF9F6] px-6 py-5 space-y-4">
                        <p className="text-sm leading-relaxed text-slate-700">{guide.summary}</p>
                        <button
                          type="button"
                          onClick={() => handleBookLegal(guide.title, 'Konsultasi lanjutan sesuai panduan hukum')}
                          className="min-h-[42px] border border-[#0D1B2A] px-4 text-xs font-bold hover:bg-[#0D1B2A] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                        >
                          Diskusikan Kasus Terkait
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="PHF"
            theme="light"
            radiusClass="rounded-none"
            accentBgClass="bg-[#7C2D36] hover:bg-[#612128]"
            headingFontClass="font-playfair"
            address={showcase.address}
            hours="Senin - Jumat, 09.00 - 17.00 WITA (Sabtu dengan janji temu)"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Pendaftaran Berkas & Jadwal Konsultasi"
            pageIntro="Daftarkan jadwal pertemuan tatap muka bersama advokat di Jl. El Tari II No. 3, Kupang."
            formTitle="Agenda Konsultasi Kantor Hukum"
            nameLabel="Nama Lengkap Klien / Instansi"
            namePlaceholder="Contoh: Hendrik Bria / PT Timor Maju"
            dateLabel="Usulan Tanggal Pertemuan"
            notesPlaceholder="Ringkasan singkat pokok persoalan (pertanahan, kontrak, perdata, atau pidana) tanpa menyertakan detail sangat rahasia..."
            submitLabel="Catat Jadwal Pertemuan Kantor"
            defaultSummary="Konsultasi Awal Hukum Pertanahan / Perdata"
            defaultTotal="Konfirmasi Jadwal Kantor El Tari II"
            highlights={[
              'Harap membawa fotokopi dokumen terkait saat menghadiri sesi telaah awal.',
              'Seluruh informasi awal terlindungi kerahasiaan profesi advokat.',
            ]}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF9F6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-xs">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-playfair text-base font-bold">Kantor Pengacara PH. Fernandez, SH.</div>
              <div className="mt-1 text-slate-300">{showcase.address}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            {navItems.map((n) => (
              <Link key={n.key} href={n.href} className="hover:underline underline-offset-4">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
