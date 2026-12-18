# Catatan Desain & Gaya Visual

Acuan visual yang digunakan pada [notaris-app-landing.figcraft](../design/notaris-app-landing.figcraft) dan diterjemahkan ke `src/styles/tokens.css`.

## Pilihan Warna

| Variabel CSS | Hex | Pemakaian |
| :--- | :--- | :--- |
| `--bg-ivory` | `#fffdfb` | Latar halaman utama |
| `--bg-linen` | `#f7f1eb` | Latar bagian galeri sistem, 19 modul, dan footer |
| `--bg-blush` | `#f8ede4` | Aksen latar hangat di sisi kanan Hero |
| `--bg-midnight` | `#111827` | Bagian Keamanan Jabatan dan banner CTA bawah |
| `--bg-midnight-card` | `#1a2336` | Panel arsip JSON dan tombol sekunder di latar gelap |
| `--text-ink` | `#162033` | Judul dan teks utama di latar terang |
| `--text-muted` | `#4b5565` | Paragraf deskripsi dan keterangan gambar |
| `--brand-primary` | `#d44224` | Tombol CTA utama (digelapkan sedikit dari `#f15a3b` di dashboard agar teks putih lebih jelas terbaca sesuai batas kontras >= 4.5:1) |
| `--brand-deep` | `#b5341a` | Hover tombol utama dan angka urutan |
| `--brand-brass` | `#d4a04e` | Aksen warna kuningan pada elemen ilustrasi kenotariatan |
| `--status-emerald` | `#15803d` | Aksen terverifikasi dan tombol/status hijau |

## Tipografi

- **Playfair Display (SemiBold):** Dipakai untuk judul utama (`h1`, `h2`) dan angka fakta agar memberi kesan rapi dan formal sesuai bidang kenotariatan.
- **Inter (Regular, Medium, SemiBold):** Dipakai untuk navigasi, paragraf isi, tombol, dan caption.

## Susunan Halaman

1. **Header & Hero:** Layout split kiri-kanan dengan kurva hangat dan ilustrasi kenotariatan di kanan, serta tombol utama Demo WhatsApp dan Login Aplikasi di kiri.
2. **Tampilan Sistem Asli:** Tangkapan layar asli dashboard di dalam bingkai browser ditemani 3 catatan singkat.
3. **Ekosistem QR Code:** Penjelasan 3 pintu QR dilanjutkan 3 tangkapan layar sejajar (Portal Klien 5-Tab, Modal QR, Profil SK/KTA).
4. **Keamanan Jabatan (Blok Gelap):** Kontras warna gelap untuk memberi jeda saat scroll sekaligus menegaskan keamanan akses PIC vs Notaris/PPAT, PIN 6 digit, dan Backup JSON.
5. **19 Modul Back Office:** Bilah menu Notaris asli di atas, lalu 19 modul diringkas menjadi 4 poin berurutan di kiri agar nyaman dibaca, ditemani tampilan Detail Biaya di kanan.
6. **Alur Kerja, FAQ, CTA & Footer:** 4 langkah penggunaan berurutan, 5 pertanyaan umum, banner ajakan demo, dan footer.
