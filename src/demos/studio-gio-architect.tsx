'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Compass, Layers, Ruler } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

interface ArchWork {
  id: string;
  title: string;
  location: string;
  area: string;
  type: string;
  concept: string;
  materials: string[];
  image: string;
}

const ARCH_WORKS: ArchWork[] = [
  {
    id: 'hunian-kupang',
    title: 'Rumah Tinggal Bukaan Silang Kupang',
    location: 'Kota Kupang, NTT',
    area: '240 m2',
    type: 'Hunian Tropis',
    concept: 'Mengoptimalkan orientasi bukaan terhadap angin laut sambil meredam paparan matahari barat.',
    materials: ['Dinding bata ringan plaster halus', 'Kusen kayu tahan panas', 'Pelindung teras lebar'],
    image: DEMO_IMAGES.gioHero,
  },
  {
    id: 'interior-oebobo',
    title: 'Tata Ruang Interior Ruang Keluarga',
    location: 'Oebobo, Kupang',
    area: '185 m2',
    type: 'Desain Interior',
    concept: 'Bukaan jendela tinggi untuk cahaya alami di pagi hari dengan palet kayu hangat dan dinding terang.',
    materials: ['Parket kayu hangat', 'Kabinet minimalis tanpa sekat berat', 'Pencahayaan tidak langsung'],
    image: DEMO_IMAGES.gioInterior,
  },
  {
    id: 'komersial-fasad',
    title: 'Gedung Usaha & Kantor Wilayah',
    location: 'Kelapa Lima, Kupang',
    area: '410 m2',
    type: 'Komersial',
    concept: 'Tata letak area layanan publik di lantai dasar dan ruang rapat tenang di lantai atas.',
    materials: ['Struktur beton ekspos terukur', 'Kisi peneduh eksterior', 'Area parkir terpadu'],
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

export function StudioGioArchitectDemo({ page }: { page: DemoSubpage }) {
  const [showSpecs, setShowSpecs] = useState(false);
  const [areaM2, setAreaM2] = useState(140);
  const [pkg, setPkg] = useState<'arsitektur' | 'desain-interior' | 'design-build'>('desain-interior');
  const [briefSaved, setBriefSaved] = useState(false);
  const [briefSubmitted, setBriefSubmitted] = useState(false);

  const estimate = useMemo(() => {
    const minRate = pkg === 'arsitektur' ? 180000 : pkg === 'desain-interior' ? 320000 : 5200000;
    const maxRate = pkg === 'arsitektur' ? 250000 : pkg === 'desain-interior' ? 450000 : 6800000;
    return { min: areaM2 * minRate, max: areaM2 * maxRate };
  }, [areaM2, pkg]);

  return (
    <div className="min-h-screen bg-white text-[#18181B] flex flex-col">
      <DemoHeader
        slug="studio-gio-architect"
        brandName="Studio Gio Architect Kupang"
        subtitle="Arsitektur Gedung, Hunian Tropis & Lanskap NTT"
        serviceTabLabel="Karya & Estimasi"
        page={page}
        logo={
          <div className="h-8 w-8 shrink-0 border border-zinc-900 grid grid-cols-2 gap-0.5 p-1">
            <span className="bg-zinc-900 block" />
            <span className="bg-[#B45309] block" />
            <span className="bg-stone-300 block" />
            <span className="bg-zinc-900 block" />
          </div>
        }
        headerClassName="border-stone-200 bg-white/95"
        titleClassName="font-space font-bold text-base text-[#18181B]"
        subtitleClassName="text-zinc-600"
        activeTabClassName="bg-[#18181B] text-white"
        inactiveTabClassName="text-zinc-800 hover:bg-stone-100"
        ctaClassName="bg-[#B45309] text-white hover:bg-[#9A4206]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-stone-200 pb-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-space font-semibold text-[#9A4206] mb-3">
                  Praktik Perancangan Arsitektur & Lanskap Kupang
                </p>
                <h1 className="font-cormorant text-4xl sm:text-6xl font-semibold leading-[1.06] text-balance break-words min-w-0">
                  Arsitektur kontekstual untuk iklim panas pesisir dan tapak lokal NTT.
                </h1>
                <p className="mt-4 text-base text-zinc-600 leading-relaxed max-w-[65ch] text-pretty">
                  Konsep redesain Studio Gio Architect Kupang menampilkan portofolio gedung,
                  fasilitas komersial, serta interior dengan rincian material dan kalkulator
                  estimasi jasa desain berbasis luas meter persegi.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/demo/studio-gio-architect/layanan"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[#18181B] px-6 text-sm font-semibold text-white hover:bg-[#B45309] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Lihat Karya & Hitung Estimasi m2
                  </Link>
                  <Link
                    href="/demo/studio-gio-architect/kontak"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-zinc-900 px-6 text-sm font-semibold text-zinc-900 hover:bg-stone-100 active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Kirim Brief Tapak
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10 shadow-sm">
                  <img
                    src={DEMO_IMAGES.gioHero}
                    alt="Eksterior arsitektur modern Studio Gio Architect Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.gioInterior}
                  alt="Desain interior terang dan hangat karya arsitektur"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3">
                <h2 className="font-space text-2xl font-bold">Dari Konsep Hingga Gambar Kerja (DED)</h2>
                <p className="text-sm text-zinc-700 leading-relaxed max-w-[65ch]">
                  Perancangan mencakup kajian tapak, pemodelan 3D tata ruang, rencana struktur dan
                  utilitas agar mudah dieksekusi oleh kontraktor pelaksana di Kota Kupang.
                </p>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-12">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="font-space text-3xl font-bold">Karya Terpilih & Spesifikasi</h1>
                  <p className="text-sm text-zinc-600 mt-1">
                    Aktifkan toggle di samping untuk memeriksa catatan material utama tiap proyek.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSpecs((prev) => !prev)}
                  className={`min-h-[44px] inline-flex items-center gap-2 rounded-full px-4 text-sm font-semibold border active:scale-[0.96] transition-transform duration-150 ease-out ${
                    showSpecs
                      ? 'bg-[#B45309] text-white border-[#B45309]'
                      : 'bg-stone-100 text-zinc-900 border-stone-300'
                  }`}
                >
                  <Layers className="h-4 w-4" />
                  <span>{showSpecs ? 'Tutup Detail Material' : 'Tampilkan Detail Material'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ARCH_WORKS.map((work, idx) => (
                  <article
                    key={work.id}
                    className="rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                      <img src={work.image} alt={work.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between text-xs font-space text-zinc-500 mb-2">
                        <span>0{idx + 1} | {work.area}</span>
                        <span className="text-[#9A4206] font-semibold">{work.type}</span>
                      </div>
                      <h2 className="font-cormorant text-2xl font-semibold">{work.title}</h2>
                      <p className="text-xs text-zinc-500 mt-0.5">{work.location}</p>
                      <p className="mt-3 text-sm text-zinc-700 leading-relaxed">{work.concept}</p>
                      {showSpecs && (
                        <ul className="mt-4 pt-3 border-t border-stone-200 space-y-1 text-xs text-zinc-700">
                          {work.materials.map((m) => (
                            <li key={m}>- {m}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-stone-100 border border-stone-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2 text-xs font-space font-bold text-[#9A4206]">
                  <Ruler className="h-4 w-4" />
                  <span>Kalkulator Estimasi Jasa Desain & Bangun</span>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <label htmlFor="gio-area">Luas Bangunan Rencana</label>
                    <span className="font-space tabular-nums">{areaM2} m2</span>
                  </div>
                  <input
                    id="gio-area"
                    type="range"
                    min={45}
                    max={600}
                    step={5}
                    value={areaM2}
                    onChange={(e) => {
                      setAreaM2(Number(e.target.value));
                      setBriefSaved(false);
                    }}
                    className="w-full accent-[#B45309] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'arsitektur', label: 'Gambar Arsitektur' },
                    { id: 'desain-interior', label: 'Arsitektur + Interior' },
                    { id: 'design-build', label: 'Design & Build' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setPkg(opt.id as typeof pkg);
                        setBriefSaved(false);
                      }}
                      className={`min-h-[48px] rounded-xl px-3 text-xs font-semibold border ${
                        pkg === opt.id
                          ? 'bg-[#18181B] text-white border-[#18181B]'
                          : 'bg-white text-zinc-800 border-stone-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#18181B] text-white p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-400">
                    <Compass className="h-4 w-4 text-[#F59E0B]" />
                    <span>Rentang Estimasi Biaya</span>
                  </div>
                  <div className="mt-4 font-space text-2xl sm:text-3xl font-bold text-[#FBBF24] tabular-nums">
                    {formatIDR(estimate.min)}
                  </div>
                  <div className="text-xs text-stone-400 my-1">hingga</div>
                  <div className="font-space text-xl font-bold text-white tabular-nums">
                    {formatIDR(estimate.max)}
                  </div>
                </div>

                <div className="mt-6">
                  {briefSaved ? (
                    <div className="rounded-xl bg-zinc-800 border border-[#B45309] p-4 text-xs flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Estimasi untuk {areaM2} m2 tersimpan pada halaman demo.</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setBriefSaved(true)}
                      className="w-full min-h-[48px] rounded-xl bg-[#B45309] font-semibold text-sm text-white hover:bg-[#9A4206] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Simpan Simulasi Biaya
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-space text-3xl sm:text-4xl font-bold">
                Alur Kerja Studio & Konsultasi Lahan
              </h1>
              <p className="text-sm text-zinc-700 leading-relaxed max-w-[65ch]">
                Tahapan mencakup survei tapak di Kupang/NTT, konsep massa 3D, penyusunan gambar
                kerja arsitektur dan struktur, hingga pendampingan berkala selama pembangunan.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBriefSubmitted(true);
              }}
              className="lg:col-span-6 rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-space text-2xl font-bold">Kirim Ringkasan Lahan Proyek</h2>
              <div>
                <label htmlFor="gio-owner" className="block text-xs font-semibold mb-1.5">
                  Nama Pemilik Proyek
                </label>
                <input
                  id="gio-owner"
                  type="text"
                  required
                  placeholder="Contoh: Bpk. Yosep / Lokasi Oebobo"
                  className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base sm:text-sm"
                />
              </div>
              {briefSubmitted ? (
                <div className="rounded-xl bg-[#18181B] text-white p-4 text-sm">
                  Brief lahan proyek Anda dicatat pada halaman demo.
                </div>
              ) : (
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-xl bg-[#B45309] font-semibold text-sm text-white hover:bg-[#9A4206] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Kirim Brief Awal
                </button>
              )}
            </form>
          </section>
        )}
      </main>

      <DemoFooter
        slug="studio-gio-architect"
        brandName="Studio Gio Architect Kupang"
        address="Kota Kupang, Nusa Tenggara Timur"
        mapsQuery="Studio+Gio+Architect+Kupang"
        serviceTabLabel="Karya & Estimasi"
        footerClassName="border-stone-200 bg-stone-100 text-[#18181B]"
        linkClassName="text-[#9A4206] hover:text-[#18181B]"
        mutedClassName="text-zinc-600"
      />
    </div>
  );
}
