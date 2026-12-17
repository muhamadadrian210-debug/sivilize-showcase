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
    num: 'I',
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
    num: 'II',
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
    num: 'III',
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
    <div className="min-h-screen bg-[#0E1621] font-jakarta text-[#0D1B2A] py-0 sm:py-6">
      {/* Archival Book-Folio Sheet Centered Inside Deep Ink Frame */}
      <div className="mx-auto max-w-6xl bg-[#FAF8F2] border border-stone-400">
        {/* Double-Ruled Classical Law Masthead */}
        <header className="sticky top-0 z-40 border-b-2 border-[#0D1B2A] bg-[#FAF8F2]">
          <div className="px-4 py-3.5 sm:px-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone-300">
            <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
              <BrandLogo slug={SLUG} size={40} />
              <div>
                <div className="font-playfair text-lg font-bold leading-tight text-[#0D1B2A]">
                  PH. Fernandez, SH. &amp; Rekan
                </div>
                <div className="font-mono text-[11px] text-slate-700">
                  Advokat &amp; Konsultan Hukum / Jl. El Tari II No. 3, Kupang
                </div>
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
                        ? 'border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF8F2]'
                        : 'border-transparent text-[#0D1B2A] hover:border-stone-400'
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
              {/* Folio Monograph Hero with Chapter Index Rail */}
              <section className="px-4 py-8 sm:px-8 sm:py-10 border-b border-stone-300">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
                  {/* Left Index Rail */}
                  <aside className="lg:col-span-3 border-t-2 lg:border-t-0 lg:border-r border-stone-300 pt-4 lg:pt-0 lg:pr-6 space-y-4 text-xs">
                    <div>
                      <div className="font-bold text-[#7C2D36]">Yurisdiksi NTT</div>
                      <div className="text-slate-600 mt-1">Berpraktik di Pengadilan Negeri &amp; PTUN Wilayah NTT</div>
                    </div>
                    <div className="space-y-1.5 border-t border-stone-300 pt-4">
                      <div className="font-bold text-[#0D1B2A]">Indeks Bidang Praktik</div>
                      {PRACTICE_AREAS.map((area) => (
                        <Link
                          key={area.id}
                          href={`/demo/${SLUG}/layanan`}
                          onClick={() => setSelectedPracticeId(area.id)}
                          className="block py-1 font-mono text-slate-700 hover:text-[#7C2D36] underline-offset-4 hover:underline"
                        >
                          {area.num}. {area.title.split(',')[0]}
                        </Link>
                      ))}
                    </div>
                    <div className="border-t border-stone-300 pt-4 font-mono text-slate-600">
                      <div>Jl. El Tari II No. 3</div>
                      <div>Kupang, Nusa Tenggara Timur</div>
                    </div>
                  </aside>

                  {/* Right Monograph Reading Folio + Plate */}
                  <div className="lg:col-span-9 space-y-5">
                    <h1 className="font-playfair text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl text-balance">
                      Pembelaan hukum berbasis pembuktian dokumen dan etika advokat Indonesia.
                    </h1>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-700 max-w-[60ch]">
                      Dipimpin advokat senior Philipus Fernandez, S.H., firma kami melayani sengketa
                      pertanahan adat maupun sertifikat BPN, kontrak bisnis perusahaan, perkara
                      keluarga, dan pendampingan hukum di wilayah Nusa Tenggara Timur.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/demo/${SLUG}/layanan`}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#7C2D36] px-5 text-xs sm:text-sm font-bold text-white hover:bg-[#612128] active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        <span>Telusuri Bidang Praktik</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/demo/${SLUG}/kontak`}
                        className="inline-flex min-h-[44px] items-center border border-[#0D1B2A] px-5 text-xs sm:text-sm font-semibold hover:bg-[#0D1B2A] hover:text-white transition-colors duration-150"
                      >
                        Agenda Konsultasi Kantor
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-1">
                      <div className="aspect-[16/10] overflow-hidden border border-stone-400 ring-1 ring-inset ring-black/10">
                        <img
                          src={DEMO_IMAGES.fernandezHero}
                          alt="Kantor Pengacara PH. Fernandez SH Kupang"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="aspect-[16/10] overflow-hidden border border-stone-400 ring-1 ring-inset ring-black/10">
                        <img
                          src={DEMO_IMAGES.fernandezOffice}
                          alt="Ruang Rapat Konsultasi PH. Fernandez SH"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Broadsheet Legal Practice & Guides Columns */}
              <section className="px-4 py-10 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs font-bold text-[#7C2D36]">Bidang Penanganan Utama</div>
                  <div className="divide-y divide-stone-300 border-y border-stone-300">
                    {PRACTICE_AREAS.map((area) => (
                      <div key={area.id} className="py-5 space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="font-playfair text-xl font-bold">{area.num}. {area.title}</h2>
                          <Link
                            href={`/demo/${SLUG}/layanan`}
                            onClick={() => setSelectedPracticeId(area.id)}
                            className="shrink-0 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#7C2D36] hover:underline"
                          >
                            <span>Rincian</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-700">{area.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-stone-300 p-6 space-y-4">
                  <div className="text-xs font-bold text-[#7C2D36]">Catatan Hukum Publik</div>
                  <h2 className="font-playfair text-2xl font-bold">Panduan Telaah Awal Klien</h2>
                  <ul className="divide-y divide-stone-200 text-sm">
                    {LEGAL_GUIDES.map((g) => (
                      <li key={g.title} className="py-3">
                        <Link href={`/demo/${SLUG}/galeri`} className="font-semibold text-[#0D1B2A] hover:text-[#7C2D36] block">
                          {g.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/demo/${SLUG}/galeri`}
                    className="inline-flex min-h-[42px] items-center border border-[#0D1B2A] px-4 text-xs font-bold hover:bg-[#0D1B2A] hover:text-white transition-colors duration-150"
                  >
                    Baca Panduan Selengkapnya
                  </Link>
                </div>
              </section>

              {/* Agenda Konsultasi Tertutup Jl. El Tari II */}
              <section className="px-4 pb-10 sm:px-8">
                <div className="bg-[#0D1B2A] text-[#FAF8F2] p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-2 max-w-[58ch]">
                    <div className="text-xs font-semibold text-stone-300">
                      Agenda Konsultasi Tertutup Jl. El Tari II No. 3
                    </div>
                    <h2 className="font-playfair text-2xl font-bold">
                      Penelaahan alat bukti tertulis dan kerahasiaan profesi advokat sejak sesi pertama.
                    </h2>
                    <p className="text-sm text-stone-300">
                      Siapkan salinan akta, surat tanah, atau surat panggilan resmi saat mengajukan jadwal pertemuan.
                    </p>
                  </div>
                  <Link
                    href={`/demo/${SLUG}/kontak`}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#7C2D36] px-5 text-xs font-bold text-white hover:bg-[#612128] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    <span>Ajukan Jadwal Pertemuan</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </section>
            </>
          )}

          {page === 'tentang' && (
            <section className="px-4 py-12 sm:px-8 space-y-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center border-b border-stone-300 pb-10">
                <div className="lg:col-span-6 space-y-4">
                  <div className="text-xs font-bold text-[#7C2D36]">Profil Firma Hukum</div>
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
                  <h2 className="font-playfair text-xl font-bold">Visi Kantor Hukum</h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Menjadi kantor advokat rujukan di Nusa Tenggara Timur yang menjunjung kepastian hukum
                    dan etika profesi dalam membela hak keperdataan maupun usaha klien.
                  </p>
                </div>
                <div className="border border-slate-300 bg-white p-6 space-y-2">
                  <h2 className="font-playfair text-xl font-bold">Misi Pendampingan</h2>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                    <li>Mengedepankan telaah bukti otentik dan opsi mediasi terukur sebelum perkara didaftarkan.</li>
                    <li>Menjaga kerahasiaan mutlak setiap keterangan serta dokumen milik klien.</li>
                  </ul>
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
            <section className="px-4 py-12 sm:px-8 space-y-8">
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
                            ? 'border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF8F2]'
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
                      Daftarkan Konsultasi Bidang Ini
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {page === 'galeri' && (
            <section className="px-4 py-12 sm:px-8 space-y-8">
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
                        <div className="border-t border-slate-200 bg-[#FAF8F2] px-6 py-5 space-y-4">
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

        {/* Classical Broadsheet Colophon Footer */}
        <footer className="border-t-2 border-[#0D1B2A] bg-[#EFECE3] text-[#0D1B2A] text-xs">
          <div className="px-4 py-8 sm:px-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <BrandLogo slug={SLUG} size={32} />
              <div>
                <div className="font-playfair text-base font-bold">Kantor Pengacara PH. Fernandez, SH.</div>
                <div className="text-slate-700 mt-0.5">{showcase.address}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 font-medium">
              {navItems.map((n) => (
                <Link key={n.key} href={n.href} className="hover:text-[#7C2D36] underline-offset-4 hover:underline">
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
