'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Coffee, Flame, Minus, Plus, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { DemoSubpage } from '@/data/showcases';
import { DEMO_IMAGES } from '@/data/demo-images';
import { DemoFooter, DemoHeader } from '@/components/DemoChrome';

type MenuCategory = 'Semua' | 'Manual Brew Flores' | 'Espresso Bar' | 'Pastry & Roti';

interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  notes: string;
  price: number;
}

const MENU: MenuItem[] = [
  {
    id: 'bajawa-v60',
    name: 'Flores Bajawa V60 Pour Over',
    category: 'Manual Brew Flores',
    notes: 'Gula aren, cokelat hitam, keasaman jeruk bersih',
    price: 30000,
  },
  {
    id: 'manggarai-colol',
    name: 'Manggarai Washed Filter',
    category: 'Manual Brew Flores',
    notes: 'Aroma teh melati dan madu hutan',
    price: 32000,
  },
  {
    id: 'iced-palm-latte',
    name: 'Iced Paradox Aren Latte',
    category: 'Espresso Bar',
    notes: 'Double shot blend roastery dengan gula aren',
    price: 28000,
  },
  {
    id: 'flat-white',
    name: 'Hot Flat White House Blend',
    category: 'Espresso Bar',
    notes: 'Tekstur susu lembut dan rasa kacang panggang',
    price: 27000,
  },
  {
    id: 'croissant-butter',
    name: 'Butter Croissant Hangat',
    category: 'Pastry & Roti',
    notes: 'Lapisan renyah dipanggang harian di kedai',
    price: 26000,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function ParadoxCoffeeRoasteryDemo({ page }: { page: DemoSubpage }) {
  const [category, setCategory] = useState<MenuCategory>('Semua');
  const [cart, setCart] = useState<Record<string, number>>({ 'bajawa-v60': 1, 'croissant-butter': 1 });
  const [reserveTable, setReserveTable] = useState(false);
  const [tableTime, setTableTime] = useState('16.30 WITA');
  const [orderSent, setOrderSent] = useState(false);
  const [partnerSent, setPartnerSent] = useState(false);

  const visibleMenu = useMemo(() => {
    if (category === 'Semua') return MENU;
    return MENU.filter((m) => m.category === category);
  }, [category]);

  const updateQty = (id: string, delta: number) => {
    setOrderSent(false);
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const item = MENU.find((m) => m.id === id);
          return item ? { ...item, qty } : null;
        })
        .filter(Boolean) as (MenuItem & { qty: number })[],
    [cart]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  return (
    <div className="min-h-screen bg-[#1A1411] text-[#F3ECE1] flex flex-col">
      <DemoHeader
        slug="paradox-coffee-roastery"
        brandName="Paradox Coffee & Roastery"
        subtitle="Jl. W.J. Lalamentik, Oebobo, Kota Kupang"
        serviceTabLabel="Menu & Roastery"
        page={page}
        logo={
          <div className="h-9 w-9 shrink-0 rounded-full bg-[#C67B30] text-[#1A1411] flex items-center justify-center">
            <Coffee className="h-5 w-5" />
          </div>
        }
        headerClassName="border-[#382C25] bg-[#1A1411]/95"
        titleClassName="font-fraunces text-base sm:text-lg font-bold text-[#F3ECE1]"
        subtitleClassName="text-[#D7C4AE]"
        activeTabClassName="bg-[#C67B30] text-[#1A1411]"
        inactiveTabClassName="text-[#F3ECE1] hover:bg-[#2A201B]"
        ctaClassName="bg-[#F3ECE1] text-[#1A1411] hover:bg-[#E0D4C2]"
      />

      <main className="flex-1">
        {page === 'beranda' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#E69E52] mb-3">
                  <Flame className="h-4 w-4" />
                  <span>In-House Coffee Roastery di Kota Kupang</span>
                </div>
                <h1 className="font-fraunces text-4xl sm:text-6xl font-bold leading-[1.08] text-balance break-words min-w-0">
                  Sangrai biji pilihan Nusantara, diseduh tenang di Jalan W.J. Lalamentik.
                </h1>
                <p className="mt-4 text-base text-[#D7C4AE] leading-relaxed max-w-[65ch] text-pretty">
                  Paradox Coffee & Roastery menyangrai biji kopi secara langsung di tempat dengan
                  pilihan minuman berbasis espresso, manual brew, serta roti dan pastry hangat untuk
                  kerja maupun pertemuan santai.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/demo/paradox-coffee-roastery/layanan"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[#C67B30] px-6 text-sm font-bold text-[#1A1411] hover:bg-[#DA8D40] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Buka Menu & Pesan Meja
                  </Link>
                  <Link
                    href="/demo/paradox-coffee-roastery/kontak"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#544136] px-6 text-sm font-semibold text-[#F3ECE1] hover:bg-[#2A201B] active:scale-[0.96] transition-transform duration-150 ease-out"
                  >
                    Supply Biji Kopi & Alamat
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-white/10 shadow-lg">
                  <img
                    src={DEMO_IMAGES.paradoxHero}
                    alt="Barista Paradox Coffee & Roastery menuangkan susu ke cangkir espresso"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-[#261D18] border border-[#3E3028] p-5 grid grid-cols-3 gap-3 text-center text-xs">
                  <div>
                    <div className="text-[#B8A48F]">Roastery</div>
                    <div className="font-bold text-sm mt-0.5">In-House</div>
                  </div>
                  <div>
                    <div className="text-[#B8A48F]">Koneksi Kerja</div>
                    <div className="font-bold text-sm mt-0.5">Wi-Fi & Colokan</div>
                  </div>
                  <div>
                    <div className="text-[#B8A48F]">Menu Pendamping</div>
                    <div className="font-bold text-sm mt-0.5">Pastry Segar</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'layanan' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
            <h1 className="font-fraunces text-3xl sm:text-4xl font-bold mb-6">
              Katalog Menu Kedai & Keranjang Pesanan
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap gap-2 mb-6">
                  {(['Semua', 'Manual Brew Flores', 'Espresso Bar', 'Pastry & Roti'] as MenuCategory[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`min-h-[44px] rounded-full px-4 text-sm font-medium active:scale-[0.96] transition-transform duration-150 ease-out ${
                          category === cat
                            ? 'bg-[#C67B30] text-[#1A1411] font-bold'
                            : 'bg-[#261D18] text-[#F3ECE1] border border-[#45362E]'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                <div className="space-y-3">
                  {visibleMenu.map((item) => {
                    const qty = cart[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-[#261D18] border border-[#3E3028] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-xs font-medium text-[#E69E52]">{item.category}</span>
                          <h2 className="font-fraunces text-lg font-bold text-[#F3ECE1]">
                            {item.name}
                          </h2>
                          <p className="text-xs text-[#D7C4AE] mt-1">{item.notes}</p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                          <span className="font-mono font-bold text-sm tabular-nums">
                            {formatIDR(item.price)}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Kurangi ${item.name}`}
                              onClick={() => updateQty(item.id, -1)}
                              className="h-11 w-11 rounded-xl border border-[#4D3D34] bg-[#1A1411] flex items-center justify-center hover:bg-[#382C25]"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-7 text-center font-mono text-sm font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Tambah ${item.name}`}
                              onClick={() => updateQty(item.id, 1)}
                              className="h-11 w-11 rounded-xl bg-[#C67B30] text-[#1A1411] flex items-center justify-center font-bold hover:bg-[#D88C40]"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#F3ECE1] text-[#1A1411] overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden ring-1 ring-inset ring-black/10">
                  <img
                    src={DEMO_IMAGES.paradoxDrink}
                    alt="Es kopi susu gula aren sajian Paradox Coffee & Roastery"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#D7CBB8] pb-3">
                    <div className="flex items-center gap-2 font-fraunces text-xl font-bold">
                      <ShoppingBag className="h-5 w-5 text-[#9C5718]" />
                      <span>Ringkasan Pesanan</span>
                    </div>
                  </div>

                  {cartItems.length === 0 ? (
                    <p className="text-sm text-[#5C4938]">Pilih item menu terlebih dahulu.</p>
                  ) : (
                    <ul className="space-y-2 text-sm">
                      {cartItems.map((item) => (
                        <li key={item.id} className="flex justify-between gap-2">
                          <span>
                            {item.qty}x {item.name}
                          </span>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatIDR(item.price * item.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="border-t border-[#D7CBB8] pt-4 space-y-3">
                    <label className="flex min-h-[44px] items-center gap-2 cursor-pointer text-sm font-medium">
                      <input
                        type="checkbox"
                        checked={reserveTable}
                        onChange={(e) => {
                          setReserveTable(e.target.checked);
                          setOrderSent(false);
                        }}
                        className="h-4 w-4 accent-[#9C5718]"
                      />
                      <UtensilsCrossed className="h-4 w-4 text-[#9C5718]" />
                      <span>Pesan Meja Kerja Indoor</span>
                    </label>

                    {reserveTable && (
                      <select
                        aria-label="Jam kedatangan"
                        value={tableTime}
                        onChange={(e) => setTableTime(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[#C6B8A1] bg-white px-3 text-base sm:text-sm"
                      >
                        <option>09.00 WITA</option>
                        <option>13.00 WITA</option>
                        <option>16.30 WITA</option>
                        <option>19.30 WITA</option>
                      </select>
                    )}

                    <div className="flex justify-between items-baseline pt-2">
                      <span className="font-semibold text-sm">Subtotal</span>
                      <span className="font-fraunces text-2xl font-bold tabular-nums">
                        {formatIDR(subtotal)}
                      </span>
                    </div>

                    {orderSent ? (
                      <div className="rounded-xl bg-[#1A1411] text-[#F3ECE1] p-4 text-xs">
                        Simulasi pesanan ke bar seduh dicatat.
                        {reserveTable ? ` Jam meja: ${tableTime}.` : ''}
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={cartItems.length === 0}
                        onClick={() => setOrderSent(true)}
                        className="w-full min-h-[48px] rounded-xl bg-[#1A1411] text-sm font-bold text-[#F3ECE1] hover:bg-[#9C5718] disabled:opacity-40 active:scale-[0.96] transition-transform duration-150 ease-out"
                      >
                        Kirim Simulasi Pesanan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'kontak' && (
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-fraunces text-3xl sm:text-4xl font-bold">
                Pemesanan Biji Sangrai & Lokasi Kedai
              </h1>
              <p className="text-sm text-[#D7C4AE] leading-relaxed max-w-[65ch]">
                Selain melayani tamu di Jl. W.J. Lalamentik, roastery melayani pemesanan biji kopi
                kemasan maupun kerja sama suplai kafe dan kantor di Kota Kupang.
              </p>
              <div className="rounded-2xl bg-[#261D18] border border-[#3E3028] p-6 space-y-2 text-sm">
                <div>
                  <strong>Lokasi:</strong> Jl. W.J. Lalamentik, Kec. Oebobo, Kota Kupang
                </div>
                <div>
                  <strong>Layanan Roastery:</strong> Kemasan 250g, 500g, 1kg (whole bean atau giling).
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPartnerSent(true);
              }}
              className="lg:col-span-6 rounded-2xl bg-[#F3ECE1] text-[#1A1411] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-fraunces text-2xl font-bold">Permintaan Sampel Biji Kopi</h2>
              <div>
                <label htmlFor="paradox-partner" className="block text-xs font-semibold mb-1.5">
                  Nama Kafe / Kantor / Pribadi
                </label>
                <input
                  id="paradox-partner"
                  type="text"
                  required
                  placeholder="Contoh: Kedai Kupang / Kantor Cabang"
                  className="min-h-[44px] w-full rounded-xl border border-[#C6B8A1] bg-white px-3.5 text-base sm:text-sm"
                />
              </div>
              {partnerSent ? (
                <div className="rounded-xl bg-[#1A1411] text-[#F3ECE1] p-4 text-sm">
                  Permintaan sampel biji kopi telah dicatat pada halaman demo.
                </div>
              ) : (
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-xl bg-[#1A1411] text-sm font-bold text-[#F3ECE1] hover:bg-[#9C5718] active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  Ajukan Sampel Sangrai
                </button>
              )}
            </form>
          </section>
        )}
      </main>

      <DemoFooter
        slug="paradox-coffee-roastery"
        brandName="Paradox Coffee & Roastery"
        address="Jl. W.J. Lalamentik, Kec. Oebobo, Kota Kupang, NTT"
        mapsQuery="Paradox+Coffee+Roastery+Kupang"
        serviceTabLabel="Menu & Roastery"
        footerClassName="border-[#382C25] bg-[#130E0C] text-[#F3ECE1]"
        linkClassName="text-[#E69E52] hover:text-white"
        mutedClassName="text-[#D7C4AE]"
      />
    </div>
  );
}
