'use client';

import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import {
  BookingDraft,
  ConfirmedOrder,
  addOrder,
  clearDraft,
  loadDraft,
  loadOrders,
  removeOrder,
} from '@/lib/booking-store';
import { OrderHistoryPanel } from '@/components/OrderHistoryPanel';

interface KontakBookingSectionProps {
  slug: string;
  brandName: string;
  prefix: string;
  theme: 'dark' | 'light';
  accentBgClass: string;
  headingFontClass?: string;
  address: string;
  hours: string;
  mapsQuery: string;
  pageTitle: string;
  pageIntro: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  dateLabel: string;
  notesPlaceholder: string;
  submitLabel: string;
  defaultSummary: string;
  defaultTotal?: string;
  highlights?: string[];
  radiusClass?: string;
  surfaceOverrideClass?: string;
  inputOverrideClass?: string;
}

export function KontakBookingSection({
  slug,
  brandName,
  prefix,
  theme,
  accentBgClass,
  headingFontClass = '',
  address,
  hours,
  mapsQuery,
  pageTitle,
  pageIntro,
  formTitle,
  nameLabel,
  namePlaceholder,
  dateLabel,
  notesPlaceholder,
  submitLabel,
  defaultSummary,
  defaultTotal = '',
  highlights = [],
  radiusClass,
  surfaceOverrideClass,
  inputOverrideClass,
}: KontakBookingSectionProps) {
  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [orders, setOrders] = useState<ConfirmedOrder[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-20');
  const [notes, setNotes] = useState('');
  const [justSubmittedCode, setJustSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    setDraft(loadDraft(slug));
    setOrders(loadOrders(slug));
  }, [slug]);

  const isDark = theme === 'dark';

  const handleClearDraft = () => {
    clearDraft(slug);
    setDraft(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = draft ? `${draft.itemTitle} (${draft.details})` : defaultSummary;
    const totalLabel = draft ? draft.estimatedTotal : defaultTotal;
    const saved = addOrder(slug, prefix, {
      customerName: customerName.trim(),
      phone: phone.trim(),
      date,
      notes: notes.trim(),
      summary,
      totalLabel,
    });
    setOrders((prev) => [saved, ...prev]);
    setJustSubmittedCode(saved.refCode);
    setCustomerName('');
    setPhone('');
    setNotes('');
  };

  const handleDeleteOrder = (id: string) => {
    const updated = removeOrder(slug, id);
    setOrders(updated);
  };

  const resolvedRadius = radiusClass ?? 'rounded-2xl';
  const inputRadius = radiusClass === 'rounded-none' ? 'rounded-none' : 'rounded-lg';

  const surfaceClass =
    surfaceOverrideClass ??
    (isDark
      ? 'border-zinc-800 bg-zinc-900 text-zinc-100'
      : 'border-slate-300 bg-white text-slate-900');

  const inputClass =
    inputOverrideClass ??
    (isDark
      ? `min-h-[44px] w-full ${inputRadius} border border-zinc-700 bg-zinc-950 px-3.5 text-base sm:text-sm text-white placeholder:text-zinc-500`
      : `min-h-[44px] w-full ${inputRadius} border border-slate-300 bg-white px-3.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-500`);

  const mutedText = isDark ? 'text-zinc-300' : 'text-slate-700';

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info Lokasi + Peta Interaktif */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <h1 className={`${headingFontClass} text-3xl sm:text-4xl font-bold text-balance`}>
              {pageTitle}
            </h1>
            <p className={`mt-2 text-sm leading-relaxed max-w-[65ch] ${mutedText}`}>
              {pageIntro}
            </p>
          </div>

          <div className={`${resolvedRadius} border p-5 space-y-3 text-sm ${surfaceClass}`}>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 mt-1 text-emerald-500" />
              <div>
                <div className="font-semibold">Alamat Lokasi</div>
                <div className={mutedText}>{address}</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 shrink-0 mt-1 text-emerald-500" />
              <div>
                <div className="font-semibold">Jam Layanan</div>
                <div className={mutedText}>{hours}</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 shrink-0 mt-1 text-emerald-500" />
              <div>
                <div className="font-semibold">Layanan Pelanggan</div>
                <a
                  href="https://wa.me/6281338219957"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 font-semibold"
                >
                  WhatsApp +62 813-3821-9957
                </a>
              </div>
            </div>

            {highlights.length > 0 && (
              <ul className={`pt-3 border-t border-current/15 space-y-1.5 text-xs ${mutedText}`}>
                {highlights.map((h) => (
                  <li key={h}>- {h}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Google Maps Embed Nyata */}
          <div className={`${resolvedRadius} border overflow-hidden ${surfaceClass}`}>
            <div className="aspect-[16/10] w-full">
              <iframe
                title={`Peta Lokasi ${brandName}`}
                src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <div className="px-4 py-2.5 border-t border-current/15 flex items-center justify-between text-xs">
              <span className={mutedText}>Kota Kupang, Nusa Tenggara Timur</span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-semibold underline underline-offset-4"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Form Konfirmasi Pemesanan / Pengajuan */}
        <div className="lg:col-span-7 space-y-6">
          <form
            onSubmit={handleSubmit}
            className={`${resolvedRadius} border p-6 sm:p-8 space-y-4 ${surfaceClass}`}
          >
            <h2 className={`${headingFontClass} text-2xl font-bold`}>{formTitle}</h2>

            {draft && (
              <div
                className={`${inputRadius} border p-4 flex items-start justify-between gap-3 text-sm ${
                  isDark
                    ? 'border-emerald-700/60 bg-emerald-950/40 text-emerald-100'
                    : 'border-emerald-700/40 bg-emerald-50 text-emerald-950'
                }`}
              >
                <div>
                  <div className="text-xs font-bold opacity-80">
                    Pilihan Layanan Terlampir
                  </div>
                  <div className="font-bold mt-0.5">{draft.itemTitle}</div>
                  <div className="text-xs mt-0.5 opacity-90">{draft.details}</div>
                  {draft.estimatedTotal && (
                    <div className="font-mono text-sm font-bold mt-1 tabular-nums">
                      {draft.estimatedTotal}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClearDraft}
                  aria-label="Hapus pilihan terlampir"
                  className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-current/25 hover:bg-black/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${slug}-name`} className="block text-xs font-semibold mb-1.5">
                  {nameLabel}
                </label>
                <input
                  id={`${slug}-name`}
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setJustSubmittedCode(null);
                  }}
                  placeholder={namePlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${slug}-phone`} className="block text-xs font-semibold mb-1.5">
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id={`${slug}-phone`}
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setJustSubmittedCode(null);
                  }}
                  placeholder="0812-xxxx-xxxx"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${slug}-date`}
                className="flex items-center gap-1.5 text-xs font-semibold mb-1.5"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{dateLabel}</span>
              </label>
              <input
                id={`${slug}-date`}
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`${slug}-notes`} className="block text-xs font-semibold mb-1.5">
                Rincian Tambahan (Opsional)
              </label>
              <textarea
                id={`${slug}-notes`}
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={notesPlaceholder}
                className={
                  inputOverrideClass
                    ? inputOverrideClass.replace('min-h-[44px] ', '') + ' p-3'
                    : `w-full ${inputRadius} border p-3 text-base sm:text-sm ${
                        isDark
                          ? 'border-zinc-700 bg-zinc-950 text-white placeholder:text-zinc-500'
                          : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500'
                      }`
                }
              />
            </div>

            {justSubmittedCode && (
              <div
                className={`${inputRadius} border p-4 text-sm flex items-start gap-2.5 ${
                  isDark
                    ? 'border-emerald-600 bg-emerald-950/60 text-emerald-100'
                    : 'border-emerald-700 bg-emerald-50 text-emerald-950'
                }`}
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  Permintaan berhasil diterbitkan dengan nomor referensi{' '}
                  <strong className="font-mono">{justSubmittedCode}</strong>. Anda dapat mencetak,
                  menyalin, atau langsung mengirimkannya via WhatsApp di bawah ini.
                </span>
              </div>
            )}

            <button
              type="submit"
              className={`min-h-[48px] w-full ${inputRadius} px-5 text-sm font-bold text-white active:scale-[0.96] transition-transform duration-150 ease-out ${accentBgClass}`}
            >
              {submitLabel}
            </button>
          </form>

          <OrderHistoryPanel
            brandName={brandName}
            orders={orders}
            theme={theme}
            onDelete={handleDeleteOrder}
          />
        </div>
      </div>
    </section>
  );
}
