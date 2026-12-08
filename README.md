# AdmiTra — Sistem PPDB Digital Sekolah Swasta, Madrasah & Yayasan Mandiri

**AdmiTra** adalah platform Penerimaan Peserta Didik Baru (PPDB) modern berbasis web dan Android (Capacitor) yang dirancang khusus untuk kebutuhan pendaftaran **sekolah swasta, madrasah, dan yayasan pendidikan mandiri**.

Platform ini menggabungkan alur pendaftaran terstruktur, pemeriksaan kualitas & OCR berkas berbasis *Human-in-the-Loop*, analitik Machine Learning untuk mendukung pengambilan keputusan seleksi, serta perlindungan privasi data pendaftar.

---

## Tautan Demo & Unduhan (Placeholder)

> Ganti placeholder tautan di bawah ini dengan URL deployment dan rilis APK final sebelum pengumpulan tugas.

| Layanan | Tautan |
| :--- | :--- |
| **Live Web App** | [https://admi-tra.vercel.app/](https://admi-tra.vercel.app/) |
| **Download APK Android (`AdmiTra-v1.0.apk`)** | [Unduh AdmiTra-v1.0.apk via Google Drive](https://drive.google.com/file/d/1k3Iv_piXkWF51mc9m5W9hpqHjN9Lf5n-/view?usp=sharing) |
| **Source Code Repository** | [https://github.com/nabilangabito6-ui/AdmiTra](https://github.com/nabilangabito6-ui/AdmiTra) |

---

## Fitur Utama

### 1. Portal Pendaftaran Terpadu (Siswa & Panitia)
- **Portal Peserta**: Pendaftaran akun, pengisian biodata, data orang tua/wali, data sekolah asal & nilai rapor, unggah berkas digital (KK, Akta Kelahiran, SKL/Ijazah, Pas Foto, Sertifikat/KIP/SKTM), pemantauan status verifikasi, dan pengumuman hasil seleksi.
- **Panel Admin / Panitia PPDB**: Antrean verifikasi berkas, manajemen data peserta, perhitungan perankingan seleksi, dan dashboard analitik data pendaftar.
- **Desain Modern EdTech**: Antarmuka bersih dan responsif menggunakan Tailwind CSS (tema Deep Indigo & Slate) dengan dukungan lintas perangkat desktop dan mobile.

### 2. Fitur AI & Machine Learning (Proyek Fundamen Sains Data)
- **OCR Human-in-the-Loop & Cek Kualitas Berkas**:
  - **Cek Kualitas Otomatis saat Upload** (`src/pages/peserta/UploadBerkas.jsx`): Memeriksa resolusi, ketajaman/blur (varians Laplacian & densitas tepi), serta kontras gambar secara otomatis sebelum dikirim ke server, lalu memberi status `Terbaca Jelas` atau `Buram / Kurang Jelas`.
  - **Verifikasi Berkas Berbantuan OCR & Aksi Cepat 1-Klik** (`src/pages/admin/VerifikasiBerkas.jsx`): Setiap berkas menampilkan badge status hasil pengecekan OCR otomatis (`Terbaca Jelas` berwarna hijau atau `Perlu Cek Manual` berwarna kuning) beserta tombol aksi cepat 1-klik (**Terima**, **Minta Upload Ulang**, dan **Edit Manual Data**) agar panitia tetap dapat memverifikasi secara manual apabila foto dokumen miring atau buram.
- **Prediksi Peluang & Rekomendasi Jalur (dengan Disclaimer)**:
  - **Naive Bayes Classifier**: Memberikan rekomendasi jalur pendaftaran paling sesuai berdasarkan nilai rapor, jarak domisili, prestasi, dan kepemilikan KIP/bantuan (`src/pages/peserta/Biodata.jsx` & `src/pages/admin/AnalisisData.jsx`).
  - **Support Vector Machine (SVM) + Platt Scaling**: Menghitung margin hyperplane serta estimasi persentase peluang kelulusan (`% Peluang Lolos`) pada halaman hasil & analitik (`src/pages/peserta/HasilSeleksi.jsx` & `src/pages/admin/AnalisisData.jsx`).
  - **Regresi Linier (OLS)**: Memproyeksikan laju pendaftar harian dan estimasi waktu terpenuhinya daya tampung kuota (`src/pages/admin/AnalisisData.jsx`).
  - > **Disclaimer Prediksi**: Seluruh skor peluang kelulusan, rekomendasi jalur, dan proyeksi kuota yang dihasilkan model AI/Machine Learning bersifat **estimasi pendukung keputusan (decision-support)** dan bukan jaminan kelulusan mutlak. Keputusan akhir penerimaan tetap mengacu pada hasil verifikasi berkas resmi serta kebijakan seleksi sekolah/madrasah/yayasan terkait.
- **Clustering & Segmentasi Pendaftar**:
  - Mengelompokkan profil calon peserta didik berdasarkan jalur masuk (Zonasi, Prestasi, Afirmasi, Perpindahan Tugas), kategori jarak & skor seleksi, serta kelompok kesiapan kelulusan untuk membantu panitia sekolah swasta/yayasan dalam memetakan karakteristik pendaftar dan strategi pemenuhan kuota rombel.

### 3. Keamanan, Enkripsi & Privasi Data
- **Perlindungan Enkripsi Privasi**: Penegasan perlindungan enkripsi pada halaman utama (`Landing.jsx`) dan kotak informasi privasi pada halaman unggah dokumen (`UploadBerkas.jsx`) untuk berkas kependudukan sensitif seperti **Kartu Keluarga (KK)** dan **Akta Kelahiran**.
- **Sensor NIK Otomatis**: Nomor Induk Kependudukan (NIK) pendaftar pada halaman status verifikasi (`src/pages/peserta/StatusVerifikasi.jsx`) otomatis disensor sebagian (contoh: `3404********0001`) guna mencegah paparan data pribadi secara terbuka.

---

## Struktur Teknologi

- **Frontend**: React 19, Vite 8, React Router v7, Tailwind CSS, Lucide React
- **Backend / Database**: Supabase (`@supabase/supabase-js`) & REST API layanan sains data (`src/services/api.js`)
- **Mobile Wrapper**: Capacitor (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`)

---

## Cara Menjalankan Aplikasi

### Prasyarat
- **Node.js** v18+ dan **npm**
- *(Khusus build APK Android)*: **JDK 17 / 21** dan **Android SDK** (Android Studio) dengan environment variable `ANDROID_HOME` aktif.

### 1. Menjalankan di Mode Development (Web)
```bash
# Install seluruh dependensi
npm install

# Jalankan server development Vite
npm run dev
```
Aplikasi dapat diakses melalui browser pada URL yang ditampilkan Vite (umumnya `http://localhost:5173`).

### 2. Build Production Web
```bash
npm run build
```
Hasil build produksi akan tersimpan di folder `dist/`.

### 3. Build File APK Android (`app-debug.apk`) dengan Capacitor
Konfigurasi Capacitor (`capacitor.config.json`) dan folder proyek native `android/` sudah disiapkan dengan `appId: "id.admitra.ppdb"` dan `webDir: "dist"`.

Untuk membungkus aplikasi web terbaru menjadi `app-debug.apk`:

**Di Windows (Command Prompt / PowerShell):**
```bash
npm run build:apk
```

**Di macOS / Linux:**
```bash
npm run build:apk:unix
```

Atau jalankan secara bertahap:
```bash
# 1. Build web app dan sinkronkan aset ke proyek Android
npm run cap:sync

# 2. Build APK debug via Gradle
cd android
./gradlew assembleDebug    # gunakan gradlew.bat assembleDebug di Windows
```

Setelah proses Gradle selesai, file APK debug akan dihasilkan di:
```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Untuk membuka proyek native di Android Studio:
```bash
npm run cap:open
```

---

## Lisensi & Kredit

© 2026 **AdmiTra** — Proyek Fundamen Sains Data.
