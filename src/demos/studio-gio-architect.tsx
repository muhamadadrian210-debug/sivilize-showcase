'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Layers, Minus, Plus, Ruler } from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'studio-gio-architect';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Survei Lahan & Briefing Kebutuhan Ruang',
    desc: 'Pengukuran kontur tapak di Kupang, orientasi angin timur dan cahaya matahari sore, serta penetapan batas anggaran klien.',
  },
  {
    step: '02',
    title: 'Konsep Denah & Visualisasi 3D Eksterior-Interior',
    desc: 'Penyusunan sirkulasi udara silang tropis, tata letak ruang, dan tampilan material nyata yang dapat dikoreksi.',
  },
  {
    step: '03',
    title: 'Gambar Kerja Teknis (DED) & Rencana Anggaran Biaya (RAB)',
    desc: 'Detail struktur beton/baja, titik instalasi plumbing & kelistrikan lengkap siap dipakai tukang di lapangan.',
  },
  {
    step: '04',
    title: 'Pengawasan Berkala atau Kontrak Rancang Bangun',
    desc: 'Pendampingan pengecekan besi, pasangan bata, hingga serah terima akhir bangunan.',
  },
];

const CAPABILITY_ROWS = [
  {
    idx: '01',
    scope: 'Perencanaan Arsitektur Tropis',
    detail: 'Desain hunian tinggal, vila pesisir, dan fasilitas komersial yang beradaptasi dengan panas dan angin timur Kota Kupang.',
  },
  {
    idx: '02',
    scope: 'Dokumen Gambar Kerja (DED) & RAB',
    detail: 'Rincian struktur tulangan, plumbing, dan kelistrikan lengkap disertai rincian harga bahan dan upah lokal NTT.',
  },
  {
    idx: '03',
    scope: 'Desain Interior Klinik, Kantor & Komersial',
    detail: 'Penataan pencahayaan alami, akustik ruang tunggu, serta pemilihan finishing interior berumur panjang.',
  },
  {
    idx: '04',
    scope: 'Kontrak Rancang Bangun (Design & Build)',
    detail: 'Pelaksanaan pembangunan fisik menyeluruh dengan pengawasan rutin dari arsitek perencana hingga serah terima kunci.',
  },
];

const MATERIAL_PLATES = [
  {
    id: 'tropis-hunian',
    category: 'Hunian Tropis',
    title: 'Villa Kayu & Beton Ekspos Oesapa',
    area: '240 m2',
    materials: 'Batu alam karang Timor, kayu jati lokal finition doff, plafon gypsum lembap.',
    image: DEMO_IMAGES.gioHero,
  },
  {
    id: 'interior-komersial',
    category: 'Interior & Kantor',
    title: 'Kantor & Ruang Tunggu Minimalis Fatululi',
    area: '180 m2',
    materials: 'Panel akustik kisi kayu, teraso cor lantai matte, pencahayaan linear indirect.',
    image: DEMO_IMAGES.gioInterior,
  },
  {
    id: 'fasad-klinik',
    category: 'Hunian Tropis',
    title: 'Paviliun Tamu & Teras Teduh Liliba',
    area: '150 m2',
    materials: 'Bata ekspose kerawang angin, lantai semen aci halus, bukaan jendela penuh.',
    image: DEMO_IMAGES.gioHero,
  },
];

