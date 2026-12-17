import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SHOWCASES, getShowcaseBySlug } from '@/data/showcases';
import { ShowcaseBar } from '@/components/ShowcaseBar';
import { SavuVoyagesDemo } from '@/demos/savu-voyages';
import { TerasTimoraDemo } from '@/demos/teras-timora';
import { NusaKaryaMandiriDemo } from '@/demos/nusa-karya-mandiri';
import { SenyumOeboboDemo } from '@/demos/senyum-oebobo';
import { KopiPagiFlobamoraDemo } from '@/demos/kopi-pagi-flobamora';
import { GriyaLontarDemo } from '@/demos/griya-lontar';
import { PramanaPartnersDemo } from '@/demos/pramana-partners';
import { KargoTimurExpressDemo } from '@/demos/kargo-timur-express';
import { CendanaAutoRentDemo } from '@/demos/cendana-autorent';
import { RuangTeduhStudioDemo } from '@/demos/ruang-teduh-studio';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SHOWCASES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getShowcaseBySlug(slug);
  if (!item) {
    return {
      title: 'Demo Tidak Ditemukan | PT Sivilize Corp Indonesia',
    };
  }
  return {
    title: `${item.brandName} - ${item.industryTag} | Showcase PT Sivilize Corp`,
    description: `${item.summary} Konsep demo interaktif buatan PT Sivilize Corp Indonesia.`,
  };
}

export default async function DemoPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getShowcaseBySlug(slug);
  if (!item) {
    notFound();
  }

  let content: React.ReactNode = null;
  switch (slug) {
    case 'savu-voyages':
      content = <SavuVoyagesDemo />;
      break;
    case 'teras-timora':
      content = <TerasTimoraDemo />;
      break;
    case 'nusa-karya-mandiri':
      content = <NusaKaryaMandiriDemo />;
      break;
    case 'senyum-oebobo':
      content = <SenyumOeboboDemo />;
      break;
    case 'kopi-pagi-flobamora':
      content = <KopiPagiFlobamoraDemo />;
      break;
    case 'griya-lontar':
      content = <GriyaLontarDemo />;
      break;
    case 'pramana-partners':
      content = <PramanaPartnersDemo />;
      break;
    case 'kargo-timur-express':
      content = <KargoTimurExpressDemo />;
      break;
    case 'cendana-autorent':
      content = <CendanaAutoRentDemo />;
      break;
    case 'ruang-teduh-studio':
      content = <RuangTeduhStudioDemo />;
      break;
    default:
      notFound();
  }

  return (
    <>
      {content}
      <ShowcaseBar currentSlug={slug} />
    </>
  );
}
