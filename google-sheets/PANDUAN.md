# Mengaktifkan rekap otomatis ke Google Sheets

Setelah diaktifkan, setiap kali siswa menyimpan identitas, menyelesaikan materi, latihan, evaluasi, atau level game, hasilnya langsung masuk ke spreadsheet Anda. Siswa tidak perlu login.

Waktu yang dibutuhkan: sekitar 10 menit, cukup sekali.

## Langkah 1. Buat spreadsheet
1. Buka https://sheets.google.com dengan akun Google Anda.
2. Klik **Kosong** (Blank) untuk membuat spreadsheet baru.
3. Beri nama, misalnya **Rekap MathLearn PLSV**.

## Langkah 2. Tempel skrip
1. Di spreadsheet itu, klik menu **Ekstensi → Apps Script** (Extensions → Apps Script).
2. Hapus semua tulisan yang sudah ada di editor.
3. Buka file [`Code.gs`](Code.gs) di repo ini, salin seluruh isinya, lalu tempel ke editor Apps Script.
4. Klik ikon **Simpan** (gambar disket).

## Langkah 3. Terbitkan sebagai Web App
1. Klik tombol biru **Terapkan → Deployment baru** (Deploy → New deployment).
2. Klik ikon roda gigi di samping "Pilih jenis", lalu pilih **Aplikasi web** (Web app).
3. Isi:
   - **Jalankan sebagai** (Execute as): **Saya** (Me)
   - **Yang memiliki akses** (Who has access): **Siapa saja** (Anyone)
4. Klik **Terapkan** (Deploy).
5. Google meminta izin. Klik **Berikan akses**, pilih akun Anda. Jika muncul "Google belum memverifikasi aplikasi ini", klik **Lanjutan → Buka (tidak aman)**. Ini normal karena skripnya buatan Anda sendiri.
6. Salin **URL aplikasi web** yang berakhiran `/exec`.

## Langkah 4. Sambungkan ke website
Kirim URL `/exec` tadi ke Claude, atau isi sendiri:
1. Buka file `sheets-config.js` di GitHub, klik ikon pensil (Edit).
2. Tempel URL di antara tanda kutip: `window.SHEETS_URL = 'https://script.google.com/macros/s/.../exec';`
3. Klik **Commit changes**. Situs diperbarui dalam 1 sampai 2 menit.

## Langkah 5. Uji coba
1. Buka situs sebagai siswa, isi nama dan kelas, klik **Simpan identitas**.
2. Kerjakan latihan.
3. Lihat spreadsheet: muncul lembar **Rekap** (satu baris per siswa, selalu nilai terbaru) dan **Riwayat** (setiap pengiriman tercatat).

## Catatan
- Kolom: waktu, nama, kelas, penemuan konsep, latihan (%), evaluasi (%) percobaan terakhir, tuntas (KKM 75), bintang, skor tiap level game, refleksi siswa, evaluasi (%) percobaan pertama, dan jumlah percobaan evaluasi.
- Jika skrip diubah, terbitkan ulang lewat **Terapkan → Kelola deployment → Edit → Versi baru**, agar URL tetap sama.
- Siapa pun yang tahu URL `/exec` bisa mengirim data ke spreadsheet, tetapi tidak bisa membaca isinya. Spreadsheet hanya bisa dibuka oleh Anda dan orang yang Anda bagikan.
- Hasil juga tetap tersimpan di browser siswa dan bisa diunduh sebagai .json dari menu Dashboard.