const DESIGN_PACKAGES = [
  { id: 'desain', label: 'Paket Gambar Kerja & 3D Saja', ratePerM2: 185000 },
  { id: 'bangun-standar', label: 'Rancang & Bangun Spesifikasi Standar', ratePerM2: 4600000 },
  { id: 'bangun-premium', label: 'Rancang & Bangun Spesifikasi Arsitektural', ratePerM2: 6400000 },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export function StudioGioArchitectDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [galleryCat, setGalleryCat] = useState<'Semua' | 'Hunian Tropis' | 'Interior & Kantor'>('Semua');
  const [pkgId, setPkgId] = useState('desain');
  const [areaM2, setAreaM2] = useState(140);

  const visiblePlates =
    galleryCat === 'Semua'
      ? MATERIAL_PLATES
      : MATERIAL_PLATES.filter((m) => m.category === galleryCat);

  const activePkg = DESIGN_PACKAGES.find((p) => p.id === pkgId) ?? DESIGN_PACKAGES[0];
  const estimatedCost = activePkg.ratePerM2 * areaM2;

  const handleBookArch = () => {
    saveDraft(SLUG, {
      itemTitle: `${activePkg.label} (${areaM2} m2)`,
      details: `Tarif acuan ${formatRp(activePkg.ratePerM2)}/m2 | Lokasi Kupang & NTT`,
      estimatedTotal: formatRp(estimatedCost),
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
    <div className="min-h-screen bg-white font-jakarta text-[#1C1917]">
      {/* Pure Gallery Minimalist Header (0px) */}
      <header className="sticky top-0 z-40 border-b border-stone-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={40} />
            <span className="hidden md:inline text-xs text-stone-600 border-l border-stone-300 pl-3">
              CV. Gio Architect / Kota Kupang
            </span>
          </Link>

          <nav aria-label="Navigasi Studio Gio" className="flex flex-wrap items-center gap-1 sm:gap-3">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border-b-2 px-2.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'border-[#9A4407] text-[#9A4407] font-bold'
                      : 'border-transparent text-stone-700 hover:text-[#1C1917]'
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
            {/* Agency Grid Minimalist Hero */}
            <section className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 space-y-8 border-b border-stone-300">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <h1 className="font-cormorant text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-[#1C1917] sm:text-6xl text-balance">
                    Arsitektur yang sejuk, jujur pada material Timor, dan siap bangun.
                  </h1>
                </div>
                <div className="lg:col-span-4 space-y-4 text-xs sm:text-sm text-stone-700 border-l border-stone-300 pl-5">
                  <div className="text-xs font-semibold text-[#9A4407]">
                    Jl. Cak Doko No. 53, Oetete, Kota Kupang
                  </div>
                  <p className="leading-relaxed">
                    Merancang hunian tropis, klinik, kantor, dan ruang komersial dengan dokumen gambar kerja DED &amp; RAB transparan.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#1C1917] px-4 text-xs font-semibold text-white hover:bg-[#9A4407] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Kalkulator m2</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/kontak`}
                      className="inline-flex min-h-[42px] items-center border border-stone-400 px-4 text-xs font-semibold hover:border-[#1C1917]"
                    >
                      Konsultasi Tapak
                    </Link>
                  </div>
                </div>
              </div>

              <div className="aspect-[21/9] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                <img
                  src={DEMO_IMAGES.gioHero}
                  alt="Karya Hunian Tropis Studio Gio Architect Kupang"
                  className="h-full w-full object-cover"
                />
              </div>
            </section>

            {/* Full-Width Hairline Horizontal Capability Index */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-6 border-b border-stone-300">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <h2 className="font-cormorant text-3xl sm:text-4xl font-bold">Lingkup Jasa Biro</h2>
                <Link
                  href={`/demo/${SLUG}/tentang`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A4407] underline underline-offset-4"
                >
                  <span>Lihat 4 Tahap Kerja Studio</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="divide-y divide-stone-300 border-t border-b border-stone-300">
                {CAPABILITY_ROWS.map((row) => (
                  <div key={row.idx} className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline">
                    <div className="sm:col-span-1 font-mono text-xs font-bold text-[#9A4407]">{row.idx}</div>
                    <div className="sm:col-span-4 font-cormorant text-2xl font-bold">{row.scope}</div>
                    <div className="sm:col-span-7 text-sm leading-relaxed text-stone-700">{row.detail}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Asymmetric 7/5 Editorial Interior & Material Plates */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.gioInterior}
                    alt="Interior Minimalis Studio Gio Architect Kupang"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="text-xs font-semibold text-[#9A4407]">Filosofi Material Timor</div>
                  <h2 className="font-cormorant text-3xl font-bold leading-snug">
                    Batu karang Timor, kayu lokal, dan penghawaan silang untuk iklim kering.
                  </h2>
                  <p className="text-sm leading-relaxed text-stone-700">
                    Desain yang baik menekan biaya pendingin udara jangka panjang sekaligus tetap
                    nyaman ditempati seluruh keluarga dan tim kerja sepanjang musim panas Kupang.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[42px] items-center border border-[#1C1917] px-5 text-xs font-semibold hover:bg-[#1C1917] hover:text-white transition-colors duration-150"
                    >
                      Telusuri Galeri Material Proyek
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/kontak`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#9A4407] px-5 text-xs font-semibold text-white hover:bg-[#78350F] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Konsultasi Lahan</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-stone-300 pb-6 space-y-3">
              <div className="text-xs font-semibold text-[#9A4407]">Profil Perusahaan Arsitektur</div>
              <h1 className="font-cormorant text-4xl font-bold">
                CV. Gio Architect Kupang: Alur Kerja Transparan
              </h1>
              <p className="text-base leading-relaxed text-stone-700 max-w-[65ch]">
                Studio Gio Architect berfokus pada perancangan bangunan yang selaras dengan kondisi tapak,
                angin timur, dan ketersediaan tukang serta material di Nusa Tenggara Timur. Setiap proyek
                dibagi menjadi empat tahapan jelas dengan luaran gambar terukur.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-stone-300 p-6 space-y-2">
                <h2 className="font-cormorant text-2xl font-bold">Visi Praktik</h2>
                <p className="text-sm leading-relaxed text-stone-700">
                  Menciptakan ruang tinggal dan fasilitas publik di NTT yang nyaman secara termal,
                  jujur secara struktur, dan tetap relevan melampaui tren jangka pendek.
                </p>
              </div>
              <div className="border border-stone-300 p-6 space-y-2">
                <h2 className="font-cormorant text-2xl font-bold">Misi Studio</h2>
                <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
                  <li>Menghasilkan Gambar Kerja (DED) detail yang mudah dibaca oleh pelaksana proyek di lapangan.</li>
                  <li>Menjaga keselarasan antara estetika desain dan batas anggaran pemilik bangunan melalui RAB terbuka.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {WORKFLOW_STEPS.map((w) => (
                <article key={w.step} className="border border-stone-300 p-6 space-y-2">
                  <div className="font-mono text-sm font-bold text-[#9A4407]">Tahap {w.step}</div>
                  <h2 className="font-cormorant text-2xl font-bold">{w.title}</h2>
                  <p className="text-sm leading-relaxed text-stone-700">{w.desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-stone-300 pb-5">
              <h1 className="font-cormorant text-4xl font-bold">
                Kalkulator Estimasi Jasa Desain &amp; Bangun per m2
              </h1>
              <p className="mt-1.5 text-sm text-stone-700">
                Pilih paket layanan dan tentukan rencana luas bangunan untuk menyusun estimasi awal investasi proyek.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-4">
                {DESIGN_PACKAGES.map((pkg) => {
                  const active = pkg.id === activePkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setPkgId(pkg.id)}
                      className={`w-full border p-5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-2 border-[#9A4407] bg-stone-50'
                          : 'border-stone-300 bg-white hover:border-[#1C1917]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-cormorant text-xl font-bold">{pkg.label}</span>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#9A4407]">
                          {formatRp(pkg.ratePerM2)} / m2
                        </span>
                      </div>
                    </button>
                  );
                })}

                <div className="border border-stone-300 bg-stone-50 p-5 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                      <Ruler className="h-4 w-4 text-[#9A4407]" />
                      <span>Luas Rencana Bangunan (m2)</span>
                    </div>
                    <div className="text-xs text-stone-600 mt-0.5">Klik tombol + / - kelipatan 20 m2</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Kurangi luas 20 m2"
                      onClick={() => setAreaM2((a) => Math.max(40, a - 20))}
                      className="flex h-10 w-10 items-center justify-center border border-stone-400 bg-white"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-20 text-center font-mono text-base font-bold tabular-nums">
                      {areaM2} m2
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah luas 20 m2"
                      onClick={() => setAreaM2((a) => Math.min(2000, a + 20))}
                      className="flex h-10 w-10 items-center justify-center border border-stone-400 bg-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-5 border border-[#1C1917] bg-white p-6 space-y-5">
                <div className="border-b border-stone-200 pb-3">
                  <div className="text-xs font-bold text-[#9A4407]">Estimasi Anggaran Proyek</div>
                  <h2 className="font-cormorant text-2xl font-bold mt-0.5">{activePkg.label}</h2>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-stone-700">
                    <span>Luas Bangunan</span>
                    <span className="font-mono font-bold tabular-nums">{areaM2} m2</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Harga Satuan</span>
                    <span className="font-mono font-bold tabular-nums">{formatRp(activePkg.ratePerM2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold">
                    <span>Total Estimasi</span>
                    <span className="font-mono text-xl text-[#9A4407] tabular-nums">
                      {formatRp(estimatedCost)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-3 text-xs text-stone-600 space-y-1">
                  <div className="font-bold text-[#1C1917]">Pembayaran Termin Desain:</div>
                  <div>30% DP Konsep | 40% Acc 3D | 30% Serah Terima Gambar Kerja &amp; RAB</div>
                </div>

                <button
                  type="button"
                  onClick={handleBookArch}
                  className="min-h-[48px] w-full bg-[#1C1917] text-sm font-bold text-white hover:bg-[#9A4407] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Konsultasikan Anggaran &amp; Tapak
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 border-b border-stone-300 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-cormorant text-4xl font-bold">
                  Arsip Karya &amp; Spesifikasi Material Bangunan
                </h1>
                <p className="mt-1 text-sm text-stone-700">
                  Telusuri palet material tahan iklim NTT pada karya hunian dan interior Studio Gio.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'Hunian Tropis', 'Interior & Kantor'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryCat(cat)}
                    className={`min-h-[44px] border px-4 text-xs font-bold ${
                      galleryCat === cat
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-stone-300 bg-white text-[#1C1917]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {visiblePlates.map((plate) => (
                <article key={plate.id} className="border border-stone-300 bg-white flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/10">
                    <img src={plate.image} alt={plate.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#9A4407] font-semibold">
                        <span>{plate.category}</span>
                        <span className="font-mono">{plate.area}</span>
                      </div>
                      <h2 className="font-cormorant text-2xl font-bold mt-1">{plate.title}</h2>
                      <p className="mt-2 text-xs leading-relaxed text-stone-700 flex items-start gap-1.5">
                        <Layers className="h-3.5 w-3.5 shrink-0 mt-0.5 text-stone-500" />
                        <span>{plate.materials}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        saveDraft(SLUG, {
                          itemTitle: `Referensi Gaya: ${plate.title}`,
                          details: `Material acuan: ${plate.materials}`,
                          estimatedTotal: 'Menyesuaikan luas lahan & RAB',
                          updatedAt: new Date().toISOString(),
                        });
                        router.push(`/demo/${SLUG}/kontak`);
                      }}
                      className="min-h-[42px] w-full border border-[#1C1917] text-xs font-bold hover:bg-[#1C1917] hover:text-white active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Konsultasi Gaya Ini
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <KontakBookingSection
            slug={SLUG}
            brandName={showcase.brandName}
            prefix="GIO"
            theme="light"
            radiusClass="rounded-none"
            accentBgClass="bg-[#9A4407] hover:bg-[#78350F]"
            headingFontClass="font-cormorant"
            address="Jl. Cak Doko No. 53, Oetete, Kec. Oebobo, Kota Kupang, NTT"
            hours="Senin - Sabtu, 09.00 - 17.30 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Konsultasi Tapak & Pengajuan Desain"
            pageIntro="Jadwalkan pertemuan bersama arsitek utama kami di Kota Kupang atau kirimkan ukuran lahan Anda."
            formTitle="Formulir Konsultasi Awal Arsitektur"
            nameLabel="Nama Pemilik Lahan / Proyek"
            namePlaceholder="Contoh: Bpk. Andre / Klinik Kesehatan Kupang"
            dateLabel="Usulan Tanggal Pertemuan"
            notesPlaceholder="Tuliskan ukuran panjang x lebar tanah (misal 15m x 20m), jumlah lantai yang diinginkan, dan perkiraan lokasi di Kupang..."
            submitLabel="Daftarkan Jadwal Konsultasi Arsitek"
            defaultSummary="Paket Gambar Kerja & 3D (140 m2)"
            defaultTotal="Rp 25.900.000"
            highlights={[
              'Bawa fotokopi gambar situasi/sertifikat tanah saat pertemuan pertama.',
              'Konsultasi awal mengenai arah matahari dan sirkulasi udara tropis tidak dikenakan biaya.',
            ]}
          />
        )}
      </main>

      {/* Pure Minimalist Colophon Footer */}
      <footer className="border-t border-stone-300 bg-[#FAFAF9] text-stone-700 text-xs">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={32} />
            <div>
              <div className="font-cormorant text-lg font-bold text-[#1C1917]">Studio Gio Architect</div>
              <div className="text-stone-600">Jl. Cak Doko No. 53, Oetete, Kota Kupang, NTT</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            {navItems.map((n) => (
              <Link key={n.key} href={n.href} className="hover:text-[#9A4407] underline-offset-4 hover:underline">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
