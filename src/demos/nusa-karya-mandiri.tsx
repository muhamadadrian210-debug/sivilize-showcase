'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, FileText, HardHat, Ruler } from 'lucide-react';

type Sector = 'Semua' | 'Jalan & Jembatan' | 'Gedung Instansi' | 'Sumber Daya Air';

interface ProjectRow {
  code: string;
  name: string;
  sector: Exclude<Sector, 'Semua'>;
  regency: string;
  year: number;
  valueBillion: string;
  status: 'Selesai 100%' | 'Masa Pemeliharaan';
}

const PROJECTS: ProjectRow[] = [
  {
    code: 'NKM-2025-01',
    name: 'Peningkatan Struktur Jalan Arteri Kelapa Lima',
    sector: 'Jalan & Jembatan',
    regency: 'Kota Kupang',
    year: 2025,
    valueBillion: 'Rp 14,8 M',
    status: 'Selesai 100%',
  },
  {
    code: 'NKM-2025-04',
    name: 'Pembangunan Gedung Arsip & Layanan Terpadu 4 Lantai',
    sector: 'Gedung Instansi',
    regency: 'Kab. Kupang',
    year: 2025,
    valueBillion: 'Rp 22,3 M',
    status: 'Masa Pemeliharaan',
  },
  {
    code: 'NKM-2024-09',
    name: 'Rehabilitasi Bendung & Saluran Primer Irigasi Noelmina',
    sector: 'Sumber Daya Air',
    regency: 'TTS',
    year: 2024,
    valueBillion: 'Rp 11,4 M',
    status: 'Selesai 100%',
  },
  {
    code: 'NKM-2024-03',
    name: 'Penggantian Jembatan Rangka Baja Lintas Liliba',
    sector: 'Jalan & Jembatan',
    regency: 'Kota Kupang',
    year: 2024,
    valueBillion: 'Rp 19,6 M',
    status: 'Selesai 100%',
  },
  {
    code: 'NKM-2023-11',
    name: 'Konstruksi Poli Rawat Jalan RSUD Regional',
    sector: 'Gedung Instansi',
    regency: 'Belu',
    year: 2023,
    valueBillion: 'Rp 16,2 M',
    status: 'Selesai 100%',
  },
];

