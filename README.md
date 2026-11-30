# MATHLEARN PLSV 3.0 — Firebase-ready

Media pembelajaran PLSV kelas VII dengan pendekatan penemuan konsep terbimbing (*guided discovery*) dan penyimpanan hasil siswa ke Firebase Firestore.

## Fitur utama
- Siswa masuk otomatis menggunakan Firebase Anonymous Authentication (tanpa membuat akun siswa).
- Nama, kelas, respons penemuan konsep, eksplorasi, latihan, evaluasi, permainan, dan progres disimpan ke Firestore.
- Guru login menggunakan Email/Password Firebase Authentication.
- Dashboard guru mengambil seluruh rekap dari Firestore dan tetap dapat mengekspor CSV.
- Penyimpanan lokal browser tetap dipakai sebagai cadangan ketika koneksi terputus; sinkronisasi cloud dilakukan saat tersedia.

## A. Membuat proyek Firebase
1. Buka https://console.firebase.google.com/ lalu buat proyek baru.
2. Tambahkan aplikasi Web (ikon `</>`), daftarkan nama aplikasi, lalu salin objek konfigurasi Firebase.
3. Pada **Authentication → Sign-in method**, aktifkan **Anonymous** dan **Email/Password**.
4. Pada **Firestore Database**, buat database (mulai dari production mode).
5. Buka **Project settings → General → Your apps → SDK setup and configuration**. Salin nilai konfigurasi ke objek `firebaseConfig` pada bagian `<script type="module">` di `index.html`, mengganti semua nilai `GANTI_...`.

> Firebase Web API key bukan kata sandi server. Keamanan data ditentukan oleh Authentication dan Firestore Security Rules. Jangan menaruh kredensial Admin SDK/service account di HTML.

## B. Membuat akun guru dan memasang aturan keamanan
1. Di **Authentication → Users → Add user**, buat akun email/kata sandi guru.
2. Setelah akun dibuat, salin **User UID** guru dari daftar Users.
3. Buka **Firestore Database → Rules**. Salin isi `firebase/firestore.rules` ke editor Rules.
4. Ganti `TEACHER_UID` pada aturan dengan UID akun guru yang dibuat. Jika lebih dari satu guru, tambahkan UID lain di dalam array, misalnya `['UID_GURU_1', 'UID_GURU_2']`.
5. Klik **Publish**.

Aturan ini membuat siswa hanya dapat menulis/membaca dokumen dengan UID anonim miliknya sendiri. Daftar dokumen seluruh siswa hanya dapat dibaca oleh UID guru yang diizinkan. Jangan membiarkan placeholder `TEACHER_UID` pada aturan produksi.

## C. Menjalankan dan menerbitkan
- Untuk uji lokal, jalankan melalui server lokal (misalnya VS Code Live Server), bukan membuka `file://` langsung, karena Firebase menggunakan modul JavaScript.
- Untuk GitHub Pages, unggah `index.html`, `README.md`, dan folder `firebase/` ke repository. Pastikan domain GitHub Pages diizinkan pada Authentication → Settings → Authorized domains.
- Buka situs, isi nama dan kelas, lalu kerjakan kegiatan. Data akan tersinkron setelah identitas disimpan dan setiap kali ada perubahan hasil.
- Guru membuka menu **Rekap Guru**, login, lalu klik **Muat rekap terbaru**. Guru dapat melihat rincian jawaban dan mengunduh CSV.

## Catatan penting
- Versi ini menggunakan autentikasi anonim untuk siswa agar alur masuk mudah. Karena identitas nama/kelas bukan verifikasi identitas, gunakan kode kelas/aturan sekolah dalam pelaksanaan dan hindari mengumpulkan data pribadi yang tidak diperlukan.
- Jika siswa memakai perangkat/browser berbeda, sesi anonimnya berbeda. Untuk melanjutkan progres lintas perangkat, diperlukan akun siswa atau mekanisme kode akses yang lebih kuat.
- Dashboard memuat data saat guru menekan tombol **Muat rekap terbaru**; bukan streaming live listener. Klik tombol tersebut untuk memperbarui data.
- Firebase project dan konfigurasi harus dibuat oleh pemilik/pengelola website. File ini adalah template terintegrasi, belum terhubung ke proyek Firebase milik pengguna karena konfigurasi dan UID guru belum tersedia.
