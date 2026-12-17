'use client';

import { useState } from 'react';
import { BookOpenCheck, CheckCircle2, FileCheck2, Landmark, Scale } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

interface PracticeArea {
  id: 'corporate' | 'agraria' | 'tax';
  title: string;
  lead: string;
  summary: string;
  deliverables: string[];
}

const PRACTICES: PracticeArea[] = [
  {
    id: 'corporate',
    title: 'Hukum Korporasi & Pendirian Badan Usaha',
    lead: 'Penataan struktur pemegang saham, perjanjian kerja sama proyek, dan kepatuhan OSS RBA.',
    summary:
      'Mendampingi pendirian PT, perubahan anggaran dasar, kontrak vendor-klien, serta audit hukum perusahaan sebelum mengikuti pengadaan besar.',
    deliverables: [
      'Penyusunan Akta, NIB & Perizinan Berusaha Berbasis Risiko',
      'Penelaahan & Penyusunan Kontrak Pengadaan / B2B',
      'Pendampingan Rapat Umum Pemegang Saham & Akuisisi Aset',
    ],
  },
  {
    id: 'agraria',
    title: 'Hukum Agraria, Tanah & Investasi Properti',
    lead: 'Verifikasi riwayat alas hak tanah di NTT untuk proyek komersial, hotel, dan perumahan.',
    summary:
      'Mengurangi risiko sengketa lahan melalui pemeriksaan sertifikat BPN, batas bidang, serta penyusunan perjanjian pengikatan jual beli dan sewa jangka panjang.',
    deliverables: [
      'Uji Tuntas Legalitas Tanah (Due Diligence BPN)',
      'Penyusunan Akta Perjanjian Sewa & Kerja Sama Lahan',
      'Mediasi & Penyelesaian Sengketa Batas Hak Milik',
    ],
  },
  {
    id: 'tax',
    title: 'Perpajakan Bisnis & Kepatuhan Fiskal',
    lead: 'Perencanaan pelaporan SPT Badan, PPN konstruksi, dan pendampingan pemeriksaan pajak.',
    summary:
      'Membantu perusahaan jasa, kontraktor, dan perdagangan menyusun pembukuan fiskal tertib serta merespons surat klarifikasi atau keberatan pajak.',
    deliverables: [
      'Pelaporan SPT Masa PPN, PPh Pasal 21/23/4(2) & SPT Tahunan',
      'Penelaahan Risiko Koreksi Faktur Pajak Proyek',
      'Pendampingan Klarifikasi SP2DK & Pemeriksaan KPP',
    ],
  },
];

