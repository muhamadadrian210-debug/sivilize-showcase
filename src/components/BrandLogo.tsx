export type BrandLogoSlug =
  | 'sivilize-corp'
  | 'papy-rent-car'
  | 'naka-hotel-kupang'
  | 'kevin-transport-tour'
  | 'pt-surya-timor-perdana'
  | 'my-dental-care-kupang'
  | 'paradox-coffee-roastery'
  | 'perumahan-eza-jaya'
  | 'ph-fernandez-law'
  | 'lsj-express-kupang'
  | 'studio-gio-architect';

const LOGO_META: Record<BrandLogoSlug, { src: string; alt: string }> = {
  'sivilize-corp': {
    src: '/logos/sivilize-corp.svg',
    alt: 'Logo PT Sivilize Corp Indonesia',
  },
  'papy-rent-car': {
    src: '/logos/papy-rent-car.svg',
    alt: 'Logo Papy Rent Car Kupang',
  },
  'naka-hotel-kupang': {
    src: '/logos/naka-hotel-kupang.svg',
    alt: 'Logo Naka Hotel Kupang',
  },
  'kevin-transport-tour': {
    src: '/logos/kevin-transport-tour.svg',
    alt: 'Logo Kevin Transport & Tour Kupang',
  },
  'pt-surya-timor-perdana': {
    src: '/logos/pt-surya-timor-perdana.svg',
    alt: 'Logo PT Surya Timor Perdana',
  },
  'my-dental-care-kupang': {
    src: '/logos/my-dental-care-kupang.svg',
    alt: 'Logo My Dental Care Kupang',
  },
  'paradox-coffee-roastery': {
    src: '/logos/paradox-coffee-roastery.svg',
    alt: 'Logo Paradox Coffee & Roastery Kupang',
  },
  'perumahan-eza-jaya': {
    src: '/logos/perumahan-eza-jaya.svg',
    alt: 'Logo Perumahan Eza Jaya Kupang',
  },
  'ph-fernandez-law': {
    src: '/logos/ph-fernandez-law.svg',
    alt: 'Logo Kantor Pengacara PH. Fernandez, SH.',
  },
  'lsj-express-kupang': {
    src: '/logos/lsj-express-kupang.svg',
    alt: 'Logo LSJ Express Kargo Kupang',
  },
  'studio-gio-architect': {
    src: '/logos/studio-gio-architect.svg',
    alt: 'Logo Studio Gio Architect Kupang',
  },
};

export function BrandLogo({
  slug,
  size = 40,
  className = '',
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  const key = (slug in LOGO_META ? slug : 'sivilize-corp') as BrandLogoSlug;
  const meta = LOGO_META[key];
  return (
    <img
      src={meta.src}
      alt={meta.alt}
      width={size}
      height={size}
      className={`shrink-0 block object-contain ${className}`}
    />
  );
}
