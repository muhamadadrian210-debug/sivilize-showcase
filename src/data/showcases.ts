export type ShowcaseCategory =
  | 'Pariwisata & F&B'
  | 'Konstruksi & Properti'
  | 'Kesehatan & Profesional'
  | 'Logistik & Otomotif';

export interface ShowcaseItem {
  slug: string;
  brandName: string;
  category: ShowcaseCategory;
  industryTag: string;
  location: string;
  tagline: string;
  summary: string;
  palette: [string, string, string];
  designStyle: string;
  interactiveFeature: string;
  yearLabel: string;
}

export const SHOWCASES: ShowcaseItem[] = [
  {
    slug: 'savu-voyages',
    brandName: 'Savu Voyages',
    category: 'Pariwisata & F&B',
    industryTag: 'Travel & Open Trip',
    location: 'Labuan Bajo, Sumba & Rote',
    tagline: 'Ekspedisi laut timur dengan kurasi kapal pinisi dan rute privat.',
    summary:
      'Platform pemesanan paket wisata bahari Indonesia Timur dengan filter destinasi dan kalkulator estimasi biaya rombongan secara langsung.',
    palette: ['#EFE9DC', '#0F2A38', '#C85A32'],
    designStyle: 'Editorial Pasir & Laut Dalam',
    interactiveFeature: 'Filter destinasi + Estimator biaya trip rombongan',
    yearLabel: 'Konsep 01',
  },
  {
    slug: 'teras-timora',
    brandName: 'Teras Timora Resort',
    category: 'Pariwisata & F&B',
    industryTag: 'Hotel & Resort Butik',
    location: 'Pantai Lasiana, Kota Kupang',
    tagline: 'Akomodasi tepi tebing menghadap Teluk Kupang.',
    summary:
      'Situs perhotelan butik dengan pilihan tipe paviliun, pengaturan jumlah malam, serta tambahan sarapan dan antar-jemput Bandara El Tari.',
    palette: ['#F5F2EB', '#1C1B19', '#9A7438'],
    designStyle: 'Hospitality Hangat & Minimalis',
    interactiveFeature: 'Tab tipe kamar + Simulasi total menginap & add-on',
    yearLabel: 'Konsep 02',
  },
  {
    slug: 'nusa-karya-mandiri',
    brandName: 'PT Nusa Karya Mandiri',
    category: 'Konstruksi & Properti',
    industryTag: 'Kontraktor Sipil & Tender',
    location: 'Kelapa Lima, Kota Kupang',
    tagline: 'Rekayasa jalan, jembatan, dan gedung pemerintahan di NTT.',
    summary:
      'Profil perusahaan konstruksi siap tender dengan tabel riwayat proyek yang dapat disaring serta formulir permintaan penawaran RAB cepat.',
    palette: ['#FFFFFF', '#0F172A', '#EA580C'],
    designStyle: 'Grid Arsitektural & Monospace Teknis',
    interactiveFeature: 'Tabel proyek terfilter + Formulir RFQ penawaran RAB',
    yearLabel: 'Konsep 03',
  },
  {
    slug: 'senyum-oebobo',
    brandName: 'Klinik Gigi Senyum Oebobo',
    category: 'Kesehatan & Profesional',
    industryTag: 'Klinik Gigi & Estetika',
    location: 'Oebobo, Kota Kupang',
    tagline: 'Perawatan ortodonti, bedah mulut, dan estetika gigi keluarga.',
    summary:
      'Website klinik medis dengan filter jadwal dokter berdasarkan hari serta sistem pemilihan slot antrean langkah demi langkah.',
    palette: ['#F3F9F7', '#0D4A42', '#D95F43'],
    designStyle: 'Klinis Bersih & Ramah Pasien',
    interactiveFeature: 'Filter jadwal dokter + Pemilih slot reservasi antrean',
    yearLabel: 'Konsep 04',
  },
  {
    slug: 'kopi-pagi-flobamora',
    brandName: 'Kopi Pagi Flobamora',
    category: 'Pariwisata & F&B',
    industryTag: 'Roastery & Coffee House',
    location: 'Fatululi, Kota Kupang',
    tagline: 'Sangrai harian biji arabika Flores Bajawa dan Manggarai.',
    summary:
      'Katalog menu kedai kopi dan roastery dengan keranjang pesanan interaktif, perhitungan subtotal otomatis, dan opsi reservasi meja.',
    palette: ['#1A1411', '#F3ECE1', '#C67B30'],
    designStyle: 'Espresso Gelap & Kertas Perkamen',
    interactiveFeature: 'Filter menu + Keranjang pesanan & reservasi meja',
    yearLabel: 'Konsep 05',
  },
  {
    slug: 'griya-lontar',
    brandName: 'Griya Lontar Residence',
    category: 'Konstruksi & Properti',
    industryTag: 'Developer Perumahan',
    location: 'Oebobo & Penfui, Kupang',
    tagline: 'Hunian tropis modern dengan akses cepat ke pusat kota.',
    summary:
      'Etalase klaster perumahan dilengkapi filter tipe unit dan kalkulator simulasi cicilan KPR dengan pengaturan uang muka dan tenor.',
    palette: ['#F2F1EE', '#1B3B2B', '#9E7630'],
    designStyle: 'Beton Hangat & Hijau Pinus',
    interactiveFeature: 'Filter klaster rumah + Kalkulator cicilan KPR aktif',
    yearLabel: 'Konsep 06',
  },
  {
    slug: 'pramana-partners',
    brandName: 'Pramana & Partners',
    category: 'Kesehatan & Profesional',
    industryTag: 'Firma Hukum & Pajak',
    location: 'Jalan El Tari, Kupang',
    tagline: 'Pendampingan hukum korporasi, agraria, dan kepatuhan pajak.',
    summary:
      'Situs firma hukum dan konsultan bisnis dengan pengalih bidang praktik dan formulir ringkas konsultasi ber nomor referensi otomatis.',
    palette: ['#FAF9F6', '#0D1B2A', '#7C2D36'],
    designStyle: 'Editorial Hukum Formal & Serif Klasik',
    interactiveFeature: 'Pengalih bidang praktik + Pengajuan konsultasi ber-ID',
    yearLabel: 'Konsep 07',
  },
  {
    slug: 'kargo-timur-express',
    brandName: 'Kargo Timur Express',
    category: 'Logistik & Otomotif',
    industryTag: 'Ekspedisi Laut & Udara',
    location: 'Tenau, Kupang - Surabaya - Jakarta',
    tagline: 'Distribusi kontainer, kargo udara, dan pengiriman antar-pulau.',
    summary:
      'Portal logistik dengan dua utilitas utama: cek estimasi tarif pengiriman berdasarkan berat serta pelacak resi demo dengan linimasa status.',
    palette: ['#0B1120', '#2563EB', '#EAB308'],
    designStyle: 'Utilitas Logistik & Data Tabular',
    interactiveFeature: 'Kalkulator cek tarif + Pelacak resi KTE-2601 s/d 2603',
    yearLabel: 'Konsep 08',
  },
  {
    slug: 'cendana-autorent',
    brandName: 'Cendana Auto Rent',
    category: 'Logistik & Otomotif',
    industryTag: 'Rental Mobil & Armada Dinas',
    location: 'Bandara El Tari, Kupang',
    tagline: 'Armada MPV, SUV 4x4, dan minibus siap dinas maupun wisata.',
    summary:
      'Katalog sewa kendaraan dengan filter kelas mobil, toggle lepas kunci atau dengan sopir, serta pengatur jumlah hari yang menghitung harga seketika.',
    palette: ['#111315', '#F4F4F5', '#DC2626'],
    designStyle: 'Otomotif Tegas & Kontras Tinggi',
    interactiveFeature: 'Toggle lepas kunci/sopir + Hitung total sewa harian',
    yearLabel: 'Konsep 09',
  },
  {
    slug: 'ruang-teduh-studio',
    brandName: 'Ruang Teduh Studio',
    category: 'Konstruksi & Properti',
    industryTag: 'Arsitektur & Interior',
    location: 'Kota Kupang, NTT',
    tagline: 'Rancangan arsitektur iklim tropis kering dan interior fungsional.',
    summary:
      'Portofolio studio arsitektur dengan pengalih spesifikasi material dan denah serta kalkulator estimasi biaya jasa desain hingga bangun.',
    palette: ['#FFFFFF', '#E7E5E4', '#B45309'],
    designStyle: 'Galeri Arsitektur Minimalis',
    interactiveFeature: 'Detail material proyek + Kalkulator estimasi desain/bangun',
    yearLabel: 'Konsep 10',
  },
];

export function getShowcaseBySlug(slug: string): ShowcaseItem | undefined {
  return SHOWCASES.find((item) => item.slug === slug);
}
