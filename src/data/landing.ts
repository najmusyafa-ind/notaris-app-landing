// Data konten tiap section landing page berdasarkan User Guide Aplikasi Notaris v2.0

export interface EditorialNote {
  title: string;
  description: string;
}

export interface ScreenshotItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface LedgerPillar {
  number: string;
  title: string;
  description: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const DASHBOARD_STAGE = {
  headingLines: ['Tampilan asli ruang kerja', 'dashboard Notaris App'],
  lead: 'Seluruh ringkasan jumlah klien, pembayaran, dokumen warkah, konsultasi, hingga grafik transaksi tampil nyata di browser kantor tanpa instalasi perangkat lunak tambahan.',
  browserUrl: 'client.suasanadeveloper.com/dashboard',
  browserBadge: 'Tangkapan Layar Resmi',
  screenshot: {
    src: '/images/ui_dashboard.webp',
    alt: 'Tangkapan layar asli halaman Dashboard Notaris App menampilkan 4 kartu KPI, grafik tren klien, dan sidebar navigasi back office',
    caption: 'Dashboard utama Notaris App berbasis web',
    width: 1235,
    height: 630
  } satisfies ScreenshotItem,
  notes: [
    {
      title: 'Navigasi Back Office Terpusat',
      description:
        'Sidebar mengambang memisahkan menu operasional harian dari Warkah, Notaris, PPAT, Laporan, dan Backup JSON.'
    },
    {
      title: 'Pantauan Klien & Pembayaran',
      description:
        'Empat metrik KPI dan grafik tren bulanan membantu pemilik kantor membaca ritme akta serta status pembayaran.'
    },
    {
      title: 'Berjalan di Browser Kantor',
      description:
        'Cukup Google Chrome, Microsoft Edge, atau Mozilla Firefox pada komputer atau laptop dengan RAM minimal 4GB.'
    }
  ] satisfies EditorialNote[]
} as const;

export const QR_ECOSYSTEM = {
  headingLines: [
    'Klien memantau berkas',
    'lewat QR tanpa menumpuk',
    'chat WhatsApp'
  ],
  lead: 'Notaris App mengubah proses komunikasi berkas yang berulang menjadi tiga pintu digital resmi yang langsung terhubung ke WhatsApp kantor Anda.',
  artwork: {
    src: '/images/art_qr_editorial.webp',
    alt: 'Ilustrasi editorial pemindaian QR Code pada ponsel untuk melacak progres dokumen kenotariatan',
    width: 1280,
    height: 880
  },
  points: [
    {
      title: 'Portal Tracking Klien 5-Tab',
      description:
        'Satu tautan menampilkan Info, Dokumen, Tracking, Biaya, dan Pembayaran lengkap dengan tombol Hubungi via WA.'
    },
    {
      title: 'Link Form Klien Publik & Modal QR',
      description:
        'Bagikan QR atau tautan agar klien mengisi NIK, NPWP, alamat, dan data perusahaan mandiri langsung ke database.'
    },
    {
      title: 'Kartu Profil QR Resmi Notaris & PPAT',
      description:
        'Menampilkan nomor SK Notaris, SK PPAT, No. KTA INI, dan No. KTA IPPAT lengkap dengan tombol Hubungi via WhatsApp dalam satu pindaian.'
    }
  ] satisfies EditorialNote[],
  triptych: [
    {
      src: '/images/ui_client_portal.webp',
      alt: 'Tangkapan layar asli Portal Tracking Klien 5-Tab dengan tab Info, Dokumen, Tracking, Biaya, Pembayaran, dan tombol Hubungi via WA',
      caption: 'Portal Klien 5-Tab: Info, Dokumen, Tracking, Biaya, dan Pembayaran',
      width: 1082,
      height: 669
    },
    {
      src: '/images/ui_qr_modal.webp',
      alt: 'Tangkapan layar asli modal QR Code Klien dengan tombol Salin, Download, dan Share WhatsApp',
      caption: 'QR Code Klien: Salin, Download & Share WA',
      width: 487,
      height: 496
    },
    {
      src: '/images/ui_notary_profile.webp',
      alt: 'Tangkapan layar asli Kartu Profil QR Resmi Notaris berisi SK Notaris, SK PPAT, KTA INI, KTA IPPAT, dan tombol Hubungi via WhatsApp',
      caption: 'Kartu Profil QR SK & KTA Resmi',
      width: 698,
      height: 1063
    }
  ] satisfies ScreenshotItem[]
} as const;

export const SECURITY_VAULT = {
  headingLines: ['Hak akses staf dan otorisasi', 'Notaris dipisah sejak login'],
  lead: 'Kerahasiaan protokol jabatan dan pembukuan kantor dilindungi oleh tiga lapis kendali nyata yang bekerja setiap hari.',
  artwork: {
    src: '/images/art_vault_editorial.webp',
    alt: 'Ilustrasi editorial perisai keamanan kuningan dengan PIN 6 digit yang memisahkan kartu akses staf PIC dan Notaris PPAT',
    width: 1280,
    height: 880
  },
  pillars: [
    {
      title: 'Pemisahan Peran PIC Staff vs Notaris & PPAT',
      description:
        'Setelah login, staf lapangan hanya mengelola data klien dan progres operasional tanpa menyentuh otorisasi akta.'
    },
    {
      title: 'Kunci PIN 6 Digit & Pemulihan Via Email',
      description:
        'Menu sensitif Notaris dan PPAT terkunci PIN atau Access Code, dilengkapi reset PIN satu kali pakai dan pemulihan Lupa Password via email (berlaku 60 menit).'
    },
    {
      title: 'Backup & Restore Data Mandiri Format JSON',
      description:
        'Unduh arsip seluruh data kantor berdasarkan rentang tanggal dan pulihkan kembali kapan saja tanpa terkunci vendor.'
    }
  ] satisfies EditorialNote[],
  topProofs: [
    {
      src: '/images/ui_role_picker.webp',
      alt: 'Tangkapan layar asli halaman Pilih Hak Akses Masuk Sebagai Apa Hari Ini dengan pilihan PIC Staff dan Notaris PPAT',
      caption: 'Layar asli Pilih Hak Akses: PIC Staff (Coral) vs Notaris / PPAT (Emerald)',
      width: 973,
      height: 467
    },
    {
      src: '/images/ui_pin_lock.webp',
      alt: 'Tangkapan layar asli halaman Akses PIN untuk membuka menu sensitif Notaris dan PPAT',
      caption: 'Layar asli Akses PIN untuk membuka menu sensitif Notaris dan PPAT',
      width: 733,
      height: 416
    }
  ] satisfies ScreenshotItem[],
  backupProof: {
    title: 'Kemandirian Arsip JSON',
    description:
      'Pilih Start Date hingga End Date untuk mengunduh file arsip JSON resmi, lalu unggah kembali melalui panel Restore Data kapan pun kantor membutuhkan.',
    screenshot: {
      src: '/images/ui_backup_json.webp',
      alt: 'Tangkapan layar asli halaman Backup Data dan Restore Data format JSON per rentang tanggal',
      caption: 'Panel Backup Data & Restore Data (.json)',
      width: 1012,
      height: 287
    } satisfies ScreenshotItem
  }
} as const;

export const BACK_OFFICE_MODULES = {
  headingLines: ['Sembilan belas modul', 'dalam satu struktur kerja'],
  lead: 'Menu Notaris dan Menu PPAT memiliki bilah navigasi identik namun data terpisah agar staf tidak keliru mengelola akta, covernote, legalisasi, maupun pembayaran.',
  menuBarShot: {
    src: '/images/ui_notaris_menubar.webp',
    alt: 'Tangkapan layar asli bilah sub-menu mengambang modul Notaris meliputi Menu Notaris, Laporan, PIC, Biaya, Surat Keluar, Covernote, Legalisasi, dan Waarmerking',
    caption: 'Bilah sub-menu operasional Notaris & PPAT yang seragam namun terpisah datanya',
    width: 999,
    height: 230
  } satisfies ScreenshotItem,
  pillars: [
    {
      number: '01',
      title: 'Front Office, Konsultasi & Warkah 15MB',
      description:
        'Master klien, form publik mandiri, riwayat konsultasi, serta upload warkah JPG, PNG, atau PDF hingga 15MB dengan validasi Valid atau Tidak Valid.'
    },
    {
      number: '02',
      title: 'Enam Sub-Modul Akta Notaris & PPAT',
      description:
        'Jenis Akta, Transaksi Akta + QR, Dokumen Akta 10MB, Pihak Akta, Penomoran Akta Terakhir, dan Logs Akta terpisah antara Notaris dan PPAT.'
    },
    {
      number: '03',
      title: 'Covernote PDF, Legalisasi, Waarmerking & PIC',
      description:
        'Pencatatan masa berlaku covernote dengan cetak PDF, surat keluar, penyerahan dokumen ke staf PIC lapangan, bukti serah terima, dan proses lain.'
    },
    {
      number: '04',
      title: 'Pembukuan Biaya & Ekspor Laporan PDF',
      description:
        'Skema Lunas Dimuka, DP, dan Kekurangan, bukti bayar 10MB, serta ekspor PDF Laporan Akta, Laporan Pembayaran, dan Laporan Pengurusan.'
    }
  ] satisfies LedgerPillar[],
  paymentShot: {
    src: '/images/ui_payment.webp',
    alt: 'Tangkapan layar asli modul Detail Biaya dengan pilihan Lunas Dimuka, DP, Kekurangan, Cetak, dan upload bukti pembayaran hingga 10MB',
    caption: 'Tangkapan layar asli modul Detail Biaya: Lunas Dimuka, DP, Kekurangan, dan Cetak PDF',
    width: 982,
    height: 569
  } satisfies ScreenshotItem
} as const;

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Input Klien via Link',
    description:
      'Bagikan tautan form publik agar klien mengisi NIK, NPWP, dan data perusahaan mandiri ke sistem.'
  },
  {
    number: '02',
    title: 'Validasi Warkah',
    description:
      'Periksa kelengkapan berkas hingga 15MB, buat transaksi Notaris atau PPAT, lalu kunci penomoran akta.'
  },
  {
    number: '03',
    title: 'Covernote & PIC',
    description:
      'Serahkan dokumen ke staf PIC lapangan, pantau tahapan proses, dan cetak covernote PDF resmi.'
  },
  {
    number: '04',
    title: 'Pelunasan & PDF',
    description:
      'Catat pembayaran DP atau pelunasan, arsipkan bukti serah terima, dan ekspor laporan PDF kantor.'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apakah staf lapangan bisa mengakses menu sensitif Notaris dan PPAT?',
    answer:
      'Tidak. Setelah login, peran PIC Staff terpisah dari menu Notaris dan PPAT yang wajib dibuka memakai Access Code atau PIN keamanan 6 digit.'
  },
  {
    question: 'Apakah kantor perlu menginstal aplikasi khusus di setiap komputer?',
    answer:
      'Tidak perlu instalasi. Notaris App berjalan di browser Chrome, Edge, atau Firefox pada komputer atau laptop dengan RAM minimal 4GB.'
  },
  {
    question: 'Bagaimana klien melihat progres berkas dan rincian DP?',
    answer:
      'Staf membagikan QR Code atau tautan unik klien ke WhatsApp. Klien langsung melihat Info, Dokumen, Tracking, Biaya, dan Pembayaran.'
  },
  {
    question: 'Bagaimana cara menyimpan cadangan arsip data secara lokal?',
    answer:
      'Gunakan menu Backup dan Restore Data untuk mengunduh cadangan format JSON per rentang tanggal dan memulihkannya secara mandiri.'
  },
  {
    question: 'Bagaimana skema langganan dan jadwal demo aplikasi?',
    answer:
      'Sistem menggunakan skema langganan (Subscription) yang masa aktifnya terpantau di dashboard. Hubungi Suasana Developer via WhatsApp untuk jadwal demo.'
  }
];

export const FINAL_CTA = {
  headingLines: ['Siap menertibkan administrasi', 'kantor Notaris dan PPAT Anda?'],
  lead: 'Jadwalkan sesi demo langsung bersama tim Suasana Developer untuk melihat alur warkah, QR Tracking klien, dan laporan PDF secara nyata.',
  primaryLabel: 'Jadwalkan Demo WhatsApp',
  secondaryLabel: 'Login Klien'
} as const;
