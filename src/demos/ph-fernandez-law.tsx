'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpenCheck, CheckCircle2, FileCheck2, Landmark, Scale } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

interface PracticeArea {
  id: 'corporate' | 'agraria' | 'litigasi';
  title: string;
  lead: string;
  summary: string;
  deliverables: string[];
}

const PRACTICES: PracticeArea[] = [
  {
    id: 'corporate',
    title: 'Hukum Perusahaan & Kontrak Bisnis',
    lead: 'Pendampingan pendirian badan usaha, telaah kontrak vendor-klien, dan kepatuhan regulasi.',
    summary:
      'Membantu perusahaan swasta, kontraktor, maupun mitra usaha di Kupang menata perjanjian kerja sama agar hak dan kewajiban para pihak terlindungi secara sah.',
    deliverables: [
      'Penyusunan dan penelaahan kontrak proyek & pengadaan',
      'Legal opinion kepatuhan usaha dan struktur kepemilikan',
      'Pendampingan mediasi sengketa wanprestasi komersial',
    ],
  },
  {
    id: 'agraria',
    title: 'Hukum Pertanahan, Waris & Properti',
    lead: 'Verifikasi riwayat alas hak tanah di NTT untuk pencegahan sengketa lahan.',
    summary:
      'Mengurangi risiko tumpang tindih sertifikat melalui pemeriksaan berkas pertanahan serta pendampingan transaksi pengalihan hak atas tanah.',
    deliverables: [
      'Uji tuntas riwayat kepemilikan dan batas bidang tanah',
      'Penyusunan akta perjanjian pengikatan jual beli & sewa lahan',
      'Penyelesaian sengketa batas dan hak waris keluarga',
    ],
  },
  {
    id: 'litigasi',
    title: 'Pendampingan Perdata, TUN & Peradilan',
    lead: 'Mewakili kepentingan hukum klien di Pengadilan Negeri maupun PTUN Kupang.',
    summary:
      'Penanganan perkara gugatan perdata, sengketa tata usaha negara, serta pendampingan pemeriksaan hukum secara terukur dan berimbang.',
    deliverables: [
      'Penyusunan surat somasi, gugatan, dan jawaban hukum',
      'Pendampingan persidangan di PN dan PTUN Kupang',
      'Negosiasi perdamaian dan eksekusi putusan hukum',
    ],
  },
];

