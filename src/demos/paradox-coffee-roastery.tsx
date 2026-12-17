'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Coffee,
  Flame,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Users,
  Wifi,
} from 'lucide-react';
import { DemoSubpage, getShowcaseBySlug } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { BrandLogo } from '@/components/BrandLogo';
import { saveDraft } from '@/lib/booking-store';
import { KontakBookingSection } from '@/components/KontakBookingSection';

const SLUG = 'paradox-coffee-roastery';

interface MenuItem {
  id: string;
  cat: 'Espresso & Milk' | 'Manual Brew' | 'Makanan';
  name: string;
  price: number;
  desc: string;
}

const MENU: MenuItem[] = [
  { id: 'flores-v60', cat: 'Manual Brew', name: 'V60 Flores Bajawa Washed', price: 32000, desc: 'Seduhan kertas hangat dengan karakter gula aren, cokelat hitam, dan aftertaste bersih.' },
  { id: 'manggarai-tubruk', cat: 'Manual Brew', name: 'Japanese Iced Manggarai Honey', price: 35000, desc: 'Sajian dingin aromatik biji Manggarai proses madu yang segar untuk siang hari Kupang.' },
  { id: 'es-kopi-lontar', cat: 'Espresso & Milk', name: 'Es Kopi Susu Gula Lontar Timor', price: 28000, desc: 'Espresso blend Paradox dengan susu segar dan sirup gula lontar asli Rote-Kupang.' },
  { id: 'oat-latte', cat: 'Espresso & Milk', name: 'Hot / Iced Double Oat Latte', price: 38000, desc: 'Racikan double ristretto dengan susu gandum gurih rendah manis.' },
  { id: 'se-toast', cat: 'Makanan', name: "Sourdough Toast Daging Se'i Asap", price: 48000, desc: "Roti panggang gandum tebal berisi irisan se'i sapi Kupang, telur orak-arik, dan sambal lu'at lembut." },
  { id: 'pisang-goreng', cat: 'Makanan', name: 'Pisang Goreng Kayu Manis & Karamel', price: 29000, desc: 'Teman duduk sore dengan taburan kayu manis Timor dan saus karamel rumahan.' },
];

const BUSINESS_PILLARS = [
  {
    icon: Flame,
    title: 'In-House Roastery Kupang',
    desc: 'Penyangraian mingguan biji arabika Flores Bajawa & Manggarai dalam batch kecil demi menjaga profil rasa konsisten.',
  },
  {
    icon: Wifi,
    title: 'Ruang Kerja & Rapat Tenang',
    desc: 'Lantai dua dilengkapi jalur Wi-Fi terpisah, colokan di tiap sudut kursi, serta ruang diskusi tim kecil di Jl. Lalamentik.',
  },
  {
    icon: Package,
    title: 'Pemasok Biji Kopi B2B NTT',
    desc: 'Menyuplai house blend 1 kg maupun kemasan drip bag khusus untuk hotel, kafe, dan pantry kantor pemerintahan di Kupang.',
  },
];

const PARTNER_WORKFLOW = [
  { step: '01', title: 'Pilih Profil Sangrai & Gilingan', desc: 'Tentukan kebutuhan espresso blend restoran atau single origin filter rumahan.' },
  { step: '02', title: 'Uji Sampel & Kalibrasi Mesin', desc: 'Tim roastery membantu penyesuaian dosis gilingan agar ekstraksi di mesin kafe tetap stabil.' },
  { step: '03', title: 'Pengiriman Rutin Mingguan Kupang', desc: 'Stok dikirim segar maksimal 7 hari sesudah tanggal sangrai di dapur Paradox.' },
];

const PACKAGED_BEANS = [
  { id: 'bean-bajawa', name: 'Flores Bajawa Single Origin (250 gr)', roast: 'Medium Roast', notes: 'Dark Chocolate, Brown Sugar, Nutty', price: 95000 },
  { id: 'bean-blend', name: 'Timor Espresso House Blend (500 gr)', roast: 'Medium-Dark', notes: 'Arabika Flores 70% + Robusta Lampung 30%', price: 165000 },
  { id: 'bean-drip', name: 'Box Drip Bag Praktis (Isi 10 Sachet)', roast: 'Filter Roast', notes: 'Siap seduh air panas tanpa alat', price: 110000 },
];

