# Catatan Fitur Produk: Notaris App

Ringkasan modul yang terdapat di **User Guide Aplikasi Notaris v2.0** (Suasana Developer) sebagai bahan utama konten landing page.

## Info Umum

- **Produk:** Notaris App (Suasana Developer)
- **URL Aplikasi:** `https://client.suasanadeveloper.com`
- **Platform:** Web browser (Chrome, Edge, Firefox) dengan spesifikasi minimum RAM 4GB
- **Skema:** Berlangganan (*Subscription*)
- **Peran Pengguna:** Super Admin, Notaris / Admin Kantor, dan Staff Legal / PIC

## Ringkasan 19 Modul dalam 4 Kelompok

### 1. Keamanan Akses & Data Kantor
- **Login & Pilih Hak Akses:** Pemisahan akses sejak masuk antara **PIC Staff** dan **Notaris / PPAT**, dilengkapi fitur *Lupa Password* via email (tautan berlaku 60 menit).
- **Kunci Access Code & PIN 6 Digit:** Menu sensitif Notaris dan PPAT terkunci PIN 6 digit (tersedia reset PIN satu kali pakai via email).
- **Backup & Restore JSON:** Unduh seluruh arsip kantor per rentang tanggal (*Start Date* sampai *End Date*) dalam format `.json` dan pulihkan kembali secara mandiri.

### 2. Ekosistem QR Code & Portal Klien
- **Profil QR Notaris:** Kartu profil publik berisi alamat kantor, nomor SK Notaris, SK PPAT, No. KTA INI, No. KTA IPPAT, dan tombol WhatsApp.
- **Link Form Klien Publik:** Tautan formulir agar klien mengisi biodata (NIK, NPWP, alamat, pekerjaan, perusahaan) secara mandiri langsung masuk sistem.
- **Portal Tracking Klien (5 Tab):** Setiap klien punya QR dan tautan unik (*Salin*, *Download*, *Share WhatsApp*) berisi tab **Info, Dokumen, Tracking, Biaya, dan Pembayaran** plus tombol Hubungi via WA.
- **Konsultasi & Cek Pengurusan:** Riwayat konsultasi per klien dan pengecekan progres berdasarkan kode dokumen PIC.

### 3. Warkah Digital, Akta Notaris, PPAT & Surat Resmi
- **Warkah Digital:** Upload berkas klien (JPG, PNG, PDF maks. 15MB) dengan status verifikasi **Baru -> Valid / Tidak Valid**.
- **Menu Notaris (6 Sub-Modul):** Jenis Akta, Transaksi Akta + QR, Dokumen Akta (maks. 10MB), Pihak Akta, Penomoran Akta (menampilkan Nomor Akta Terakhir), dan Logs Akta.
- **Menu PPAT Terpisah:** Alur kerja seragam dengan Menu Notaris namun datanya dipisahkan khusus urusan PPAT.
- **Legalisasi & Waarmerking:** Pencatatan registrasi, pemohon, petugas, tanggal rilis, dan arsip scan dokumen (maks. 10MB).
- **Surat Keluar & Covernote PDF:** Arsip surat keluar dan pencatatan **Covernote** lengkap dengan masa berlaku surat serta cetak PDF.
- **Proses Lain:** Pengurusan non-akta standar dengan estimasi waktu dalam hari.

### 4. PIC Lapangan, Pembayaran & Laporan PDF
- **Manajemen PIC & Serah Terima:** Daftar staf lapangan, penyerahan berkas berkode dokumen, catatan proses, hingga bukti serah terima (foto/PDF).
- **Biaya & Pembayaran:** Mendukung skema **Lunas Dimuka**, **DP**, dan **Kekurangan**, upload bukti bayar (maks. 10MB), cetak detail, dan QR pembayaran.
- **Ekspor Laporan PDF:** Filter tanggal/status lalu ekspor PDF untuk **Laporan Akta**, **Laporan Pembayaran**, dan **Laporan Pengurusan**.
