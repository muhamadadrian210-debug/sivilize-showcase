'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, FileText, HardHat, Ruler } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

type Sector = 'Semua' | 'Gedung Instansi' | 'Jalan & Beton' | 'Sumber Daya Air';

interface ProjectRow {
  code: string;
  name: string;
  sector: Exclude<Sector, 'Semua'>;
  regency: string;
  year: number;
  valueBillion: string;
}

const PROJECTS: ProjectRow[] = [
  {
    code: 'STP-2025-01',
    name: 'Rehabilitasi Jalan Arteri & Drainase Kelapa Lima',
    sector: 'Jalan & Beton',
    regency: 'Kota Kupang',
    year: 2025,
    valueBillion: 'Rp 14,8 M',
  },
  {
    code: 'STP-2025-03',
    name: 'Pembangunan Gedung Layanan Terpadu 4 Lantai',
    sector: 'Gedung Instansi',
    regency: 'Kab. Kupang',
    year: 2025,
    valueBillion: 'Rp 22,3 M',
  },
  {
    code: 'STP-2024-08',
    name: 'Penguatan Struktur Bendung & Saluran Irigasi Primer',
    sector: 'Sumber Daya Air',
    regency: 'TTS',
    year: 2024,
    valueBillion: 'Rp 11,4 M',
  },
  {
    code: 'STP-2024-02',
    name: 'Peningkatan Ruas Jalan Timor Raya Oeba',
    sector: 'Jalan & Beton',
    regency: 'Kota Kupang',
    year: 2024,
    valueBillion: 'Rp 18,2 M',
  },
];

