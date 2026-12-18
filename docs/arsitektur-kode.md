# Arsitektur Kode

Catatan struktur teknis implementasi landing page **Notaris App**.

## Kenapa Memakai Astro + Tailwind CSS

- Landing page ini fokus pada konten informasi, gambar produk, SEO, dan konversi menuju WhatsApp/portal klien (bukan aplikasi dashboard dengan state rumit).
- Astro mengompilasi komponen menjadi HTML dan CSS statis murni sehingga halaman ringan dibuka di HP maupun laptop dan hasil folder `dist/` mudah dipasang di Vercel, Cloudflare Pages, maupun cPanel/Nginx.
- Tailwind CSS v4 dipadukan dengan variabel warna di `src/styles/tokens.css` supaya seluruh tampilan konsisten dengan desain FigCraft.

## Pembagian Tanggung Jawab Folder

- `src/styles/tokens.css` & `global.css`: Menyimpan daftar warna, font, dan bayangan di satu tempat.
- `src/data/site.ts` & `landing.ts`: Memisahkan seluruh teks, daftar modul, FAQ, dan kontak WhatsApp dari file tampilan agar mudah diperbarui.
- `src/components/ui/`: Komponen kecil yang dipakai berulang (`LogoMark`, `PillButton`, `ZoomableShot`).
- `src/sections/`: Setiap bagian halaman dibuat sebagai file terpisah (`SiteHeader` sampai `FooterSection`) agar mudah dirawat.
- `src/layouts/BaseLayout.astro`: Menangani tag `<head>`, metadata OpenGraph, JSON-LD `SoftwareApplication`, menu mobile, dan dialog `<dialog>` untuk memperbesar gambar.
- `src/pages/index.astro`: Menyusun urutan seluruh section halaman.

## Optimasi & Pengecekan

- Seluruh 14 gambar (ilustrasi dan tangkapan layar aplikasi) dikonversi ke format **WebP** dan gambar di bawah layar pertama menggunakan `loading="lazy"`.
- FAQ memakai elemen HTML native `<details>` dan `<summary>`.
- Tautan eksternal memakai `rel="noopener noreferrer"`.
- Diuji dengan `npm run build` (`astro check && astro build`) dan pengecekan layout responsif pada lebar layar `1440px`, `768px`, dan `390px`.
