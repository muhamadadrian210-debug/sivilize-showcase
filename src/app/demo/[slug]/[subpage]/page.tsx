import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SHOWCASES, getShowcaseBySlug } from '@/data/showcases';
import { ShowcaseBar } from '@/components/ShowcaseBar';
import { renderKupangDemo } from '@/demos/registry';

type SubpageProps = {
  params: Promise<{ slug: string; subpage: string }>;
};

const VALID_SUBPAGES = ['layanan', 'kontak'] as const;

export function generateStaticParams() {
  const paths: { slug: string; subpage: string }[] = [];
  for (const item of SHOWCASES) {
    for (const subpage of VALID_SUBPAGES) {
      paths.push({ slug: item.slug, subpage });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: SubpageProps): Promise<Metadata> {
  const { slug, subpage } = await params;
  const item = getShowcaseBySlug(slug);
  if (!item || (subpage !== 'layanan' && subpage !== 'kontak')) {
    return {
      title: 'Halaman Tidak Ditemukan | PT Sivilize Corp Indonesia',
    };
  }
  const pageTitle = subpage === 'layanan' ? item.serviceTabLabel : 'Profil & Kontak';
  return {
    title: `${pageTitle} | ${item.brandName} | Konsep Redesain PT Sivilize Corp`,
    description: `${item.summary} Halaman ${pageTitle} dari konsep redesain 3 halaman PT Sivilize Corp Indonesia.`,
  };
}

export default async function DemoSubpage({ params }: SubpageProps) {
  const { slug, subpage } = await params;
  const item = getShowcaseBySlug(slug);
  if (!item || (subpage !== 'layanan' && subpage !== 'kontak')) {
    notFound();
  }

  const content = renderKupangDemo(slug, subpage);
  if (!content) {
    notFound();
  }

  return (
    <>
      {content}
      <ShowcaseBar currentSlug={slug} />
    </>
  );
}
