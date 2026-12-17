'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, Compass, Layers, Ruler } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

interface ArchProject {
  id: string;
  title: string;
  location: string;
  area: string;
  type: string;
  concept: string;
  materials: string[];
  floorplanNotes: string;
  image: string;
}

const ARCH_WORKS: ArchProject[] = [
  {
    id: 'rumah-batu-kelapa-lima',
    title: 'Rumah Teras Batu Putih',
    location: 'Kelapa Lima, Kupang',
    area: '240 m2',
    type: 'Hunian Tropis Kering',
    concept:
      'Memecah massa bangunan menjadi dua sayap dengan lorong angin di tengah untuk meredam panas siang khas pesisir Timor.',
    materials: ['Batu alam karang lokal Kupang', 'Kusen kayu jati reklamasi', 'Atap pelana sirap bitumin'],
    floorplanNotes: '3 Kamar Tidur, ruang keluarga menyatu dengan teras taman kering, servis terpisah.',
    image: DEMO_IMAGES.griyaT65,
  },
  {
    id: 'kantor-koperasi-sikka',
    title: 'Paviliun Kantor Koperasi Sikka',
    location: 'Maumere, Flores',
    area: '410 m2',
    type: 'Komersial & Kantor',
    concept:
      'Mengadopsi proporsi atap teduh rumah adat dengan roster bata ekspos sebagai penyaring cahaya matahari barat.',
    materials: ['Roster terakota cetak lokal', 'Lantai beton poles', 'Kisi aluminium anti-korosi laut'],
    floorplanNotes: 'Area layanan publik di lantai dasar bebas kolom, ruang rapat terbuka di lantai dua.',
    image: DEMO_IMAGES.teduhHero,
  },
  {
    id: 'villa-savana-waingapu',
    title: 'Interior Ruang Teduh Waingapu',
    location: 'Waingapu, Sumba Timur',
    area: '185 m2',
    type: 'Interior & Hunian',
    concept:
      'Bukaan jendela tinggi memaksimalkan pencahayaan alami pagi sekaligus menjaga sirkulasi silang sepanjang hari.',
    materials: ['Lantai parket kayu jati', 'Plaster dinding kapur matte', 'Kabinet minimalis putih'],
    floorplanNotes: 'Ruang keluarga tanpa sekat menuju teras timur dengan pencahayaan tidak langsung.',
    image: DEMO_IMAGES.teduhInterior,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function RuangTeduhStudioDemo() {
  const [showSpecs, setShowSpecs] = useState(false);
  const [areaM2, setAreaM2] = useState(140);
  const [pkg, setPkg] = useState<'arsitektur' | 'desain-interior' | 'design-build'>('desain-interior');
  const [briefSaved, setBriefSaved] = useState(false);

  const estimate = useMemo(() => {
    const minPerM2 = pkg === 'arsitektur' ? 180000 : pkg === 'desain-interior' ? 320000 : 5200000;
    const maxPerM2 = pkg === 'arsitektur' ? 250000 : pkg === 'desain-interior' ? 450000 : 6800000;
    return {
      min: areaM2 * minPerM2,
      max: areaM2 * maxPerM2,
    };
  }, [areaM2, pkg]);

  return (
    <div className="min-h-screen bg-white text-[#18181B] pb-24">
      {/* Header Studio Minimalis */}
      <header className="border-b border-stone-200 bg-white sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 border border-zinc-900 grid grid-cols-2 gap-0.5 p-1">
              <span className="bg-zinc-900 block" />
              <span className="bg-[#B45309] block" />
              <span className="bg-stone-300 block" />
              <span className="bg-zinc-900 block" />
            </div>
            <span className="font-space font-bold tracking-tight text-base">
              Ruang Teduh Studio
            </span>
          </div>

          <a
            href="#estimator"
            className="inline-flex min-h-[44px] items-center rounded-full border border-zinc-900 px-4 text-xs sm:text-sm font-semibold hover:bg-zinc-900 hover:text-white transition-colors"
          >
            Hitung Biaya Desain
          </a>
        </div>
      </header>

      {/* Hero Editorial Studio */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-12 border-b border-stone-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-space uppercase tracking-[0.22em] text-[#9A4206] mb-4">
              Studio Arsitektur & Interior | Kota Kupang
            </p>
            <h1 className="font-cormorant text-5xl sm:text-6xl font-medium leading-[1.03]">
              Merancang ruang yang sejuk, jujur pada material, dan tahan iklim tropis timur.
            </h1>
            <p className="mt-5 text-base text-zinc-600 max-w-2xl leading-relaxed">
              Setiap proyek di NTT menghadapi matahari terik, angin kering, dan ketersediaan tukang
              lokal. Kami merancang detail bangunan yang masuk akal dibangun dan nyaman dihuni.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone-200 shadow-sm">
              <img
                src={DEMO_IMAGES.teduhHero}
                alt="Eksterior arsitektur karya Ruang Teduh Studio"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Galeri Karya dengan Pengalih Spek Material */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 border-b border-stone-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-space text-2xl font-bold">Karya Terpilih</h2>
            <p className="text-sm text-zinc-600">
              Ubah tampilan untuk memeriksa spesifikasi material dan organisasi ruang.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSpecs((prev) => !prev)}
            className={`min-h-[44px] inline-flex items-center gap-2 rounded-full px-4 text-sm font-semibold border transition-colors ${
              showSpecs
                ? 'bg-[#B45309] text-white border-[#B45309]'
                : 'bg-stone-100 text-zinc-900 border-stone-300 hover:bg-stone-200'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>{showSpecs ? 'Sembunyikan Spek Material' : 'Tampilkan Spek Material & Denah'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARCH_WORKS.map((work, idx) => (
            <article
              key={work.id}
              className="rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone-200">
                  <img
                    src={work.image}
                    alt={`${work.title} - ${work.location}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-space text-zinc-500 mb-3">
                    <span>0{idx + 1} / {work.area}</span>
                    <span className="text-[#9A4206] font-semibold">{work.type}</span>
                  </div>
                  <h3 className="font-cormorant text-2xl font-semibold">{work.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1">{work.location}</p>
                  <p className="mt-3 text-sm text-zinc-700 leading-relaxed">{work.concept}</p>

                  {showSpecs && (
                    <div className="mt-4 pt-4 border-t border-stone-200 space-y-2 text-xs">
                      <div className="font-bold text-zinc-900">Material Utama:</div>
                      <ul className="space-y-1 text-zinc-700">
                        {work.materials.map((m) => (
                          <li key={m}>- {m}</li>
                        ))}
                      </ul>
                      <div className="font-bold text-zinc-900 pt-1">Catatan Denah:</div>
                      <p className="text-zinc-700">{work.floorplanNotes}</p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Estimator Biaya Desain & Bangun */}
      <section id="estimator" className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="rounded-3xl bg-stone-100 border border-stone-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-space font-bold uppercase tracking-wider text-[#9A4206]">
              <Ruler className="h-4 w-4" />
              <span>Kalkulator Estimasi Jasa Studio</span>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <label htmlFor="arch-area">Perkiraan Luas Bangunan</label>
                <span className="font-space tabular-nums">{areaM2} m2</span>
              </div>
              <input
                id="arch-area"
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

            <div>
              <span className="block text-sm font-semibold mb-2">Lingkup Layanan</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'arsitektur', label: 'Gambar Arsitektur' },
                  { id: 'desain-interior', label: 'Arsitektur + Interior' },
                  { id: 'design-build', label: 'Design & Build Penuh' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setPkg(opt.id as 'arsitektur' | 'desain-interior' | 'design-build');
                      setBriefSaved(false);
                    }}
                    className={`min-h-[48px] rounded-xl px-3 text-xs font-semibold border transition-colors ${
                      pkg === opt.id
                        ? 'bg-[#18181B] text-white border-[#18181B]'
                        : 'bg-white text-zinc-800 border-stone-300 hover:border-zinc-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#18181B] text-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-400 uppercase tracking-wider">
                <Compass className="h-4 w-4 text-[#F59E0B]" />
                <span>Rentang Estimasi Biaya</span>
              </div>
              <div className="mt-4 text-xs text-stone-300">
                Luas {areaM2} m2 ({pkg.replace('-', ' & ')})
              </div>
              <div className="mt-2 font-space text-2xl sm:text-3xl font-bold text-[#FBBF24] tabular-nums">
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
                  <span>
                    Brief awal {areaM2} m2 tersimpan. Tim arsitek siap berdiskusi soal kondisi
                    lahan dan orientasi matahari di lokasi Anda.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBriefSaved(true)}
                  className="w-full min-h-[48px] rounded-xl bg-[#B45309] font-semibold text-sm text-white hover:bg-[#9A4206] transition-colors"
                >
                  Simpan Estimasi & Minta Pertemuan
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
