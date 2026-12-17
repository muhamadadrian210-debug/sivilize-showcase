import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SHOWCASES, getShowcaseBySlug } from '@/data/showcases';
import { ShowcaseBar } from '@/components/ShowcaseBar';
import { renderKupangDemo } from '@/demos/registry';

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
      title: 'Halaman Tidak Ditemukan | PT Sivilize Corp Indonesia',
    };
  }
  return {
    title: `${item.brandName} | Konsep Redesain oleh PT Sivilize Corp`,
    description: `${item.summary} Studi kasus konsep multi-halaman oleh PT Sivilize Corp Indonesia.`,
  };
}

export default async function DemoHomePage({ params }: PageProps) {
  const { slug } = await params;
  const item = getShowcaseBySlug(slug);
  if (!item) {
    notFound();
  }

  const content = renderKupangDemo(slug, 'beranda');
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