function formatRp(n: number) {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export function ParadoxCoffeeRoasteryDemo({ page }: { page: DemoSubpage }) {
  const router = useRouter();
  const showcase = getShowcaseBySlug(SLUG)!;

  const [catFilter, setCatFilter] = useState<'Semua' | MenuItem['cat']>('Semua');
  const [cart, setCart] = useState<Record<string, number>>({ 'es-kopi-lontar': 1, 'se-toast': 1 });
  const [tableZone, setTableZone] = useState<'Meja Kerja Colokan' | 'Sudut Sofa Santai' | 'Meja Meeting 6 Orang'>('Meja Kerja Colokan');

  const visibleMenu = catFilter === 'Semua' ? MENU : MENU.filter((m) => m.cat === catFilter);

  const adjustQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  };

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const item = MENU.find((m) => m.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean) as { item: MenuItem; qty: number }[];

  const totalOrder = cartEntries.reduce((acc, row) => acc + row.item.price * row.qty, 0);

  const handleCheckoutOrder = () => {
    const itemsList =
      cartEntries.length > 0
        ? cartEntries.map((r) => `${r.qty}x ${r.item.name}`).join(', ')
        : 'Reservasi Meja Tanpa Pre-Order';
    saveDraft(SLUG, {
      itemTitle: `Pesanan & Meja (${tableZone})`,
      details: itemsList,
      estimatedTotal: totalOrder > 0 ? formatRp(totalOrder) : 'Bayar di Kasir',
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
    <div className="min-h-screen bg-[#1A1411] text-[#F3ECE1]">
      {/* Warm Espresso Craft Roastery Header */}
      <header className="sticky top-0 z-40 border-b border-[#C67B30]/30 bg-[#1A1411]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href={`/demo/${SLUG}`} className="flex items-center gap-3">
            <BrandLogo slug={SLUG} size={42} />
            <div>
              <div className="font-playfair text-xl font-bold leading-tight text-[#F3ECE1]">
                PARADOX COFFEE
              </div>
              <div className="text-xs text-[#C67B30]">Roastery &amp; Slow Bar | Lalamentik, Kupang</div>
            </div>
          </Link>

          <nav aria-label="Navigasi Paradox Coffee" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active = page === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center px-3 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#C67B30] text-[#1A1411]'
                      : 'text-[#F3ECE1]/85 hover:text-[#C67B30]'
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
            {/* Section 1: Atmospheric Roastery Craft Full-Bleed Hero */}
            <section className="relative overflow-hidden bg-[#120D0B]">
              <img
                src={DEMO_IMAGES.paradoxHero}
                alt="Ruang Roastery dan Bar Kopi Paradox Kupang"
                className="absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1411] via-[#1A1411]/70 to-[#1A1411]/35" />

              <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24 grid grid-cols-1 gap-8 lg:grid-cols-12 items-end">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-block border-l-4 border-[#C67B30] pl-3 text-xs font-bold text-[#DF9447]">
                    Lahir di Kupang 2019 | Jl. W.J. Lalamentik No. 123, Oebobo
                  </div>
                  <h1 className="font-playfair text-4xl font-bold leading-tight text-[#F3ECE1] sm:text-6xl text-balance">
                    Roastery lokal dan rumah kedua pekerja kreatif serta penikmat kopi NTT.
                  </h1>
                  <p className="text-base leading-relaxed text-[#F3ECE1]/85 max-w-[56ch]">
                    Menyangrai biji kopi pilihan Flores setiap minggu sekaligus menyediakan ruang
                    duduk produktif dan pasokan house blend bagi usaha kuliner Kota Kupang.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/demo/${SLUG}/layanan`}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#C67B30] px-6 text-sm font-bold text-[#1A1411] hover:bg-[#DF9447] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      <span>Pesan Menu &amp; Kunci Meja</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/demo/${SLUG}/galeri`}
                      className="inline-flex min-h-[48px] items-center border border-[#F3ECE1]/40 bg-black/30 px-5 text-sm font-semibold text-[#F3ECE1] hover:border-[#C67B30]"
                    >
                      Lihat Biji Kemasan 250g
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Brand Story & Coffee Drink Spread */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center border-b border-[#C67B30]/20">
              <div className="lg:col-span-5 aspect-[4/5] max-h-[420px] w-full overflow-hidden border border-[#C67B30]/35 ring-1 ring-inset ring-white/10">
                <img
                  src={DEMO_IMAGES.paradoxDrink}
                  alt="Sajian Es Kopi Gula Lontar Paradox Coffee"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-bold text-[#C67B30]">Kisah Roastery Kami</div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold">
                  Dari biji petani Flores hingga cangkir seduhan hangat di Oebobo.
                </h2>
                <p className="text-sm leading-relaxed text-[#F3ECE1]/80">
                  Berdiri sejak 2019 di Kota Kupang, Paradox berawal dari keinginan menghadirkan cita
                  rasa kopi Nusantara dan gula lontar Timor secara jujur tanpa sirup buatan berlebih.
                  Kini dapur sangrai kami melayani baik tamu harian di slow bar maupun mitra kafe serta hotel.
                </p>
                <div className="pt-2">
                  <Link
                    href={`/demo/${SLUG}/tentang`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#DF9447] hover:underline underline-offset-4"
                  >
                    <span>Baca Profil Perusahaan &amp; Visi Roastery</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 3: 3 Pilar Bisnis */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-8">
              <div className="border-b border-[#C67B30]/30 pb-4">
                <div className="text-xs font-bold text-[#C67B30]">Lini Usaha</div>
                <h2 className="font-playfair text-3xl font-bold mt-1">Tiga Divisi Layanan Paradox</h2>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {BUSINESS_PILLARS.map((bp) => {
                  const Icon = bp.icon;
                  return (
                    <article key={bp.title} className="border border-[#C67B30]/30 bg-[#231B17] p-6 space-y-3">
                      <Icon className="h-5 w-5 text-[#C67B30]" />
                      <h3 className="font-playfair text-xl font-bold">{bp.title}</h3>
                      <p className="text-xs leading-relaxed text-[#F3ECE1]/80">{bp.desc}</p>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Section 4: Zine Menu Board on Parchment */}
            <section className="border-y border-[#C67B30]/25 bg-[#F3ECE1] text-[#1A1411]">
              <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-6">
                <div className="flex items-end justify-between border-b-2 border-[#1A1411] pb-3">
                  <h2 className="font-playfair text-3xl font-bold">Pilihan Papan Menu Bar</h2>
                  <Link href={`/demo/${SLUG}/layanan`} className="text-xs font-bold text-[#9A5518] underline underline-offset-4">
                    Pesan &amp; Tambah ke Keranjang &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
                  {MENU.map((item) => (
                    <div key={item.id} className="border-b border-stone-400/70 pb-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-playfair text-lg font-bold">{item.name}</span>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#9A5518]">
                          {formatRp(item.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-stone-700">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 5 & 6: Alur Pasokan B2B & Final CTA */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-12">
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#C67B30]">Kemitraan Biji Kopi Kafe &amp; Kantor</div>
                  <h2 className="font-playfair text-3xl font-bold mt-1">Alur Kerja Sama Pasokan Biji Sangrai</h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {PARTNER_WORKFLOW.map((pw) => (
                    <div key={pw.step} className="border border-[#C67B30]/30 bg-[#231B17] p-6 space-y-2">
                      <div className="font-mono text-xs font-bold text-[#C67B30]">Tahap {pw.step}</div>
                      <h3 className="font-playfair text-lg font-bold">{pw.title}</h3>
                      <p className="text-xs leading-relaxed text-[#F3ECE1]/80">{pw.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#C67B30]/40 bg-[#231B17] p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <h2 className="font-playfair text-2xl sm:text-3xl font-bold">
                    Kunci meja kerja lantai dua atau pesan stok biji kopi minggu ini.
                  </h2>
                  <p className="text-sm text-[#F3ECE1]/80">
                    Tersedia pilihan penggilingan khusus V60, mesin espresso, maupun tubruk Kupang.
                  </p>
                </div>
                <Link
                  href={`/demo/${SLUG}/kontak`}
                  className="inline-flex min-h-[48px] shrink-0 items-center bg-[#C67B30] px-6 text-sm font-bold text-[#1A1411] hover:bg-[#DF9447]"
                >
                  Reservasi &amp; Order Sekarang
                </Link>
              </div>
            </section>
          </>
        )}

        {page === 'tentang' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
            <div className="border-b border-[#C67B30]/30 pb-6 space-y-3">
              <div className="text-xs font-bold text-[#C67B30]">Profil Brand &amp; Roastery</div>
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Dapur Sangrai &amp; Ruang Kerja Tenang di Oebobo
              </h1>
              <p className="text-base leading-relaxed text-[#F3ECE1]/80 max-w-[65ch]">
                Lahir di Kupang sejak 2019, lantai dua Paradox di Jalan W.J. Lalamentik disiapkan khusus
                bagi pekerja lepas, dosen, dan tim kecil yang membutuhkan colokan di tiap meja,
                pencahayaan hangat, serta kopi yang diseduh jujur.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-[#C67B30]/30 bg-[#231B17] p-6 space-y-2">
                <h2 className="font-playfair text-xl font-bold">Visi Roastery</h2>
                <p className="text-sm leading-relaxed text-[#F3ECE1]/80">
                  Mengangkat mutu kopi petani Nusa Tenggara Timur melalui teknik sangrai terukur dan
                  pengalaman ruang temu yang bersahabat.
                </p>
              </div>
              <div className="border border-[#C67B30]/30 bg-[#231B17] p-6 space-y-2">
                <h2 className="font-playfair text-xl font-bold">Misi Kedai &amp; Pemasok</h2>
                <ul className="space-y-1.5 text-sm text-[#F3ECE1]/80 list-disc pl-5">
                  <li>Menyediakan biji segar tiap minggu bagi penikmat rumahan maupun mitra kafe Kupang.</li>
                  <li>Memelihara ruang duduk kondusif dengan koneksi internet stabil sepanjang jam kerja.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="border border-[#C67B30]/30 bg-[#231B17] p-5 space-y-2">
                <Flame className="h-5 w-5 text-[#C67B30]" />
                <div className="font-bold text-sm">Sangrai Tiap Senin &amp; Kamis</div>
                <p className="text-xs text-[#F3ECE1]/75">
                  Profil sangrai dipantau digital sehingga rasa biji Flores konsisten manis di setiap minggu.
                </p>
              </div>
              <div className="border border-[#C67B30]/30 bg-[#231B17] p-5 space-y-2">
                <Wifi className="h-5 w-5 text-[#C67B30]" />
                <div className="font-bold text-sm">Wi-Fi Terpisah Ruang Kerja</div>
                <p className="text-xs text-[#F3ECE1]/75">
                  Jalur internet khusus di zona kerja memastikan panggilan video dan unggah berkas lancar.
                </p>
              </div>
              <div className="border border-[#C67B30]/30 bg-[#231B17] p-5 space-y-2">
                <Package className="h-5 w-5 text-[#C67B30]" />
                <div className="font-bold text-sm">Pasokan Kafe &amp; Kantor Kupang</div>
                <p className="text-xs text-[#F3ECE1]/75">
                  Menyuplai biji kopi segar kemasan 1 kg untuk hotel dan pantry kantor pemerintahan di Kupang.
                </p>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="flex flex-col gap-4 border-b border-[#C67B30]/30 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                  Menu Bar &amp; Keranjang Reservasi Meja
                </h1>
                <p className="mt-1 text-sm text-[#F3ECE1]/75">
                  Tambahkan minuman atau makanan ke pesanan lalu pilih area duduk sebelum tiba.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'Espresso & Milk', 'Manual Brew', 'Makanan'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatFilter(cat)}
                    className={`min-h-[44px] border px-4 text-xs font-bold ${
                      catFilter === cat
                        ? 'border-[#C67B30] bg-[#C67B30] text-[#1A1411]'
                        : 'border-[#C67B30]/30 bg-[#231B17] text-[#F3ECE1]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 divide-y divide-[#C67B30]/20 border border-[#C67B30]/30 bg-[#231B17]">
                {visibleMenu.map((item) => {
                  const qty = cart[item.id] ?? 0;
                  return (
                    <div key={item.id} className="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-[#C67B30]">{item.cat}</div>
                        <h2 className="font-playfair text-lg font-bold">{item.name}</h2>
                        <p className="text-xs text-[#F3ECE1]/75 max-w-[45ch]">{item.desc}</p>
                        <div className="font-mono text-sm font-bold tabular-nums text-[#DF9447] pt-1">
                          {formatRp(item.price)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label={`Kurangi ${item.name}`}
                          onClick={() => adjustQty(item.id, -1)}
                          className="flex h-10 w-10 items-center justify-center border border-[#C67B30]/40 bg-[#1A1411] hover:bg-[#C67B30] hover:text-[#1A1411]"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-mono text-sm font-bold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Tambah ${item.name}`}
                          onClick={() => adjustQty(item.id, 1)}
                          className="flex h-10 w-10 items-center justify-center border border-[#C67B30]/40 bg-[#1A1411] hover:bg-[#C67B30] hover:text-[#1A1411]"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 lg:sticky lg:top-24 border border-[#C67B30]/40 bg-[#F3ECE1] text-[#1A1411] p-6 space-y-5">
                <div className="flex items-center gap-2 border-b border-stone-300 pb-3">
                  <ShoppingBag className="h-5 w-5 text-[#9A5518]" />
                  <h2 className="font-playfair text-xl font-bold">Ringkasan Pesanan &amp; Meja</h2>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-stone-700">Pilih Area Duduk</div>
                  <div className="grid grid-cols-1 gap-2">
                    {(
                      ['Meja Kerja Colokan', 'Sudut Sofa Santai', 'Meja Meeting 6 Orang'] as const
                    ).map((z) => (
                      <button
                        key={z}
                        type="button"
                        onClick={() => setTableZone(z)}
                        className={`min-h-[42px] border px-3 text-left text-xs font-bold ${
                          tableZone === z
                            ? 'border-[#1A1411] bg-[#1A1411] text-[#F3ECE1]'
                            : 'border-stone-300 bg-white text-[#1A1411]'
                        }`}
                      >
                        {z}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-stone-300 pt-3 text-xs">
                  {cartEntries.length === 0 ? (
                    <div className="text-stone-600">Belum ada menu dipilih (bisa pesan meja saja).</div>
                  ) : (
                    cartEntries.map(({ item, qty }) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span>
                          {qty}x {item.name}
                        </span>
                        <span className="font-mono font-bold tabular-nums">
                          {formatRp(item.price * qty)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex items-baseline justify-between border-t border-stone-300 pt-3">
                  <span className="text-sm font-bold">Total Estimasi</span>
                  <span className="font-mono text-xl font-bold tabular-nums text-[#9A5518]">
                    {totalOrder > 0 ? formatRp(totalOrder) : 'Rp 0'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckoutOrder}
                  className="min-h-[48px] w-full bg-[#C67B30] px-5 text-sm font-bold text-[#1A1411] hover:bg-[#B26B25] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Konfirmasi Pesanan &amp; Jam Kedatangan &rarr;
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === 'galeri' && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
            <div className="border-b border-[#C67B30]/30 pb-5">
              <h1 className="font-playfair text-3xl font-bold sm:text-4xl">
                Biji Kopi Sangrai Kemasan &amp; Oleh-Oleh
              </h1>
              <p className="mt-1.5 text-sm text-[#F3ECE1]/75 max-w-[65ch]">
                Bisa digiling gratis sesuai alat seduh Anda di rumah (halus espresso, sedang V60, atau kasar tubruk).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PACKAGED_BEANS.map((b) => (
                <article key={b.id} className="border border-[#C67B30]/30 bg-[#231B17] p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#C67B30]">{b.roast}</div>
                    <h2 className="font-playfair text-xl font-bold">{b.name}</h2>
                    <p className="text-sm text-[#F3ECE1]/80">{b.notes}</p>
                  </div>
                  <div className="border-t border-[#C67B30]/20 pt-4 flex items-center justify-between">
                    <span className="font-mono text-base font-bold tabular-nums text-[#DF9447]">
                      {formatRp(b.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        saveDraft(SLUG, {
                          itemTitle: `Beli Biji Sangrai: ${b.name}`,
                          details: `${b.roast} | Karakter rasa: ${b.notes}`,
                          estimatedTotal: formatRp(b.price),
                          updatedAt: new Date().toISOString(),
                        });
                        router.push(`/demo/${SLUG}/kontak`);
                      }}
                      className="min-h-[42px] bg-[#C67B30] px-4 text-xs font-bold text-[#1A1411] hover:bg-[#DF9447] active:scale-[0.96] transition-transform duration-150 ease-out"
                    >
                      Pesan Biji Ini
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
            prefix="PRDX"
            theme="dark"
            radiusClass="rounded-none"
            accentBgClass="bg-[#C67B30] text-[#1A1411] hover:bg-[#DF9447]"
            headingFontClass="font-playfair"
            address="Jl. W.J. Lalamentik No. 123, Oebobo, Kota Kupang"
            hours="Setiap Hari, 08.00 - 23.00 WITA"
            mapsQuery={showcase.mapsQuery}
            pageTitle="Lokasi Barista & Reservasi Meja"
            pageIntro="Kirimkan daftar pesanan minuman, pembelian biji kopi sangrai, atau kunci meja rapat Anda di Jl. W.J. Lalamentik."
            formTitle="Tiket Pesanan & Reservasi Meja"
            nameLabel="Nama Pemesan"
            namePlaceholder="Contoh: Kevin / Tim Kreatif Kupang"
            dateLabel="Tanggal Kunjungan"
            notesPlaceholder="Tuliskan jam tiba, ukuran gilingan biji kopi (V60/Tubruk/Espresso), atau permintaan tanpa es..."
            submitLabel="Kunci Pesanan Sekarang"
            defaultSummary="Reservasi Meja Kerja Colokan + Es Kopi Gula Lontar"
            defaultTotal="Rp 28.000"
            highlights={[
              'Tersedia tempat parkir kendaraan roda dua dan empat di halaman depan.',
              'Gratis penggilingan biji kopi sesuai metode seduh Anda.',
            ]}
          />
        )}
      </main>

      {/* 4-Column Espresso Corporate Footer */}
      <footer className="border-t border-[#C67B30]/25 bg-[#120D0B] text-[#F3ECE1]/80">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 text-xs">
          <div className="space-y-3">
            <BrandLogo slug={SLUG} size={34} />
            <div className="font-playfair text-base font-bold text-[#F3ECE1]">Paradox Coffee &amp; Roastery</div>
            <p className="leading-relaxed text-[#F3ECE1]/65">
              Roastery kopi spesialti lokal NTT, slow bar, dan ruang kerja produktif di Oebobo sejak 2019.
            </p>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Navigasi</div>
            <ul className="space-y-2">
              {navItems.map((n) => (
                <li key={n.key}>
                  <Link href={n.href} className="hover:text-[#C67B30] underline-offset-4 hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold text-white text-sm mb-3">Layanan Utama</div>
            <ul className="space-y-2 text-[#F3ECE1]/70">
              <li>Slow Bar &amp; Kopi Gula Lontar</li>
              <li>Ruang Kerja &amp; Rapat Lantai 2</li>
              <li>Biji Kopi Flores 250g &amp; 500g</li>
              <li>Pasokan B2B Kafe &amp; Hotel</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm mb-3">Lokasi &amp; Jam Buka</div>
            <div className="text-[#F3ECE1]/70">Jl. W.J. Lalamentik No. 123, Kupang</div>
            <div className="text-[#F3ECE1]/70">Setiap Hari, 08.00 - 23.00 WITA</div>
            <a
              href="https://wa.me/6281338219957"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-[#C67B30] hover:underline pt-1"
            >
              WhatsApp +62 813-3821-9957
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
