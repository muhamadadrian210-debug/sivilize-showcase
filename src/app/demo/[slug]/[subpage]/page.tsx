import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DemoSubpage as DemoSubpageType, SHOWCASES, getShowcaseBySlug } from '@/data/showcases';
import { ShowcaseBar } from '@/components/ShowcaseBar';
import { renderKupangDemo } from '@/demos/registry';

type SubpageProps = {
  params: Promise<{ slug: string; subpage: string }>;
};

const VALID_SUBPAGES = ['tentang', 'layanan', 'galeri', 'kontak'] as const;
type ValidSubpage = (typeof VALID_SUBPAGES)[number];

function isValidSubpage(value: string): value is ValidSubpage {
  return (VALID_SUBPAGES as readonly string[]).includes(value);
}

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
  if (!item || !isValidSubpage(subpage)) {
    return {
      title: 'Halaman Tidak Ditemukan | PT Sivilize Corp Indonesia',
    };
  }
  const pageTitle = item.navLabels[subpage];
  return {
    title: `${pageTitle} | ${item.brandName}`,
    description: `${item.summary}`,
  };
}

export default async function DemoSubpage({ params }: SubpageProps) {
  const { slug, subpage } = await params;
  const item = getShowcaseBySlug(slug);
  if (!item || !isValidSubpage(subpage)) {
    notFound();
  }

  const content = renderKupangDemo(slug, subpage as DemoSubpageType);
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
