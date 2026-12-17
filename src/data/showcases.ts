export type ShowcaseCategory =
  | 'Pariwisata & F&B'
  | 'Konstruksi & Properti'
  | 'Kesehatan & Profesional'
  | 'Logistik & Otomotif';

export type DemoSubpage = 'beranda' | 'layanan' | 'kontak';

export interface ShowcaseItem {
  slug: string;
  brandName: string;
  category: ShowcaseCategory;
  industryTag: string;
  address: string;
  mapsQuery: string;
  tagline: string;
  summary: string;
  palette: [string, string, string];
  interactiveFeature: string;
  serviceTabLabel: string;
  yearLabel: string;
}

export const SHOWCASES: ShowcaseItem[] = [
  {
    slug: 'papy-rent-car',
    brandName: 'Papy Rent Car Kupang',
    category: 'Logistik & Otomotif',
    industryTag: 'Rental Mobil Kupang',
    address: 'Kota Kupang, Nusa Tenggara Timur',
    mapsQuery: 'Papy+Rent+Car+Kupang+NTT',
    tagline: 'Sewa armada harian, lepas kunci, dan perjalanan dinas Kupang.',
    summary:
      'Redesain 3 halaman dengan showroom armada foto asli, toggle lepas kunci atau sopir, serta kalkulator durasi sewa.',
    palette: ['#111315', '#F4F4F5', '#DC2626'],
    interactiveFeature: 'Filter kelas mobil + Toggle lepas kunci/sopir + Hitung total hari',
    serviceTabLabel: 'Armada & Tarif',
    yearLabel: 'Konsep 01',
  },
  {
    slug: 'naka-hotel-kupang',
    brandName: 'Naka Hotel Kupang',
    category: 'Pariwisata & F&B',
    industryTag: 'Hotel & Akomodasi',
    address: 'Jl. Frans Seda No. 21, Fatululi, Oebobo, Kota Kupang',
    mapsQuery: 'Naka+Hotel+Kupang',
    tagline: 'Penginapan strategis di jantung pusat bisnis Fatululi Kupang.',
    summary:
      'Redesain 3 halaman bernuansa hospitality hangat dengan pilihan tipe kamar, pengatur malam, dan estimasi add-on bandara.',
    palette: ['#F5F2EB', '#1C1B19', '#9A7438'],
    interactiveFeature: 'Tab tipe kamar + Simulasi total menginap & antar-jemput El Tari',
    serviceTabLabel: 'Kamar & Reservasi',
    yearLabel: 'Konsep 02',
  },
  {
    slug: 'kevin-transport-tour',
    brandName: 'Kevin Transport & Tour Kupang',
    category: 'Pariwisata & F&B',
    industryTag: 'Travel & Wisata NTT',
    address: 'Kota Kupang & Labuan Bajo, NTT',
    mapsQuery: 'Kevin+Transport+Kupang+NTT',
    tagline: 'Layanan tur wisata darat Pulau Timor hingga pelayaran Labuan Bajo.',
    summary:
      'Redesain 3 halaman lengkap dengan foto destinasi Labuan Bajo, Komodo, dan Kupang plus kalkulator trip rombongan.',
    palette: ['#EFE9DC', '#0F2A38', '#C85A32'],
    interactiveFeature: 'Filter rute wisata NTT + Estimator biaya rombongan otomatis',
    serviceTabLabel: 'Paket Wisata',
    yearLabel: 'Konsep 03',
  },
  {
    slug: 'pt-surya-timor-perdana',
    brandName: 'PT Surya Timor Perdana',
    category: 'Konstruksi & Properti',
    industryTag: 'Kontraktor Sipil NTT',
    address: 'Jl. Timor Raya No. 219, Oeba, Kelapa Lima, Kota Kupang',
    mapsQuery: 'PT+Surya+Timor+Perdana+Kupang',
    tagline: 'Perusahaan konstruksi sipil jalan, jembatan, dan gedung di Kupang.',
    summary:
      'Redesain 3 halaman profil perusahaan konstruksi siap tender dengan tabel proyek tersaring dan formulir penawaran RAB.',
    palette: ['#FFFFFF', '#0F172A', '#EA580C'],
    interactiveFeature: 'Tabel kontrak proyek terfilter + Formulir pengajuan tender/RAB',
    serviceTabLabel: 'Proyek & RFQ',
    yearLabel: 'Konsep 04',
  },
  {
    slug: 'my-dental-care-kupang',
    brandName: 'My Dental Care Kupang',
    category: 'Kesehatan & Profesional',
    industryTag: 'Klinik Gigi Spesialis',
    address: 'Jl. Frans Seda, Fatululi, Oebobo, Kota Kupang',
    mapsQuery: 'My+Dental+Care+Kupang',
    tagline: 'Perawatan gigi spesialis ortodonti, konservasi, dan bedah mulut.',
    summary:
      'Redesain 3 halaman klinik gigi modern dengan filter jadwal hari praktik dan pemilih slot reservasi antrean.',
    palette: ['#F3F9F7', '#0D4A42', '#D95F43'],
    interactiveFeature: 'Filter jadwal dokter + Pemilih slot antrean kunjungan',
    serviceTabLabel: 'Jadwal & Antrean',
    yearLabel: 'Konsep 05',
  },
  {
    slug: 'paradox-coffee-roastery',
    brandName: 'Paradox Coffee & Roastery',
    category: 'Pariwisata & F&B',
    industryTag: 'Coffee Shop & Roastery',
    address: 'Jl. W.J. Lalamentik, Oebobo, Kota Kupang',
    mapsQuery: 'Paradox+Coffee+Roastery+Kupang',
    tagline: 'Roastery kopi lokal dan tempat kerja nyaman di W.J. Lalamentik.',
    summary:
      'Redesain 3 halaman roastery dengan katalog menu terfilter, keranjang pesanan live, serta opsi reservasi meja.',
    palette: ['#1A1411', '#F3ECE1', '#C67B30'],
    interactiveFeature: 'Filter menu seduh & pastry + Keranjang pesan & reservasi meja',
    serviceTabLabel: 'Menu & Roastery',
    yearLabel: 'Konsep 06',
  },
  {
    slug: 'perumahan-eza-jaya',
    brandName: 'Perumahan Eza Jaya Kupang',
    category: 'Konstruksi & Properti',
    industryTag: 'Developer Perumahan',
    address: 'Kota Kupang, Nusa Tenggara Timur',
    mapsQuery: 'Perumahan+Eza+Jaya+Kupang',
    tagline: 'Pengembang hunian keluarga subsidi dan komersial siap KPR.',
    summary:
      'Redesain 3 halaman pemasaran properti dengan filter tipe unit rumah dan kalkulator simulasi cicilan KPR.',
    palette: ['#F2F1EE', '#1B3B2B', '#9E7630'],
    interactiveFeature: 'Filter klaster rumah + Kalkulator angsuran KPR aktif',
    serviceTabLabel: 'Klaster & KPR',
    yearLabel: 'Konsep 07',
  },
  {
    slug: 'ph-fernandez-law',
    brandName: 'Kantor Pengacara PH. Fernandez, SH.',
    category: 'Kesehatan & Profesional',
    industryTag: 'Kantor Advokat Kupang',
    address: 'Jl. El Tari II No. 3, Kota Kupang, NTT',
    mapsQuery: 'Kantor+Pengacara+PH+Fernandez+Kupang',
    tagline: 'Pendampingan hukum perdata, korporasi, dan pertanahan di NTT.',
    summary:
      'Redesain 3 halaman firma advokat berwibawa dengan pengalih bidang praktik dan sistem pengajuan konsultasi bernomor referensi.',
    palette: ['#FAF9F6', '#0D1B2A', '#7C2D36'],
    interactiveFeature: 'Eksplorasi bidang hukum + Penerbit nomor berkas konsultasi',
    serviceTabLabel: 'Bidang Praktik',
    yearLabel: 'Konsep 08',
  },
  {
    slug: 'lsj-express-kupang',
    brandName: 'LSJ Express Kargo Kupang',
    category: 'Logistik & Otomotif',
    industryTag: 'Ekspedisi Laut & Udara',
    address: 'Kota Kupang, NTT (Rute Jakarta - Surabaya - Kupang)',
    mapsQuery: 'LSJ+Express+Kupang',
    tagline: 'Pengiriman kargo kapal laut, motor, dan barang grosir rute Jawa ke Kupang.',
    summary:
      'Redesain 3 halaman logistik dengan utilitas hitung tarif berdasarkan berat kilogram dan pelacak resi interaktif.',
    palette: ['#0B1120', '#2563EB', '#EAB308'],
    interactiveFeature: 'Kalkulator tarif per kg + Pelacak resi LSJ-2601 s/d 2603',
    serviceTabLabel: 'Tarif & Lacak Resi',
    yearLabel: 'Konsep 09',
  },
  {
    slug: 'studio-gio-architect',
    brandName: 'Studio Gio Architect Kupang',
    category: 'Konstruksi & Properti',
    industryTag: 'Arsitektur & Desain',
    address: 'Kota Kupang, Nusa Tenggara Timur',
    mapsQuery: 'Studio+Gio+Architect+Kupang',
    tagline: 'Perancangan gedung komersial, hunian tropis, dan lanskap di NTT.',
    summary:
      'Redesain 3 halaman biro arsitektur dengan galeri karya, pengalih spesifikasi material, dan estimator biaya per m2.',
    palette: ['#FFFFFF', '#E7E5E4', '#B45309'],
    interactiveFeature: 'Detail material proyek + Kalkulator estimasi desain per m2',
    serviceTabLabel: 'Karya & Estimasi',
    yearLabel: 'Konsep 10',
  },
];

export function getShowcaseBySlug(slug: string): ShowcaseItem | undefined {
  return SHOWCASES.find((item) => item.slug === slug);
}