export function PramanaPartnersDemo() {
  const [activeId, setActiveId] = useState<'corporate' | 'agraria' | 'tax'>('corporate');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('Pendirian & Penataan Kontrak PT');
  const [refCode, setRefCode] = useState<string | null>(null);

  const activePractice = PRACTICES.find((p) => p.id === activeId) ?? PRACTICES[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0D1B2A] pb-24">
      {/* Header Formal Firma Hukum */}
      <header className="border-b border-[#D8D4C9] bg-[#FAF9F6] sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scale className="h-6 w-6 text-[#7C2D36]" />
            <div>
              <div className="font-merriweather font-bold text-base tracking-tight">
                Pramana & Partners
              </div>
              <div className="text-[11px] uppercase tracking-widest text-[#475569]">
                Advokat & Konsultan Pajak Korporasi
              </div>
            </div>
          </div>

          <a
            href="#konsultasi"
            className="inline-flex min-h-[44px] items-center bg-[#0D1B2A] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#7C2D36] transition-colors"
          >
            Jadwalkan Konsultasi
          </a>
        </div>
      </header>

      {/* Hero Editorial Formal */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 border-b border-[#D8D4C9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C2D36] mb-4">
              Jalan El Tari, Kota Kupang | Anggota PERADI & IKPI
            </div>
            <h1 className="font-merriweather text-3xl sm:text-5xl font-bold leading-[1.18] text-[#0D1B2A]">
              Kepastian hukum dan tata kelola pajak untuk ekspansi bisnis Anda.
            </h1>
            <p className="mt-5 text-base text-[#334155] leading-relaxed">
              Kami mewakili perusahaan daerah, investor pariwisata, hingga pelaku UMKM yang naik
              kelas menuju badan hukum PT agar kontrak, aset tanah, dan pajak tetap terlindungi.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#C9C3B6] bg-white p-2 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={DEMO_IMAGES.pramanaHero}
                  alt="Sesi pendampingan hukum dan telaah kontrak oleh tim Pramana & Partners"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pt-2.5 pb-1 px-1 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                <span>Ruang Konsultasi Tertutup</span>
                <span className="text-[#7C2D36]">NDA Terjamin</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#D8D4C9] pt-8">
          {[
            { icon: Landmark, title: 'Berbasis Bukti & Regulasi', desc: 'Analisis mengacu UU PT, UU Cipta Kerja, dan aturan pajak terbaru.' },
            { icon: FileCheck2, title: 'Kerahasiaan Klien Terjaga', desc: 'Setiap dokumen uji tuntas dilindungi perjanjian kerahasiaan.' },
            { icon: BookOpenCheck, title: 'Bahasa Hukum Jelas', desc: 'Rekomendasi risiko ditulis ringkas agar mudah diputuskan direksi.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-2">
                <Icon className="h-5 w-5 text-[#7C2D36]" />
                <h2 className="font-bold text-sm">{item.title}</h2>
                <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pengalih Bidang Praktik */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 border-b border-[#D8D4C9]">
        <h2 className="font-merriweather text-2xl sm:text-3xl font-bold mb-6">
          Bidang Praktik Utama
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 flex flex-col gap-2">
            {PRACTICES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className={`min-h-[52px] text-left px-4 py-3 border text-sm font-semibold transition-colors ${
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
            <div className="text-xs font-bold uppercase tracking-widest text-[#7C2D36]">
              Fokus Layanan
            </div>
            <h3 className="font-merriweather text-2xl font-bold mt-2">{activePractice.title}</h3>
            <p className="mt-2 text-sm font-semibold text-[#1E293B]">{activePractice.lead}</p>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">{activePractice.summary}</p>

            <div className="mt-6 border-t border-[#ECE9E1] pt-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0D1B2A] mb-3">
                Ruang Lingkup Pekerjaan:
              </div>
              <ul className="space-y-2 text-sm text-[#1E293B]">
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
      </section>

      {/* Pengajuan Konsultasi Privat */}
      <section id="konsultasi" className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="bg-[#0D1B2A] text-[#FAF9F6] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-merriweather text-2xl sm:text-3xl font-bold">
              Pengajuan Sesi Konsultasi Awal
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Isi ringkasan keperluan perusahaan Anda untuk mendapatkan nomor referensi berkas
              dan jadwal tatap muka di kantor Jalan El Tari atau panggilan video tertutup.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRefCode('PP-KOE-2026-418');
            }}
            className="lg:col-span-7 space-y-4"
          >
            <div>
              <label htmlFor="law-company" className="block text-xs font-semibold uppercase mb-1.5">
                Nama Pribadi atau Badan Usaha
              </label>
              <input
                id="law-company"
                type="text"
                required
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  setRefCode(null);
                }}
                placeholder="Contoh: PT Timor Sejahtera"
                className="min-h-[44px] w-full bg-[#16283D] border border-slate-600 px-3.5 text-sm text-white placeholder:text-slate-400"
              />
            </div>

            <div>
              <label htmlFor="law-topic" className="block text-xs font-semibold uppercase mb-1.5">
                Pokok Permasalahan
              </label>
              <select
                id="law-topic"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setRefCode(null);
                }}
                className="min-h-[44px] w-full bg-[#16283D] border border-slate-600 px-3.5 text-sm text-white"
              >
                <option>Pendirian & Penataan Kontrak PT</option>
                <option>Uji Tuntas Sertifikat Tanah / Lahan Proyek</option>
                <option>Pendampingan Pajak & SP2DK</option>
              </select>
            </div>

            {refCode ? (
              <div className="border border-[#7C2D36] bg-[#16283D] p-4 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Berkas pengajuan atas nama <strong>{company}</strong> ({topic}) dicatat dengan
                  nomor referensi <strong className="font-mono text-[#FCA5A5]">{refCode}</strong>.
                </span>
              </div>
            ) : (
              <button
                type="submit"
                className="min-h-[48px] w-full bg-[#7C2D36] font-semibold text-sm text-white hover:bg-[#963843] transition-colors"
              >
                Terbitkan Nomor Referensi Konsultasi
              </button>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
