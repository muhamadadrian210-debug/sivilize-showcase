'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { SHOWCASES } from '@/data/showcases';

interface ShowcaseBarProps {
  currentSlug: string;
}

export function ShowcaseBar({ currentSlug }: ShowcaseBarProps) {
  const router = useRouter();
  const current = SHOWCASES.find((item) => item.slug === currentSlug);
  const waText = encodeURIComponent(
    `Halo PT Sivilize Corp, saya tertarik memesan website dengan konsep seperti demo "${current?.brandName ?? currentSlug}". Bisa konsultasi lebih lanjut?`
  );

  return (
    <aside
      aria-label="Navigasi Showcase PT Sivilize Corp"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-5xl rounded-xl border border-slate-700 bg-slate-950/95 text-white shadow-2xl backdrop-blur-md px-3 py-2 sm:px-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 text-xs sm:text-sm font-medium text-white hover:bg-slate-800 transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Katalog Showcase</span>
          </Link>

          <label htmlFor="showcase-switcher" className="sr-only">
            Pindah konsep demo
          </label>
          <select
            id="showcase-switcher"
            value={currentSlug}
            onChange={(e) => router.push(`/demo/${e.target.value}`)}
            className="min-h-[44px] rounded-lg border border-slate-700 bg-slate-900 px-2.5 text-xs sm:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[175px] sm:max-w-[240px]"
          >
            {SHOWCASES.map((item, idx) => (
              <option key={item.slug} value={item.slug}>
                {String(idx + 1).padStart(2, '0')}. {item.brandName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <span className="hidden md:inline-block text-xs text-slate-300">
            Konsep Demo oleh <strong className="text-white">PT Sivilize Corp</strong>
          </span>
          <a
            href={`https://wa.me/6281338219957?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-500 transition-colors duration-150 whitespace-nowrap"
          >
            <span>Pesan Web Seperti Ini</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </aside>
  );
}
