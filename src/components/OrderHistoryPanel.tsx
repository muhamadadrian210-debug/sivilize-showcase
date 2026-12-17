'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, Printer, Trash2 } from 'lucide-react';
import { ConfirmedOrder } from '@/lib/booking-store';

interface OrderHistoryPanelProps {
  brandName: string;
  orders: ConfirmedOrder[];
  theme: 'dark' | 'light';
  onDelete: (id: string) => void;
}

export function OrderHistoryPanel({
  brandName,
  orders,
  theme,
  onDelete,
}: OrderHistoryPanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (orders.length === 0) return null;

  const isDark = theme === 'dark';

  const handleCopy = async (order: ConfirmedOrder) => {
    const text = [
      `Bukti Pemesanan - ${brandName}`,
      `Nomor Referensi: ${order.refCode}`,
      `Nama: ${order.customerName}`,
      `WhatsApp: ${order.phone}`,
      `Jadwal: ${order.date}`,
      `Rincian: ${order.summary}`,
      order.totalLabel ? `Estimasi Biaya: ${order.totalLabel}` : '',
      order.notes ? `Catatan: ${order.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(order.id);
      setTimeout(() => setCopiedId((curr) => (curr === order.id ? null : curr)), 2000);
    } catch {
      // Ignore clipboard failures on non-HTTPS hosts
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>
          Tiket & Riwayat Pengajuan ({orders.length})
        </h3>
        <span className={`text-xs ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
          Tersimpan di perangkat Anda
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {orders.map((order) => {
          const waText = encodeURIComponent(
            `Halo ${brandName}, berikut data pengajuan saya:\nKode: ${order.refCode}\nNama: ${order.customerName}\nNo. WA: ${order.phone}\nJadwal: ${order.date}\nLayanan: ${order.summary}${order.totalLabel ? `\nEstimasi: ${order.totalLabel}` : ''}${order.notes ? `\nCatatan: ${order.notes}` : ''}`
          );

          return (
            <div
              key={order.id}
              className={`rounded-2xl border p-5 space-y-4 ${
                isDark
                  ? 'border-zinc-700 bg-zinc-900 text-zinc-100'
                  : 'border-slate-300 bg-white text-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b pb-3 border-current/15">
                <div>
                  <div className="font-mono text-xs font-bold text-emerald-500">
                    Kode Referensi: {order.refCode}
                  </div>
                  <div className="text-base font-bold mt-0.5">{order.summary}</div>
                </div>
                {order.totalLabel && (
                  <div className="font-mono text-sm font-bold tabular-nums">
                    {order.totalLabel}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div>
                  <span className={isDark ? 'text-zinc-400' : 'text-slate-500'}>Pemesan:</span>{' '}
                  <strong>{order.customerName}</strong>
                </div>
                <div>
                  <span className={isDark ? 'text-zinc-400' : 'text-slate-500'}>WhatsApp:</span>{' '}
                  <strong className="tabular-nums">{order.phone}</strong>
                </div>
                <div>
                  <span className={isDark ? 'text-zinc-400' : 'text-slate-500'}>Jadwal:</span>{' '}
                  <strong className="tabular-nums">{order.date}</strong>
                </div>
              </div>

              {order.notes && (
                <p className={`text-xs ${isDark ? 'text-zinc-300' : 'text-slate-700'}`}>
                  Catatan: {order.notes}
                </p>
              )}

              <div className="flex flex-wrap gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => handleCopy(order)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
                    isDark
                      ? 'border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
                      : 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {copiedId === order.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Ringkasan</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ${
                    isDark
                      ? 'border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
                      : 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Cetak Bukti</span>
                </button>

                <a
                  href={`https://wa.me/6281338219957?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 text-xs font-semibold text-white hover:bg-emerald-600 active:scale-[0.96] transition-transform duration-150 ease-out"
                >
                  <span>Kirim WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onDelete(order.id)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold active:scale-[0.96] transition-transform duration-150 ease-out ml-auto ${
                    isDark
                      ? 'border-red-900/60 bg-red-950/40 text-red-300 hover:bg-red-950'
                      : 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Batalkan</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
