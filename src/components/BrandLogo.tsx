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

interface ImageLogoSpec {
  kind: 'image';
  src: string;
  alt: string;
  mode: 'square' | 'wide';
  wrapperClass: string;
  imgClass?: string;
}

interface TypoSealSpec {
  kind: 'seal';
  monogram: string;
  title: string;
  boxClass: string;
}

type BrandLogoSpec = ImageLogoSpec | TypoSealSpec;

const LOGO_SPECS: Record<BrandLogoSlug, BrandLogoSpec> = {
  'sivilize-corp': {
    kind: 'image',
    src: '/logos/sivilize-corp.png',
    alt: 'Logo resmi PT Sivilize Corp Indonesia',
    mode: 'square',
    wrapperClass: 'rounded-full bg-white ring-1 ring-stone-300 overflow-hidden',
  },
  'papy-rent-car': {
    kind: 'image',
    src: '/logos/papy-rent-car.jpg',
    alt: 'Logo resmi Papy Rent Car Kupang (Papy Garage)',
    mode: 'square',
    wrapperClass: 'rounded-sm bg-black overflow-hidden ring-1 ring-zinc-700',
  },
  'kevin-transport-tour': {
    kind: 'image',
    src: '/logos/kevin-transport-tour.png',
    alt: 'Logo resmi Kevin Transport Kupang',
    mode: 'square',
    wrapperClass: 'rounded-sm bg-white p-0.5 overflow-hidden ring-1 ring-stone-300',
  },
  'paradox-coffee-roastery': {
    kind: 'image',
    src: '/logos/paradox-coffee-roastery.png',
    alt: 'Logo resmi Paradox Coffee & Roastery Kupang',
    mode: 'square',
    wrapperClass: 'rounded-sm bg-[#1A1411] overflow-hidden ring-1 ring-[#C67B30]/40',
    imgClass: 'scale-[1.45]',
  },
  'my-dental-care-kupang': {
    kind: 'image',
    src: '/logos/my-dental-care-kupang.png',
    alt: 'Logo resmi My Dental Care Kupang',
    mode: 'wide',
    wrapperClass: 'rounded-md bg-white px-2 py-1 ring-1 ring-stone-200',
  },
  'lsj-express-kupang': {
    kind: 'image',
    src: '/logos/lsj-express-kupang.png',
    alt: 'Logo resmi LSJ Express Kargo Kupang',
    mode: 'wide',
    wrapperClass: 'rounded-sm bg-white px-2 py-1 ring-1 ring-slate-300',
  },
  'studio-gio-architect': {
    kind: 'image',
    src: '/logos/studio-gio-architect.png',
    alt: 'Logo resmi Studio Gio Architect Kupang',
    mode: 'wide',
    wrapperClass: 'bg-[#1C1917] px-2.5 py-1.5 ring-1 ring-stone-700',
  },
  'naka-hotel-kupang': {
    kind: 'seal',
    monogram: 'NH',
    title: 'Naka Hotel Kupang',
    boxClass: 'bg-[#1C1B19] text-[#F5F2EB] border border-[#9A7438] font-playfair font-bold tracking-wider',
  },
  'pt-surya-timor-perdana': {
    kind: 'seal',
    monogram: 'STP',
    title: 'PT Surya Timor Perdana',
    boxClass: 'bg-[#0F172A] text-white border-b-2 border-[#EA580C] font-space font-bold tracking-tight',
  },
  'perumahan-eza-jaya': {
    kind: 'seal',
    monogram: 'EJ',
    title: 'Perumahan Eza Jaya Kupang',
    boxClass: 'bg-[#1B3B2B] text-[#F2F1EE] border border-[#9E7630] font-merriweather font-bold',
  },
  'ph-fernandez-law': {
    kind: 'seal',
    monogram: 'PHF',
    title: 'Kantor Pengacara PH. Fernandez, SH.',
    boxClass: 'bg-[#0D1B2A] text-[#FAF9F6] border border-[#7C2D36] font-playfair font-bold tracking-wide',
  },
};

export function isWideBrandLogo(slug: string): boolean {
  const key = (slug in LOGO_SPECS ? slug : 'sivilize-corp') as BrandLogoSlug;
  const spec = LOGO_SPECS[key];
  return spec.kind === 'image' && spec.mode === 'wide';
}

export function BrandLogo({
  slug,
  size = 40,
  className = '',
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  const key = (slug in LOGO_SPECS ? slug : 'sivilize-corp') as BrandLogoSlug;
  const spec = LOGO_SPECS[key];

  if (spec.kind === 'seal') {
    const fontSize = size <= 34 ? 'text-xs' : 'text-sm';
    return (
      <span
        role="img"
        aria-label={spec.title}
        style={{ width: size, height: size }}
        className={`inline-flex shrink-0 items-center justify-center select-none leading-none ${fontSize} ${spec.boxClass} ${className}`}
      >
        {spec.monogram}
      </span>
    );
  }

  if (spec.mode === 'wide') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center ${spec.wrapperClass} ${className}`}
      >
        <img
          src={spec.src}
          alt={spec.alt}
          style={{ height: Math.max(26, size - 4), width: 'auto' }}
          className={`block object-contain max-w-[170px] sm:max-w-[200px] ${spec.imgClass ?? ''}`}
        />
      </span>
    );
  }

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center ${spec.wrapperClass} ${className}`}
    >
      <img
        src={spec.src}
        alt={spec.alt}
        className={`h-full w-full object-contain ${spec.imgClass ?? ''}`}
      />
    </span>
  );
}
