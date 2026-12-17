'use client';

import { useMemo, useState } from 'react';
import { Coffee, Flame, Minus, Plus, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { DEMO_IMAGES } from '@/data/demo-images';

type MenuCategory = 'Semua' | 'Single Origin Flores' | 'Espresso Bar' | 'Roti & Kue';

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
    name: 'Flores Bajawa V60 Manual Brew',
    category: 'Single Origin Flores',
    notes: 'Gula aren, cokelat hitam, keasaman jeruk bersih',
    price: 28000,
  },
  {
    id: 'manggarai-kalita',
    name: 'Manggarai Colol Washed',
    category: 'Single Origin Flores',
    notes: 'Aroma teh melati, madu hutan, body lembut',
    price: 30000,
  },
  {
    id: 'kopi-susu-lontar',
    name: 'Es Kopi Susu Gula Lontar',
    category: 'Espresso Bar',
    notes: 'Double ristretto Bajawa dengan nira lontar Timor',
    price: 24000,
  },
  {
    id: 'flat-white',
    name: 'Flat White House Blend',
    category: 'Espresso Bar',
    notes: 'Tekstur susu mikrohalus dengan karakter kacang panggang',
    price: 26000,
  },
  {
    id: 'roti-jagung',
    name: 'Brioche Mentega Jagung Bose',
    category: 'Roti & Kue',
    notes: 'Dipanggang hangat setiap pagi dengan mentega garam laut',
    price: 22000,
  },
  {
    id: 'kue-kayu-manis',
    name: 'Gulung Kayu Manis Flores',
    category: 'Roti & Kue',
    notes: 'Lapisan kayu manis Alor dan glasir keju ringan',
    price: 25000,
  },
];

function formatIDR(v: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v);
}