export function PhFernandezLawDemo({ page }: { page: DemoSubpage }) {
  const [activeId, setActiveId] = useState<PracticeArea['id']>('corporate');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('Telaah Kontrak Perusahaan');
  const [refCode, setRefCode] = useState<string | null>(null);

  const activePractice = PRACTICES.find((p) => p.id === activeId) ?? PRACTICES[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0D1B2A] flex flex-col">
      <DemoHeader
        slug="ph-fernandez-law"
        brandName="Kantor Pengacara PH. Fernandez, SH."
        subtitle="Jl. El Tari II No. 3, Kota Kupang, NTT"
        serviceTabLabel="Bidang Praktik"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 border border-[#0D1B2A] bg-[#0D1B2A] text-white flex items-center justify-center">
            <Scale className="h-5 w-5" />
          </div>
        }
        headerClassName="border-[#D8D4C9] bg-[#FAF9F6]/95"
        titleClassName="font-merriweather font-bold text-sm sm:text-base text-[#0D1B2A]"
        subtitleClassName="text-[#475569]"
        activeTabClassName="bg-[#0D1B2A] text-white"
        inactiveTabClassName="text-[#0D1B2A] hover:bg-[#ECE8DD]"
        ctaClassName="bg-[#7C2D36] text-white hover:bg-[#64222A]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#D8D4C9] pb-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-bold text-[#7C2D36] mb-3">
                  Advokat & Konsultan Hukum di Jl. El Tari II, Kupang
                </p>
                <h1 className="font-merriweather text-3xl sm:text-5xl font-bold leading-[1.16] text-balance break-words min-w-0">
                  Pendampingan hukum yang jelas, terstruktur, dan menjaga kepastian usaha Anda.
                </h1>
                <p className="mt-4 text-base text-[#334155] leading-relaxed max-w-[65ch] text-pretty">
                  Konsep redesain Kantor Pengacara PH. Fernandez, SH. menyajikan struktur bidang
                  praktik, alur konsultasi awal, dan formulir penerbitan nomor berkas tertutup bagi
                  klien perorangan maupun badan usaha di Kupang.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/demo/ph-fernandez-law/layanan"
                    className="inline-flex min-h-[44px] items-center bg-[#0D1B2A] px-5 text-sm font-semibold text-white hover:bg-[#7C2D36] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Pelajari Bidang Praktik & Konsultasi
                  </Link>
                  <Link
                    href="/demo/ph-fernandez-law/kontak"
                    className="inline-flex min-h-[44px] items-center border border-[#0D1B2A] px-5 text-sm font-semibold text-[#0D1B2A] hover:bg-[#ECE8DD] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Alamat Kantor El Tari II
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="border border-[#C9C3B6] bg-white p-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                    <img
                      src={DEMO_IMAGES.fernandezHero}
                      alt="Ruang konsultasi dan pertemuan hukum Kantor Pengacara PH. Fernandez Kupang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Landmark, title: 'Berbasis Bukti & Regulasi', desc: 'Analisis hukum disusun berdasarkan dokumen bukti serta aturan perundang-undangan.' },
                { icon: FileCheck2, title: 'Kerahasiaan Berkas Klien', desc: 'Setiap konsultasi dan berkas awal diperlakukan secara privat.' },
                { icon: BookOpenCheck, title: 'Ringkasan Risiko Jelas', desc: 'Penjelasan posisi hukum disampaikan lugas agar mudah diputuskan klien.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-2 border-l-2 border-[#7C2D36] pl-4">
                    <Icon className="h-5 w-5 text-[#7C2D36]" />
                    <h2 className="font-bold text-base">{item.title}</h2>
                    <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-12">
            <div>
              <h1 className="font-merriweather text-3xl font-bold mb-6">Bidang Praktik Hukum</h1>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 flex flex-col gap-2">
                  {PRACTICES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      className={`min-h-[52px] text-left px-4 py-3 border text-sm font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
                        activeId === p.id
                          ? 'bg-[#0D1B2A] text-white border-[#0D1B2A]'
                          : 'bg-white text-[#0D1B2A] border-[#D8D4C9] hover:border-[#0D1B2A]'
                      }`}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-8 bg-white border border-[#D8D4C9] p-6 sm:p-8">
                  <div className="text-xs font-bold text-[#7C2D36]">Fokus Pendampingan</div>
                  <h2 className="font-merriweather text-2xl font-bold mt-2">{activePractice.title}</h2>
                  <p className="mt-2 text-sm font-semibold text-[#1E293B]">{activePractice.lead}</p>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">{activePractice.summary}</p>
                  <ul className="mt-5 pt-4 border-t border-[#ECE9E1] space-y-2 text-sm">
                    {activePractice.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#7C2D36] shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-[#0D1B2A] text-[#FAF9F6] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <h2 className="font-merriweather text-2xl sm:text-3xl font-bold">
                  Pengajuan Jadwal Konsultasi Awal
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Terbitkan nomor registrasi berkas untuk menjadwalkan pertemuan tatap muka di
                  Jalan El Tari II No. 3, Kupang.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRefCode('PHF-KOE-2026-418');
                }}
                className="lg:col-span-7 space-y-4"
              >
                <div>
                  <label htmlFor="phf-company" className="block text-xs font-semibold mb-1.5">
                    Nama Klien / Perusahaan
                  </label>
                  <input
                    id="phf-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      setRefCode(null);
                    }}
                    placeholder="Contoh: Bpk. Hendrik / PT Timor Karya"
                    className="min-h-[44px] w-full bg-[#16283D] border border-slate-600 px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
                <div>
                  <label htmlFor="phf-topic" className="block text-xs font-semibold mb-1.5">
                    Pokok Konsultasi
                  </label>
                  <select
                    id="phf-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="min-h-[44px] w-full bg-[#16283D] border border-slate-600 px-3.5 text-base sm:text-sm text-white"
                  >
                    <option>Telaah Kontrak Perusahaan</option>
                    <option>Pemeriksaan Sertifikat & Sengketa Tanah</option>
                    <option>Pendampingan Perkara Perdata / PTUN</option>
                  </select>
                </div>
                {refCode ? (
                  <div className="border border-[#7C2D36] bg-[#16283D] p-4 text-sm flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Simulasi registrasi atas nama <strong>{company}</strong> ({topic}) dicatat
                      dengan kode <strong className="font-mono text-[#FCA5A5]">{refCode}</strong>.
                    </span>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="min-h-[48px] w-full bg-[#7C2D36] font-semibold text-sm text-white hover:bg-[#963843] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Terbitkan Nomor Registrasi Simulasi
                  </button>
                )}
              </form>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-merriweather text-3xl sm:text-4xl font-bold">
                Kantor & Alamat Jalan El Tari II
              </h1>
              <p className="text-sm text-[#334155] leading-relaxed max-w-[65ch]">
                Berlokasi di kawasan perkantoran El Tari Kota Kupang, dekat Pengadilan Tinggi
                maupun instansi layanan publik terkait.
              </p>
              <div className="bg-white border border-[#D8D4C9] p-6 space-y-2 text-sm">
                <div>
                  <strong>Alamat:</strong> Jl. El Tari II No. 3, Kota Kupang, NTT
                </div>
                <div>
                  <strong>Penerimaan Tamu:</strong> Senin - Jumat, berdasarkan perjanjian waktu.
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden border border-[#C9C3B6] ring-1 ring-inset ring-black/10">
              <img
                src={DEMO_IMAGES.fernandezOffice}
                alt="Area kerja dan arsip kantor hukum modern"
                className="h-full w-full object-cover"
              />
            </div>
          </section>
        )}
      </main>

      <DemoFooter
        slug="ph-fernandez-law"
        brandName="Kantor Pengacara PH. Fernandez, SH."
        address="Jl. El Tari II No. 3, Kota Kupang, Nusa Tenggara Timur"
        mapsQuery="Kantor+Pengacara+PH+Fernandez+Kupang"
        serviceTabLabel="Bidang Praktik"
        footerClassName="border-[#D8D4C9] bg-[#F2EFE8] text-[#0D1B2A]"
        linkClassName="text-[#7C2D36] hover:text-[#0D1B2A]"
        mutedClassName="text-[#475569]"
      />
    </div>
  );
}
