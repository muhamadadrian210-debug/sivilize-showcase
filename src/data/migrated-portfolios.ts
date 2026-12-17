export type MigratedCategory =
  | 'Instansi & Live Client'
  | 'Asosiasi & Properti'
  | 'Keamanan Siber'
  | 'F&B, Ritel & Kesehatan'
  | 'Pendidikan & Kreatif';

export interface MigratedPortfolioItem {
  id: string;
  title: string;
  clientType: string;
  category: MigratedCategory;
  division: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  previewImage?: string;
  statusLabel: string;
}

export const MIGRATED_CATEGORIES: ('Semua' | MigratedCategory)[] = [
  'Semua',
  'Instansi & Live Client',
  'Asosiasi & Properti',
  'Keamanan Siber',
  'F&B, Ritel & Kesehatan',
  'Pendidikan & Kreatif',
];

export const MIGRATED_PORTFOLIOS: MigratedPortfolioItem[] = [
  {
    id: 'inatews-bmkg',
    title: 'InaTEWS GeoF (Sistem Monitoring Seismograf BMKG)',
    clientType: 'Stasiun Geofisika Kelas I Kupang (BMKG) - Instansi Pemerintah',
    category: 'Instansi & Live Client',
    division: 'Sivilize Software & Sivilize Aegis',
    description:
      'Sistem informasi manajemen dan pemantauan 39 stasiun seismograf InaTEWS berbasis peta geospasial 3D (MapLibre GL), inventarisasi sensor dan telemetri VSAT/GSM, jadwal kalibrasi instrumen, cetak laporan resmi berkop BMKG, serta pengamanan berlapis standar OWASP.',
    techStack: ['MapLibre 3D GIS', 'Node.js Native', 'OWASP Hardening', '39 Stasiun Seismograf'],
    liveUrl: 'https://inatews-geof-bmkg.vercel.app',
    previewImage: '/images/portfolio/inatews-bmkg.webp',
    statusLabel: 'Sistem Instansi BMKG',
  },
  {
    id: 'aegis-fintech-api',
    title: 'Fintech Core API & Payment Gateway Security Audit',
    clientType: 'Financial Technology & Digital Payment - Confidential NDA',
    category: 'Keamanan Siber',
    division: 'Sivilize Aegis',
    description:
      'Uji penetrasi black-box & grey-box berstandar OWASP API Security Top 10 pada 42 endpoint transaksi finansial. Mengidentifikasi dan meremediasi kerentanan BOLA/IDOR, mitigasi token JWT tampering, dan penguatan enkripsi payload AES-256 sebelum rilis publik.',
    techStack: ['OWASP Top 10 API', 'CVSS v3.1 Remediation', 'AES-256 Payload', 'NDA Protected'],
    statusLabel: 'Audit NDA Protected',
  },
  {
    id: 'aegis-healthcare-rme',
    title: 'Sistem Rekam Medis Elektronik (RME) & Clinic Portal Hardening',
    clientType: 'Healthcare Provider & Hospital Portal - Sanitized NDA Case',
    category: 'Keamanan Siber',
    division: 'Sivilize Aegis',
    description:
      'Audit keamanan menyeluruh pada sistem rekam medis elektronik terintegrasi. Menutup celah Broken Access Control dan SQL Injection pada database pasien, penguatan session hijacking rate limiter, serta penerbitan Laporan Audit Keamanan resmi dari PT Sivilize Corp Indonesia.',
    techStack: ['Healthcare Security', 'SQLi & BAC Hardening', 'Rate Limiter', 'Official PT Clearance'],
    statusLabel: 'Remediated & Certified',
  },
  {
    id: 'apersi-dpd-ntt',
    title: 'Portal Digital APERSI DPD NTT',
    clientType: 'Asosiasi Pengembang Perumahan dan Permukiman Seluruh Indonesia',
    category: 'Asosiasi & Properti',
    division: 'SiWeb Production & Sivilize Software',
    description:
      'Portal resmi asosiasi pengembang perumahan (APERSI) yang memuat direktori developer anggota terverifikasi, pengajuan rekomendasi KPR FLPP, pelacakan status registrasi real-time, publikasi regulasi, dan agenda organisasi.',
    techStack: ['Next.js App Router', 'PostgreSQL', 'Direktori Anggota', 'Tracking KPR FLPP'],
    liveUrl: 'https://apersi-dpd-ntt.vercel.app',
    previewImage: '/images/portfolio/apersi-dpd-ntt.webp',
    statusLabel: 'Portal Asosiasi Resmi',
  },
  {
    id: 'adina-rahmah',
    title: 'Adina Rahmah Official Portal',
    clientType: 'KOL, Brand Ambassador & Interactive Media Kit',
    category: 'Instansi & Live Client',
    division: 'SiWeb Production',
    description:
      'Portal kreator resmi dan media kit terverifikasi dengan analitik engagement real-time, kalkulator rate card, portofolio kampanye brand, dan sistem penjadwalan kolaborasi terhubung ke database.',
    techStack: ['React 19', 'TypeScript', 'Neon Serverless DB', 'Dynamic Rate Card'],
    liveUrl: 'https://adinastudios.vercel.app',
    previewImage: '/images/portfolio/adina-rahmah.webp',
    statusLabel: 'Live Production',
  },
  {
    id: 'avocandoe-id',
    title: 'Avocandoe.id (Katalog & Quick Cart Buah Segar)',
    clientType: 'Retail Agribisnis & Direct-to-Consumer E-Commerce',
    category: 'F&B, Ritel & Kesehatan',
    division: 'SiWeb Production',
    description:
      'Platform katalog digital interaktif dan kalkulator pesanan cepat (Quick Cart) untuk ritel buah segar pilihan dengan inspeksi kualitas produk, kemitraan reseller, dan checkout otomatis terformat ke WhatsApp.',
    techStack: ['React 19', 'Quick Cart Calculator', 'WhatsApp Checkout', 'Mobile-First UI'],
    liveUrl: 'https://avocandoe.vercel.app',
    previewImage: '/images/portfolio/avocandoe.webp',
    statusLabel: 'Live Production',
  },
  {
    id: 'kaluna-creative',
    title: 'Kaluna Creative',
    clientType: 'Creative Agency & Production House',
    category: 'Instansi & Live Client',
    division: 'SiWeb Production & Sivilize Software',
    description:
      'Platform website profil agensi sinematik dan strategis berarsitektur modern dengan performa tinggi serta Custom Dynamic Admin Dashboard untuk pengelolaan konten dan portofolio mandiri.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Admin CMS'],
    liveUrl: 'https://kaluna-creative.vercel.app',
    previewImage: '/images/portfolio/kaluna-creative.webp',
    statusLabel: 'Live Production',
  },
  {
    id: 'enggar-putri',
    title: 'Enggar Putri Official',
    clientType: 'Content Creator / Digital Media Kit & Rate Card',
    category: 'Instansi & Live Client',
    division: 'SiWeb Production',
    description:
      'Website personal branding dan media kit interaktif untuk kreator digital, dilengkapi live dynamic rate card, showcase portofolio kolaborasi brand, dan pemesanan langsung ke WhatsApp.',
    techStack: ['Modern Web Stack', 'Responsive UI', 'Dynamic Rate Card', 'WhatsApp Integration'],
    liveUrl: 'https://enggarputri-ratecard.vercel.app',
    previewImage: '/images/portfolio/enggar-putri.webp',
    statusLabel: 'Live Production',
  },
  {
    id: 'sivilize-hub-pro',
    title: 'Sivilize Hub Pro',
    clientType: 'Kontraktor, Konsultan & Manajemen Proyek',
    category: 'Instansi & Live Client',
    division: 'Sivilize Software',
    description:
      'Dasbor digital bagi kontraktor dan tim proyek untuk perhitungan Rencana Anggaran Biaya (RAB), database AHSP SNI, kendali biaya, dan laporan Kurva S real-time.',
    techStack: ['React', 'Node.js', 'MySQL', 'AHSP Database'],
    liveUrl: 'https://sivilize-hub-pro.vercel.app',
    previewImage: '/images/portfolio/sivilize-hub-pro.webp',
    statusLabel: 'Live SaaS Portal',
  },
  {
    id: 'sikasir-pos',
    title: 'SiKasir Cloud POS',
    clientType: 'Ritel, Minimarket & UMKM',
    category: 'Instansi & Live Client',
    division: 'Sivilize Software',
    description:
      'Solusi kasir digital berbasis Progressive Web App (PWA) untuk transaksi cepat, cetak struk thermal Bluetooth, pemindai barcode, dan laporan penjualan harian.',
    techStack: ['PWA', 'Express.js', 'MySQL', 'Thermal Print'],
    liveUrl: 'https://sikasir-alpha.vercel.app',
    previewImage: '/images/portfolio/sikasir-pos.webp',
    statusLabel: 'Live SaaS Portal',
  },
  {
    id: 'surya-utami-konstruksi',
    title: 'PT Surya Utami Konstruksi',
    clientType: 'Company Profile PT Siap Tender',
    category: 'Asosiasi & Properti',
    division: 'SiWeb Production',
    description:
      'Website company profile resmi perusahaan jasa konstruksi yang memuat profil legalitas perseroan, daftar keahlian teknik, galeri proyek terselesaikan, dan unduh profil perusahaan.',
    techStack: ['Company Profile PT', 'Galeri Proyek', 'Dokumen Legalitas', 'SEO B2B'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'sivilize-estate',
    title: 'Sivilize Estate & Residence',
    clientType: 'Agensi Properti & Developer Perumahan',
    category: 'Asosiasi & Properti',
    division: 'SiWeb Production',
    description:
      'Portal listing hunian dan real estate dengan filter lokasi kota, kisaran harga, spesifikasi unit, jadwal survei lokasi, dan kalkulator cicilan KPR interaktif.',
    techStack: ['Listing Properti', 'Kalkulator KPR', 'Booking Survei', 'Lead Capture'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'grand-horizon-resort',
    title: 'Grand Horizon Luxury Resort',
    clientType: 'Perhotelan & Hospitality',
    category: 'Asosiasi & Properti',
    division: 'SiWeb Production',
    description:
      'Portal showcase perhotelan dengan pengecekan ketersediaan kamar, galeri fasilitas suite, penawaran paket menginap, dan manajemen reservasi tamu.',
    techStack: ['Booking Kamar', 'Galeri Suite', 'Ketersediaan Tanggal', 'WhatsApp Desk'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'kopi-senja-resto',
    title: 'Kopi Senja & Resto F&B',
    clientType: 'Web Cafe, Bistro & Restoran',
    category: 'F&B, Ritel & Kesehatan',
    division: 'SiWeb Production',
    description:
      'Website profil kafe dan restoran dengan tampilan katalog menu makanan serta minuman, reservasi meja, informasi jam operasional cabang, dan pemesanan WhatsApp.',
    techStack: ['Digital Menu', 'Reservasi Meja', 'Order WhatsApp', 'Mobile-First UI'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'apotek-medika',
    title: 'Apotek Medika 24 Jam & Klinik',
    clientType: 'Website Klinik & Apotek Farmasi',
    category: 'F&B, Ritel & Kesehatan',
    division: 'SiWeb Production',
    description:
      'Website layanan kesehatan dan apotek yang menampilkan jadwal praktek dokter, katalog obat dan alat kesehatan, penyematan peta lokasi, serta chat admin 24 jam.',
    techStack: ['Jadwal Dokter', 'Katalog Farmasi', 'Lokasi Maps', 'Pendaftaran Pasien'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'distro-fashion',
    title: 'Distro Fashion & Apparels',
    clientType: 'Toko Online Checkout WhatsApp',
    category: 'F&B, Ritel & Kesehatan',
    division: 'SiWeb Production',
    description:
      'Katalog produk fashion dan apparel responsif dengan fitur pemilihan varian ukuran serta warna, keranjang belanja, dan checkout terformat otomatis ke WhatsApp.',
    techStack: ['Katalog Produk', 'Varian Ukuran', 'Checkout WhatsApp', 'Tanpa Komisi'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'yayasan-tunasmuda',
    title: 'Sekolah Yayasan Tunasmuda',
    clientType: 'Website Lembaga Pendidikan & PPDB',
    category: 'Pendidikan & Kreatif',
    division: 'SiWeb Production',
    description:
      'Website resmi lembaga pendidikan dan yayasan sekolah berisi profil kurikulum, agenda kegiatan, pengumuman akademik, dan formulir Penerimaan Peserta Didik Baru (PPDB).',
    techStack: ['Portal Sekolah', 'Formulir PPDB', 'Profil Yayasan', 'CMS Pengumuman'],
    statusLabel: 'Katalog SiWeb',
  },
  {
    id: 'undangan-moments',
    title: 'Undangan Digital Moments',
    clientType: 'Undangan Digital & Event Interaktif',
    category: 'Pendidikan & Kreatif',
    division: 'SiWeb Production',
    description:
      'Undangan digital responsif dengan sistem nama tamu dinamis, formulir konfirmasi kehadiran (RSVP), integrasi lokasi peta acara, dan hitung mundur jadwal.',
    techStack: ['RSVP Interaktif', 'Tamu Kustom', 'Peta Acara', 'Mobile Responsive'],
    statusLabel: 'Katalog SiWeb',
  },
];
