export type ShowcaseCategory =
  | 'Pariwisata & F&B'
  | 'Konstruksi & Properti'
  | 'Kesehatan & Profesional'
  | 'Logistik & Otomotif';

export type DemoSubpage = 'beranda' | 'tentang' | 'layanan' | 'galeri' | 'kontak';

export interface ShowcaseNavLabels {
  tentang: string;
  layanan: string;
  galeri: string;
  kontak: string;
}

export interface ShowcaseItem {
  slug: string;
  brandName: string;
  category: ShowcaseCategory;
  industryTag: string;
  address: string;
  mapsQuery: string;
  tagline: string;
  summary: string;
  designDirection: string;
  palette: [string, string, string];
  interactiveFeature: string;
  serviceTabLabel: string;
  navLabels: ShowcaseNavLabels;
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
      'Katalog kendaraan lengkap dengan pemilihan mode lepas kunci atau sopir, kalkulator sewa harian, dan pemesanan unit langsung.',
    designDirection: 'Katalog Otomotif Kontras Tinggi',
    palette: ['#111315', '#F4F4F5', '#DC2626'],
    interactiveFeature: 'Filter armada + Kalkulator sewa harian + Booking unit',
    serviceTabLabel: 'Armada & Tarif',
    navLabels: {
      tentang: 'Profil & Syarat',
      layanan: 'Armada & Tarif',
      galeri: 'Paket Wisata',
      kontak: 'Booking & Lokasi',
    },
    yearLabel: '01',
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
      'Situs akomodasi dengan pilihan tipe kamar, pengaturan malam menginap, layanan jemput El Tari, dan penerbitan tiket reservasi.',
    designDirection: 'Hospitality Editorial Klasik',
    palette: ['#F5F2EB', '#1C1B19', '#9A7438'],
    interactiveFeature: 'Pemilihan tipe kamar + Hitung biaya malam + Reservasi',
    serviceTabLabel: 'Kamar & Reservasi',
    navLabels: {
      tentang: 'Tentang Hotel',
      layanan: 'Kamar & Tarif',
      galeri: 'Ruang Rapat',
      kontak: 'Reservasi & Peta',
    },
    yearLabel: '02',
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
      'Portal pemesanan tur Labuan Bajo, Pulau Komodo, dan Kupang lengkap dengan estimator anggaran rombongan serta pengajuan jadwal.',
    designDirection: 'Majalah Wisata Pasir Hangat',
    palette: ['#EFE9DC', '#0F2A38', '#C85A32'],
    interactiveFeature: 'Filter rute wisata + Kalkulator grup + Pengajuan jadwal',
    serviceTabLabel: 'Paket Wisata',
    navLabels: {
      tentang: 'Profil & FAQ',
      layanan: 'Paket & Hitung Grup',
      galeri: 'Jadwal Harian',
      kontak: 'Pesan Tur & Lokasi',
    },
    yearLabel: '03',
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
      'Profil konstruksi siap tender lengkap dengan daftar kontrak kerja, filter sektor sipil, serta formulir undangan RAB dan survei.',
    designDirection: 'Arsitektur Grid Tajam 0px',
    palette: ['#FFFFFF', '#0F172A', '#EA580C'],
    interactiveFeature: 'Tabel kontrak proyek terfilter + Pengajuan tender RAB',
    serviceTabLabel: 'Proyek & RFQ',
    navLabels: {
      tentang: 'Profil & Legalitas',
      layanan: 'Daftar Proyek & RFQ',
      galeri: 'Dokumentasi Lapangan',
      kontak: 'Kantor & Tender',
    },
    yearLabel: '04',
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
      'Website layanan klinik gigi dengan penyaring jadwal dokter spesialis, pemilihan jam praktik, dan penerbitan tiket kunjungan.',
    designDirection: 'Klinis Bersih Skandinavia',
    palette: ['#F3F9F7', '#0D4A42', '#D95F43'],
    interactiveFeature: 'Filter jadwal dokter + Pemilih jam kunjungan + Tiket',
    serviceTabLabel: 'Jadwal & Antrean',
    navLabels: {
      tentang: 'Tim & Fasilitas',
      layanan: 'Jadwal Dokter',
      galeri: 'Biaya & Tanya Jawab',
      kontak: 'Daftar Kunjungan',
    },
    yearLabel: '05',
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
      'Katalog menu kedai kopi dan roastery lengkap dengan keranjang pesanan interaktif, pilihan reservasi meja, dan konfirmasi order.',
    designDirection: 'Zine Cetak Roastery Lokal',
    palette: ['#1A1411', '#F3ECE1', '#C67B30'],
    interactiveFeature: 'Filter menu + Keranjang pesan & reservasi meja',
    serviceTabLabel: 'Menu & Roastery',
    navLabels: {
      tentang: 'Cerita Roastery',
      layanan: 'Menu & Pesan Meja',
      galeri: 'Biji Kopi Kemasan',
      kontak: 'Lokasi & Reservasi',
    },
    yearLabel: '06',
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
      'Katalog tipe perumahan subsidi dan komersial dengan kalkulator cicilan KPR aktif serta penjadwalan survei unit.',
    designDirection: 'Brosur Hunian Hijau Hutan',
    palette: ['#F2F1EE', '#1B3B2B', '#9E7630'],
    interactiveFeature: 'Filter klaster unit + Kalkulator angsuran KPR + Survei',
    serviceTabLabel: 'Klaster & KPR',
    navLabels: {
      tentang: 'Profil & Spesifikasi',
      layanan: 'Tipe Rumah & KPR',
      galeri: 'Perbandingan & Berkas',
      kontak: 'Survei Lokasi',
    },
    yearLabel: '07',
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
      'Portal layanan hukum perdata, agraria, dan korporasi dilengkapi pengalih bidang praktik serta pendaftaran berkas konsultasi.',
    designDirection: 'Monograf Surat Kabar Hukum',
    palette: ['#FAF9F6', '#0D1B2A', '#7C2D36'],
    interactiveFeature: 'Eksplorasi bidang hukum + Pendaftaran jadwal konsultasi',
    serviceTabLabel: 'Bidang Praktik',
    navLabels: {
      tentang: 'Profil Kantor',
      layanan: 'Bidang Praktik',
      galeri: 'Panduan Hukum',
      kontak: 'Konsultasi & Alamat',
    },
    yearLabel: '08',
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
      'Portal logistik dengan kalkulator estimasi ongkos kirim per kilogram, pelacak status resi pengiriman, dan jadwal jemput kargo.',
    designDirection: 'Portal Operasional Pelabuhan',
    palette: ['#0B1120', '#2563EB', '#EAB308'],
    interactiveFeature: 'Cek tarif kargo + Pelacak resi LSJ-2601 s/d 2603',
    serviceTabLabel: 'Tarif & Lacak Resi',
    navLabels: {
      tentang: 'Gudang & Armada',
      layanan: 'Cek Tarif & Resi',
      galeri: 'Tarif Kirim Motor',
      kontak: 'Jemput Kargo',
    },
    yearLabel: '09',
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
      'Galeri karya arsitektur dan interior beserta rincian spesifikasi material serta kalkulator estimasi biaya jasa desain dan bangun.',
    designDirection: 'Monograf Arsitektur Galeri Putih',
    palette: ['#FFFFFF', '#E7E5E4', '#B45309'],
    interactiveFeature: 'Detail material proyek + Kalkulator estimasi per m2',
    serviceTabLabel: 'Karya & Estimasi',
    navLabels: {
      tentang: 'Tahap Kerja',
      layanan: 'Kalkulator m2',
      galeri: 'Galeri Material',
      kontak: 'Konsultasi Proyek',
    },
    yearLabel: '10',
  },
];

export function getShowcaseBySlug(slug: string): ShowcaseItem | undefined {
  return SHOWCASES.find((item) => item.slug === slug);
}