export function PtSuryaTimorPerdanaDemo({ page }: { page: DemoSubpage }) {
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
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      <DemoHeader
        slug="pt-surya-timor-perdana"
        brandName="PT Surya Timor Perdana"
        subtitle="Jl. Timor Raya No. 219, Oeba, Kelapa Lima"
        serviceTabLabel="Proyek & RFQ"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 bg-[#0F172A] text-white flex items-center justify-center font-mono font-bold text-xs">
            STP
          </div>
        }
        headerClassName="border-slate-900 bg-white/95"
        titleClassName="font-space font-bold text-sm sm:text-base text-[#0F172A]"
        subtitleClassName="font-mono text-slate-600"
        activeTabClassName="bg-[#0F172A] text-white"
        inactiveTabClassName="text-slate-800 hover:bg-slate-100"
        ctaClassName="bg-[#EA580C] text-white hover:bg-[#C2410C]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <>
            <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 border-b border-slate-200">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 border border-slate-900 px-3 py-1 font-mono text-xs font-semibold mb-4">
                    <HardHat className="h-4 w-4 text-[#EA580C]" />
                    <span>Konstruksi Sipil | Kualifikasi Proyek NTT</span>
                  </div>
                  <h1 className="font-space text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance break-words min-w-0">
                    Pekerjaan struktur gedung, jalan, dan bangunan air di Nusa Tenggara Timur.
                  </h1>
                  <p className="mt-4 text-base text-slate-700 leading-relaxed max-w-[65ch] text-pretty">
                    Berbasis di Jalan Timor Raya No. 219 Oeba, Kota Kupang, PT Surya Timor Perdana
                    berfokus pada ketepatan mutu beton, manajemen K3 lapangan, dan jadwal serah
                    terima terukur.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/demo/pt-surya-timor-perdana/layanan"
                      className="inline-flex min-h-[44px] items-center bg-[#EA580C] px-5 text-sm font-bold text-white hover:bg-[#C2410C] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Lihat Tabel Proyek & Kirim RFQ
                    </Link>
                    <Link
                      href="/demo/pt-surya-timor-perdana/kontak"
                      className="inline-flex min-h-[44px] items-center border border-slate-900 px-5 text-sm font-bold text-slate-900 hover:bg-slate-100 active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Alamat Kantor Oeba
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-slate-900 ring-1 ring-inset ring-black/10">
                    <img
                      src={DEMO_IMAGES.suryaBuilding}
                      alt="Konstruksi gedung struktur beton dan crane proyek"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
              <h2 className="font-space text-2xl sm:text-3xl font-bold mb-6">
                Dokumentasi Bidang Konstruksi
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { src: DEMO_IMAGES.suryaBuilding, title: 'Gedung Instansi & Komersial', desc: 'Struktur bertingkat, arsitektur fasad, dan utilitas gedung.' },
                  { src: DEMO_IMAGES.suryaRoad, title: 'Jalan, Beton & Drainase', desc: 'Pengerasan struktur jalan, fondasi beton bertulang, dan trotoar.' },
                  { src: DEMO_IMAGES.suryaWater, title: 'Bendung & Sumber Daya Air', desc: 'Konstruksi bendung sungai, saluran irigasi, dan pengaman tebing.' },
                ].map((item) => (
                  <div key={item.title} className="border border-slate-300 bg-white overflow-hidden">
                    <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                      <img src={item.src} alt={item.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-space text-lg font-bold">{item.title}</h3>
                      <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-12">
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="font-space text-3xl font-bold">Portofolio Proyek & Penawaran</h1>
                  <p className="text-sm text-slate-600 mt-1">
                    Saring contoh kontrak berdasarkan klasifikasi sektor sipil.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['Semua', 'Gedung Instansi', 'Jalan & Beton', 'Sumber Daya Air'] as Sector[]).map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSector(item)}
                        className={`min-h-[44px] px-3.5 text-xs font-mono font-semibold border active:scale-[0.96] transition-transform duration-150 ease-out ${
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
                      <th className="p-3.5">Kode</th>
                      <th className="p-3.5">Pekerjaan</th>
                      <th className="p-3.5">Sektor</th>
                      <th className="p-3.5">Wilayah</th>
                      <th className="p-3.5">Tahun</th>
                      <th className="p-3.5 text-right">Nilai</th>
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
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-slate-200 pt-10">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#EA580C]">
                  <FileText className="h-4 w-4" />
                  <span>Permintaan Penawaran RAB</span>
                </div>
                <h2 className="font-space text-2xl sm:text-3xl font-bold">
                  Ajukan Undangan Tender atau Survei Lokasi
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Kirimkan ringkasan ruang lingkup proyek agar tim estimator menyiapkan rincian RAB
                  awal.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRfqSent(true);
                }}
                className="lg:col-span-7 border border-slate-900 p-6 bg-slate-50 space-y-4"
              >
                <div>
                  <label htmlFor="stp-agency" className="block font-mono text-xs font-bold mb-1.5">
                    Nama Instansi atau Perusahaan
                  </label>
                  <input
                    id="stp-agency"
                    type="text"
                    required
                    value={agency}
                    onChange={(e) => {
                      setAgency(e.target.value);
                      setRfqSent(false);
                    }}
                    placeholder="Contoh: Dinas PUPR / PT Swasta"
                    className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-base sm:text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="stp-scope" className="block font-mono text-xs font-bold mb-1.5">
                      Klasifikasi Pekerjaan
                    </label>
                    <select
                      id="stp-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-base sm:text-sm"
                    >
                      <option>Konstruksi Gedung & Struktur</option>
                      <option>Pekerjaan Jalan & Drainase</option>
                      <option>Bangunan Air & Irigasi</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="stp-budget" className="block font-mono text-xs font-bold mb-1.5">
                      Estimasi Pagu
                    </label>
                    <select
                      id="stp-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="min-h-[44px] w-full border border-slate-400 bg-white px-3 text-base sm:text-sm"
                    >
                      <option>Rp 1 M - Rp 5 M</option>
                      <option>Rp 5 M - Rp 15 M</option>
                      <option>Di atas Rp 15 M</option>
                    </select>
                  </div>
                </div>
                {rfqSent ? (
                  <div className="border border-emerald-700 bg-emerald-50 p-4 text-sm text-emerald-950 flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Permintaan untuk <strong>{agency}</strong> ({scope}, pagu {budget}) dicatat
                      sebagai simulasi <strong className="font-mono">RFQ-STP-2026</strong>.
                    </span>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="min-h-[48px] w-full bg-[#0F172A] text-white font-mono text-sm font-bold hover:bg-[#EA580C] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Kirim Permintaan Penawaran
                  </button>
                )}
              </form>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-space text-3xl sm:text-4xl font-bold">
                Profil & Alamat Kantor Oeba
              </h1>
              <p className="text-sm text-slate-700 leading-relaxed max-w-[65ch]">
                Kantor operasional PT Surya Timor Perdana berlokasi di koridor Jalan Timor Raya,
                Kelapa Lima, guna memudahkan mobilisasi material dan koordinasi proyek di Kupang.
              </p>
              <div className="border border-slate-900 bg-slate-50 p-5 space-y-2 text-sm">
                <div>
                  <strong>Alamat:</strong> Jl. Timor Raya No. 219, Oeba, Kec. Kelapa Lima, Kota Kupang
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Ruler className="h-4 w-4 text-[#EA580C]" />
                  <span>Jam Operasional Kantor: Senin - Sabtu, 08.00 - 17.00 WITA</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden border border-slate-900 ring-1 ring-inset ring-black/10">
              <img
                src={DEMO_IMAGES.suryaRoad}
                alt="Pekerjaan fondasi struktur beton di lapangan"
                className="h-full w-full object-cover"
              />
            </div>
          </section>
        )}
      </main>

      <DemoFooter
        slug="pt-surya-timor-perdana"
        brandName="PT Surya Timor Perdana"
        address="Jl. Timor Raya No. 219, Oeba, Kec. Kelapa Lima, Kota Kupang, NTT"
        mapsQuery="PT+Surya+Timor+Perdana+Kupang"
        serviceTabLabel="Proyek & RFQ"
        footerClassName="border-slate-300 bg-slate-100 text-slate-900"
        linkClassName="text-[#C2410C] hover:text-slate-950"
        mutedClassName="text-slate-700"
      />
    </div>
  );
}