export function KopiPagiFlobamoraDemo() {
  const [category, setCategory] = useState<MenuCategory>('Semua');
  const [cart, setCart] = useState<Record<string, number>>({ 'bajawa-v60': 1, 'roti-jagung': 1 });
  const [reserveTable, setReserveTable] = useState(false);
  const [tableTime, setTableTime] = useState('16.30 WITA');
  const [orderSent, setOrderSent] = useState(false);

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
    <div className="min-h-screen bg-[#1A1411] text-[#F3ECE1] pb-24">
      {/* Header Hangat Roastery */}
      <header className="border-b border-[#382C25] bg-[#1A1411]/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#C67B30] text-[#1A1411] flex items-center justify-center">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <div className="font-fraunces text-lg font-bold leading-none">
                Kopi Pagi Flobamora
              </div>
              <div className="text-[11px] text-[#D7C4AE]">Roastery & Kedai Seduh, Fatululi</div>
            </div>
          </div>

          <a
            href="#menu-kopi"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#F3ECE1] px-4 text-sm font-bold text-[#1A1411] hover:bg-[#C67B30] hover:text-white transition-colors"
          >
            Pesan Dari Meja ({cartItems.reduce((a, b) => a + b.qty, 0)})
          </a>
        </div>
      </header>

      {/* Hero Sangrai */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-12 border-b border-[#382C25]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E69E52] mb-4">
              <Flame className="h-4 w-4" />
              <span>Batch Sangrai Harian di Kota Kupang</span>
            </div>
            <h1 className="font-fraunces text-4xl sm:text-6xl font-bold leading-[1.08] text-[#F3ECE1]">
              Dari dataran tinggi Bajawa, diseduh hangat di jantung Fatululi.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#D7C4AE] leading-relaxed max-w-xl">
              Kami membeli biji hijau langsung dari koperasi petani Flores dan Timor, lalu
              menyangrai dalam skala kecil tiap Selasa dan Jumat untuk menjaga kesegaran aroma.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#3E3028] shadow-lg">
              <img
                src={DEMO_IMAGES.kopiHero}
                alt="Barista Kopi Pagi Flobamora menyeduh kopi spesialti Flores"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-2xl bg-[#261D18] border border-[#3E3028] p-6 space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#E69E52]">
                <span>Profil Sangrai Pekan Ini</span>
                <span>LOT #BJW-19</span>
              </div>
              <div className="font-fraunces text-2xl font-bold">Arabika Bajawa Wolo Bobo</div>
              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-[#3E3028]">
                <div>
                  <div className="text-[#B8A48F]">Ketinggian</div>
                  <div className="font-semibold text-sm mt-0.5">1.450 mdpl</div>
                </div>
                <div>
                  <div className="text-[#B8A48F]">Proses Pasca Panen</div>
                  <div className="font-semibold text-sm mt-0.5">Full Washed</div>
                </div>
                <div>
                  <div className="text-[#B8A48F]">Level Sangrai</div>
                  <div className="font-semibold text-sm mt-0.5">Medium Light</div>
                </div>
                <div>
                  <div className="text-[#B8A48F]">Jam Buka</div>
                  <div className="font-semibold text-sm mt-0.5">07.00 - 22.00 WITA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Interaktif + Keranjang */}
      <section id="menu-kopi" className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2 mb-6">
              {(['Semua', 'Single Origin Flores', 'Espresso Bar', 'Roti & Kue'] as MenuCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors ${
                      category === cat
                        ? 'bg-[#C67B30] text-[#1A1411] font-bold'
                        : 'bg-[#261D18] text-[#F3ECE1] border border-[#45362E] hover:bg-[#332721]'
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
                      <span className="text-[11px] uppercase tracking-wider text-[#E69E52]">
                        {item.category}
                      </span>
                      <h3 className="font-fraunces text-lg font-bold text-[#F3ECE1]">{item.name}</h3>
                      <p className="text-xs text-[#D7C4AE] mt-1">{item.notes}</p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <span className="font-mono font-bold text-sm tabular-nums text-[#F3ECE1]">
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

          {/* Ringkasan Keranjang & Reservasi Meja */}
          <div className="lg:col-span-5 rounded-3xl bg-[#F3ECE1] text-[#1A1411] overflow-hidden">
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#D7CBB8]">
              <img
                src={DEMO_IMAGES.kopiDrink}
                alt="Sajian Es Kopi Susu Gula Lontar Kopi Pagi Flobamora"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-[#D7CBB8] pb-3">
                <div className="flex items-center gap-2 font-fraunces text-xl font-bold">
                  <ShoppingBag className="h-5 w-5 text-[#9C5718]" />
                  <span>Pesanan Anda</span>
                </div>
                <span className="text-xs font-semibold text-[#5C4938]">Ambil / Dine-in</span>
              </div>

              {cartItems.length === 0 ? (
                <p className="text-sm text-[#5C4938] py-4">
                  Belum ada item dipilih. Tambahkan kopi atau roti dari daftar menu di samping.
                </p>
              ) : (
                <ul className="space-y-2.5 text-sm">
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
                <label className="flex min-h-[44px] items-center justify-between cursor-pointer text-sm font-medium">
                  <span className="flex items-center gap-2">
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
                    <span>Sertakan Reservasi Meja Indoor</span>
                  </span>
                </label>

                {reserveTable && (
                  <div>
                    <label htmlFor="coffee-time" className="block text-xs font-semibold mb-1">
                      Perkiraan Jam Kedatangan
                    </label>
                    <select
                      id="coffee-time"
                      value={tableTime}
                      onChange={(e) => setTableTime(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-[#C6B8A1] bg-white px-3 text-sm"
                    >
                      <option>09.00 WITA</option>
                      <option>13.00 WITA</option>
                      <option>16.30 WITA</option>
                      <option>19.30 WITA</option>
                    </select>
                  </div>
                )}

                <div className="flex items-baseline justify-between pt-2">
                  <span className="text-sm font-semibold">Subtotal</span>
                  <span className="font-fraunces text-2xl font-bold tabular-nums">
                    {formatIDR(subtotal)}
                  </span>
                </div>

                {orderSent ? (
                  <div className="rounded-xl bg-[#1A1411] text-[#F3ECE1] p-4 text-xs leading-relaxed">
                    Pesanan diteruskan ke bar seduh Fatululi.
                    {reserveTable ? ` Meja disiapkan untuk pukul ${tableTime}.` : ''}
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={cartItems.length === 0}
                    onClick={() => setOrderSent(true)}
                    className="w-full min-h-[48px] rounded-xl bg-[#1A1411] text-sm font-bold text-[#F3ECE1] hover:bg-[#9C5718] disabled:opacity-40 transition-colors"
                  >
                    Kirim Pesanan ke Barista
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
