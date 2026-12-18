// Konfigurasi utama website, navigasi, dan kontak WhatsApp Suasana Developer

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroFact {
  value: string;
  label: string;
  tone: 'brand' | 'ink' | 'emerald';
}

// Ganti dengan nomor WhatsApp resmi Suasana Developer (format 628...) sebelum deploy
const WHATSAPP_NUMBER = '6281200000000';
const WHATSAPP_PREFILL =
  'Halo tim Suasana Developer, saya ingin menjadwalkan demo aplikasi Notaris App untuk kantor Notaris & PPAT kami.';

export const SITE = {
  productName: 'Notaris App',
  makerName: 'Suasana Developer',
  fullBrand: 'Notaris App oleh Suasana Developer',
  appUrl: 'https://client.suasanadeveloper.com',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`,
  seo: {
    title: 'Notaris App oleh Suasana Developer | Sistem Administrasi Notaris & PPAT',
    description:
      'Platform web buatan Suasana Developer untuk mengelola warkah digital 15MB, akta Notaris & PPAT, kontrol PIC lapangan, kunci PIN 6 digit, QR Tracking klien, hingga laporan PDF dan backup JSON.'
  },
  navLinks: [
    { label: 'Platform', href: '#tampilan-sistem' },
    { label: 'Ekosistem QR', href: '#ekosistem-qr' },
    { label: 'Keamanan', href: '#keamanan-jabatan' },
    { label: '19 Modul', href: '#modul-back-office' },
    { label: 'FAQ', href: '#faq' }
  ] satisfies NavLink[],
  hero: {
    headlineLines: [
      'Administrasi Notaris',
      'dan PPAT yang tertib',
      'di setiap tahap'
    ],
    lead: 'Satu sistem web buatan Suasana Developer untuk menata warkah digital 15MB, penomoran akta Notaris dan PPAT, kontrol PIC lapangan, hingga QR Tracking mandiri bagi klien.',
    primaryCta: 'Jadwalkan Demo WhatsApp',
    secondaryCta: 'Masuk Aplikasi',
    facts: [
      { value: '19 Modul', label: 'Notaris & PPAT', tone: 'brand' },
      { value: 'PIN 6 Digit', label: 'Akses Berjenjang', tone: 'ink' },
      { value: 'QR & JSON', label: 'Portal & Arsip', tone: 'emerald' }
    ] satisfies HeroFact[]
  }
} as const;
