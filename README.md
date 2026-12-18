# Notaris App Landing Page

Landing page untuk produk **Notaris App** (Sistem Manajemen Administrasi Notaris & PPAT berbasis Web) dari **Suasana Developer** (`https://client.suasanadeveloper.com`).

## Tech Stack

- **Astro 5** (static output)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **TypeScript**
- **FigCraft** untuk perancangan UI (`design/notaris-app-landing.figcraft`)

## Struktur Folder

```text
design/                  # File desain Desktop (1440px) & Mobile (390px)
docs/                    # Catatan fitur produk, riset kompetitor, desain, dan arsitektur
public/
  favicon.svg            # Ikon tab browser
  images/                # Aset ilustrasi & tangkapan layar aplikasi (WebP)
src/
  components/ui/         # Komponen kecil (LogoMark, PillButton, ZoomableShot)
  data/                  # Teks konten, tautan navigasi, dan nomor WhatsApp
  layouts/               # Layout HTML dasar, metadata SEO, dan modal preview gambar
  pages/index.astro      # Halaman utama
  sections/              # Potongan halaman per bagian (Header sampai Footer)
  styles/                # Variabel warna (tokens.css) dan konfigurasi Tailwind
```

## Menjalankan Proyek Secara Lokal

Pastikan Node.js (v18+) sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:4321` di browser.

Untuk cek TypeScript dan build produksi ke folder `dist/`:

```bash
npm run build
npm run preview
```

## Pengaturan Kontak

Nomor WhatsApp demo dan tautan portal klien tersimpan terpusat di `src/data/site.ts`. Ganti nilai `WHATSAPP_NUMBER` sebelum deploy ke server produksi.
