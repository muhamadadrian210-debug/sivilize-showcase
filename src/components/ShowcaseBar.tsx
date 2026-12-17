'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, ExternalLink, Layers } from 'lucide-react';
import { SHOWCASES } from '@/data/showcases';

interface ShowcaseBarProps {
  currentSlug: string;
}

export function ShowcaseBar({ currentSlug }: ShowcaseBarProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const current = SHOWCASES.find((item) => item.slug === currentSlug);
  const waText = encodeURIComponent(
    `Halo PT Sivilize Corp, saya tertarik memesan website dengan standar seperti "${current?.brandName ?? currentSlug}". Bisa konsultasi pembuatan webnya?`
  );

  return (
    <aside
      aria-label="Navigasi Portofolio PT Sivilize Corp"
      className="fixed bottom-4 right-4 z-50 print:hidden flex flex-col items-end gap-2"
    >
      {open && (
        <div className="w-[calc(100vw-32px)] max-w-xs rounded-2xl border border-slate-700 bg-slate-950/95 p-4 text-white shadow-2xl backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold text-white">Portofolio Web PT Sivilize Corp</span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Semua Web</span>
            </Link>
          </div>

          <div>
            <label htmlFor="portfolio-switcher" className="sr-only">
              Pindah website usaha Kupang
            </label>
            <select
              id="portfolio-switcher"
              value={currentSlug}
              onChange={(e) => {
                setOpen(false);
                router.push(`/demo/${e.target.value}`);
              }}
              className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-900 px-3 text-sm font-medium text-white focus:outline-none"
            >
              {SHOWCASES.map((item, idx) => (
                <option key={item.slug} value={item.slug}>
                  {String(idx + 1).padStart(2, '0')}. {item.brandName}
                </option>
              ))}
            </select>
          </div>

          <a
            href={`https://wa.me/6281338219957?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-sm font-semibold text-white hover:bg-blue-500 active:scale-[0.96] transition-transform duration-150 ease-out"
          >
            <span>Pesan Website Seperti Ini</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-700 bg-slate-950/90 px-4 text-xs font-semibold text-white shadow-lg backdrop-blur-md hover:bg-slate-900 active:scale-[0.96] transition-transform duration-150 ease-out"
      >
        <Layers className="h-4 w-4 text-blue-400" />
        <span>Portofolio Web</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>
    </aside>
  );
}