export function NusaKaryaMandiriDemo() {
  const [sector, setSector] = useState<Sector>('Semua');
  const [agency, setAgency] = useState('');
  const [scope, setScope] = useState('Konstruksi Gedung & Struktur');
  const [budget, setBudget] = useState('Rp 5 M - Rp 15 M');
  const [rfqSent, setRfqSent] = useState(false);

  const filtered = useMemo(() => {
    if (sector === 'Semua') return PROJECTS;
    return PROJECTS.filter((p) => p.sector === sector);
  }, [sector]);

  return (
    <div
      className="min-h-screen bg-white text-[#0F172A] pb-24"
      style={{
        backgroundImage:
          'linear-gradient(to right, #F1F5F9 1px, transparent 1px), linear-gradient(to bottom, #F1F5F9 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      {/* Header Kaku Korporat */}
      <header className="border-b border-slate-900 bg-white sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-[#0F172A] text-white flex items-center justify-center font-mono font-bold text-sm">
              NKM
            </div>
            <div>
              <div className="font-space font-bold text-sm sm:text-base tracking-tight">
                PT Nusa Karya Mandiri
              </div>
              <div className="font-mono text-[11px] text-slate-600">
                KONTRAKTOR SIPIL // KUALIFIKASI MENENGAH-BESAR
              </div>
            </div>
          </div>

          <a
            href="#rfq"
            className="inline-flex min-h-[44px] items-center bg-[#EA580C] px-4 text-xs sm:text-sm font-bold text-white hover:bg-[#C2410C] transition-colors"
          >
            Ajukan Undangan Tender
          </a>
        </div>
      </header>

      {/* Hero Arsitektural */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 border-b border-slate-300 bg-white/90">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 border border-slate-900 px-3 py-1 font-mono text-xs font-semibold mb-4">
              <HardHat className="h-4 w-4 text-[#EA580C]" />
              <span>SBUJK AKTIF | ISO 9001:2015 | SMK3</span>
            </div>
            <h1 className="font-space text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Eksekusi infrastruktur sipil presisi di seluruh Nusa Tenggara Timur.
            </h1>
            <p className="mt-4 text-base text-slate-700 leading-relaxed max-w-2xl">
              PT Nusa Karya Mandiri menangani pembangunan jalan aspal hotmix, jembatan rangka
              baja, gedung bertingkat instansi pemerintah, dan jaringan irigasi sejak 2016.
            </p>
          </div>

          <div className="lg:col-span-4 border border-slate-900 bg-slate-950 text-white p-5 font-mono text-xs space-y-3">
            <div className="text-[#FB923C] font-bold">DATA LEGALITAS PERUSAHAAN</div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">DOMISILI</span>
              <span>KELAPA LIMA, KUPANG</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">SBUJK</span>
              <span>BG004 & SI003</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">AMP & BATCHING</span>
              <span>KUPANG TIMUR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">ZERO ACCIDENT</span>
              <span>2021 - 2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabel Ledger Proyek */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 bg-white border-b border-slate-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-space text-2xl font-bold">Rekam Jejak Kontrak Proyek</h2>
            <p className="text-sm text-slate-600">
              Saring pengalaman kerja berdasarkan sub-klasifikasi pekerjaan sipil.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['Semua', 'Jalan & Jembatan', 'Gedung Instansi', 'Sumber Daya Air'] as Sector[]).map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSector(item)}
                  className={`min-h-[44px] px-3.5 text-xs font-mono font-semibold border transition-colors ${
                    sector === item
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-900">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white font-mono text-xs">
                <th className="p-3.5">KODE</th>
                <th className="p-3.5">NAMA PEKERJAAN</th>
                <th className="p-3.5">SEKTOR</th>
                <th className="p-3.5">WILAYAH</th>
                <th className="p-3.5">TAHUN</th>
                <th className="p-3.5 text-right">NILAI KONTRAK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filtered.map((row) => (
                <tr key={row.code} className="hover:bg-slate-50">
                  <td className="p-3.5 font-mono text-xs font-semibold text-[#C2410C]">
                    {row.code}
                  </td>
                  <td className="p-3.5 font-medium text-slate-900">{row.name}</td>
                  <td className="p-3.5 text-slate-700">{row.sector}</td>
                  <td className="p-3.5 text-slate-700">{row.regency}</td>
                  <td className="p-3.5 font-mono tabular-nums">{row.year}</td>
                  <td className="p-3.5 font-mono font-bold text-right tabular-nums">
                    {row.valueBillion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Form RFQ Penawaran RAB */}
      <section id="rfq" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#EA580C]">
              <FileText className="h-4 w-4" />
              <span>PERMINTAAN PENAWARAN & SURVEI LOKASI</span>
            </div>
            <h2 className="font-space text-3xl font-bold">
              Kirim Dokumen KAK atau Jadwalkan Peninjauan Lapangan
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Untuk kebutuhan tender swasta, BUMN, maupun instansi pemerintah daerah di NTT, tim
              estimator kami menyusun rincian RAB teknis dalam 3 hari kerja.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs font-mono text-slate-700">
              <Ruler className="h-4 w-4 text-[#EA580C]" />
              <span>Tersedia tim ukur topografi & uji lab beton independen</span>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRfqSent(true);
            }}
            className="lg:col-span-7 border border-slate-900 p-6 bg-slate-50 space-y-4"
          >
            <div>
              <label htmlFor="rfq-agency" className="block font-mono text-xs font-bold mb-1.5">
                NAMA INSTANSI / PERUSAHAAN
              </label>
              <input
                id="rfq-agency"
                type="text"
                required
                value={agency}
                onChange={(e) => {
                  setAgency(e.target.value);
                  setRfqSent(false);
                }}
                placeholder="Contoh: Dinas PUPR / PT Swasta Nasional"
                className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-scope" className="block font-mono text-xs font-bold mb-1.5">
                  KLASIFIKASI PEKERJAAN
                </label>
                <select
                  id="rfq-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-sm"
                >
                  <option>Konstruksi Gedung & Struktur</option>
                  <option>Pekerjaan Jalan & Drainase</option>
                  <option>Bangunan Air & Irigasi</option>
                </select>
              </div>
              <div>
                <label htmlFor="rfq-budget" className="block font-mono text-xs font-bold mb-1.5">
                  ESTIMASI PAGU ANGGARAN
                </label>
                <select
                  id="rfq-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-sm"
                >
                  <option>Rp 1 M - Rp 5 M</option>
                  <option>Rp 5 M - Rp 15 M</option>
                  <option>Di atas Rp 15 M</option>
                </select>
              </div>
            </div>

            {rfqSent ? (
              <div className="border border-emerald-700 bg-emerald-50 p-4 text-sm text-emerald-950 flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Permintaan penawaran untuk <strong>{agency || 'Proyek Anda'}</strong> ({scope},
                  pagu {budget}) tercatat dengan nomor registrasi{' '}
                  <strong className="font-mono">RFQ-NKM-804</strong>.
                </span>
              </div>
            ) : (
              <button
                type="submit"
                className="min-h-[48px] w-full bg-[#0F172A] text-white font-mono text-sm font-bold hover:bg-[#EA580C] transition-colors"
              >
                KIRIM PERMINTAAN PENAWARAN RAB
              </button>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
