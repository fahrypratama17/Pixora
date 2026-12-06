# Pixora

**Toolkit desktop untuk konversi, kompresi, dan resize gambar secara lokal.**

Pixora membantu menyiapkan gambar untuk website, konten digital, dan kebutuhan sehari-hari melalui satu workspace. Tambahkan beberapa gambar, pilih operasi dan pengaturannya, lalu simpan hasilnya ke komputer. Pemrosesan menggunakan Sharp di dalam aplikasi Electron, sehingga gambar tidak perlu diunggah ke server dan fitur pengolahan dapat digunakan tanpa internet.

## Fitur utama

| Fitur          | Kemampuan                                                                                                                                               | Pengaturan awal                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| **Converter**  | Mengubah gambar ke WebP, PNG, JPG/JPEG, atau AVIF; kualitas 1–100 untuk format lossy. PNG memakai kompresi lossless dan kontrol kualitas dinonaktifkan. | WebP, kualitas 80                 |
| **Compressor** | Mengoptimalkan ukuran file dengan keluaran WebP atau JPG/JPEG dan kualitas 1–100. Besarnya penghematan bergantung pada gambar sumber.                   | WebP, kualitas 75                 |
| **Resizer**    | Mengubah dimensi dalam piksel atau persentase, dengan opsi mempertahankan rasio aspek dan format sumber.                                                | 1920 × 1080 px, rasio aspek aktif |

Ketiga fitur memakai antrean gambar yang sama, dengan fasilitas:

- **Impor banyak file:** drag-and-drop atau tombol **Browse Files**, dengan penyaringan file duplikat berdasarkan nama, ukuran, dan waktu modifikasi.
- **Pengelolaan antrean:** thumbnail, pratinjau gambar sumber yang dipilih, hapus per file, dan **Clear All**. Pencarian nama muncul jika antrean berisi lebih dari empat gambar.
- **Pemrosesan batch berurutan:** satu pengaturan diterapkan ke seluruh antrean, disertai indikator progres, status setiap file, dan notifikasi hasil. Kegagalan satu file tidak menghentikan file berikutnya.
- **Penyimpanan fleksibel:** pilih folder hasil atau gunakan folder masing-masing gambar sumber. File hasil memakai nama unik agar gambar sumber tetap tersedia.

## Gambaran aplikasi

Antarmuka menggunakan tema gelap bernuansa slate, aksen hijau lime, kartu bersudut membulat, dan ikon sederhana. Pada jendela lebar, navigasi berada di kiri, area impor dan antrean di tengah, serta pengaturan hasil di kanan.

Sketsa berikut menggambarkan susunan workspace pada jendela lebar, bukan screenshot:

```text
+-------------------+------------------------------------------------------+
| pixora.           | Workspace / Converter     Local Files  Offline Ready |
| Image Studio      +------------------------------------------------------+
|                   | Image Converter                                      |
| > Converter       |                                                      |
|   Compressor      | +----------------------------+ +-------------------+ |
|   Resizer         | | Drag & Drop Images         | | Output Settings   | |
|                   | |       [Browse Files]       | | Format: WebP      | |
| Current Session   | +----------------------------+ | Quality: 80%      | |
| Images / Total    | | File Queue                 | |                   | |
|                   | | Thumbnail, nama, status    | | Output Directory  | |
|                   | | Ukuran awal -> hasil       | | [Browse]          | |
|                   | | Selected Preview           | | [Convert Images]  | |
|                   | +----------------------------+ +-------------------+ |
+-------------------+------------------------------------------------------+
```

Pada jendela yang lebih sempit, sidebar diganti tab **Convert**, **Compress**, dan **Resize**. Panel pengaturan berpindah ke bawah area antrean. Halaman awal membuka **Converter**; dua mode lainnya mempertahankan pola workspace yang sama.

## Cara penggunaan

1. Pilih **Converter**, **Compressor**, atau **Resizer**.
2. Tambahkan gambar melalui drag-and-drop atau **Browse Files**.
3. Atur format dan kualitas, atau dimensi serta rasio aspek untuk resize.
4. Jika diperlukan, pilih folder melalui **Output Directory → Browse**. Tanpa pilihan ini, hasil disimpan bersama gambar sumber.
5. Klik **Convert Images**, **Compress Images**, atau **Resize Images**.
6. Periksa status, ukuran hasil, dan lokasi file pada **File Queue**, lalu buka hasil dari folder tersebut.

Contoh pola nama hasil: `foto-pixora-<uuid>.webp`. Setiap pemrosesan membuat file baru dengan identitas unik.

### Format dan perilaku pemrosesan

| Aspek                      | Ketentuan                                                                                                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Input                      | PNG, JPG/JPEG, WebP, dan AVIF; maksimum 100 MB per file, dengan batas implementasi `100 × 1024 × 1024` byte.                                                                                     |
| Batas piksel               | Maksimum 100 juta piksel untuk gambar input dan dimensi target resize.                                                                                                                           |
| Ukuran resize              | 1–16.384 px per sisi; mode persentase pada UI menerima 1–500%. Dimensi hasil tetap diperiksa terhadap batas piksel dan ukuran per sisi.                                                          |
| Rasio aspek                | Saat aktif, gambar dimuat di dalam batas lebar/tinggi target tanpa mengubah rasio sumber; ukuran hasil dapat lebih kecil dari target. Saat nonaktif, gambar diregangkan mengikuti kedua dimensi. |
| Orientasi dan transparansi | Orientasi dikoreksi otomatis berdasarkan metadata. Konversi atau kompresi ke JPEG meratakan area transparan di atas latar putih.                                                                 |
| Pratinjau                  | Menampilkan gambar sumber; ukuran dan path hasil ditampilkan setelah pemrosesan selesai.                                                                                                         |
| Penyimpanan sesi           | Antrean dan pengaturan berada di memori aplikasi, tanpa persistensi antar sesi.                                                                                                                  |

## Tech stack

Versi berikut mengacu pada deklarasi dependensi utama di `package.json`.

| Teknologi                     | Peran di Pixora                                                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Electron 44**               | Menjalankan aplikasi desktop, mengelola jendela, dialog folder, dan akses file lokal.                                                 |
| **React 19 + TypeScript 5.9** | Membangun antarmuka berbasis komponen dan mendefinisikan tipe pengaturan, antrean, serta hasil pemrosesan.                            |
| **Sharp 0.35**                | Mesin pengolah gambar pada main process: membaca metadata, memperbaiki orientasi, mengubah format, mengompresi, dan melakukan resize. |
| **Zustand 5**                 | Mengelola antrean bersama, status proses, serta pengaturan terpisah untuk tiap fitur.                                                 |
| **Tailwind CSS 4**            | Menata tema gelap, warna, jarak, dan layout responsif melalui utility class.                                                          |
| **shadcn/ui + Base UI**       | Menyediakan komponen UI lokal dan primitive interaksi, seperti tombol, input, dan select.                                             |
| **react-dropzone 20**         | Menangani impor drag-and-drop, pemilihan banyak file, serta pembatasan format dan ukuran.                                             |
| **Lucide React + Sonner**     | Menyediakan ikon antarmuka dan notifikasi keberhasilan maupun kegagalan.                                                              |
| **electron-vite 6 + Vite 8**  | Menjalankan development server, pembaruan antarmuka saat pengembangan, dan build main, preload, serta renderer.                       |
| **electron-builder 26**       | Mengemas aplikasi menjadi paket distribusi desktop, termasuk modul native Sharp.                                                      |
| **ESLint 9 + Prettier 3**     | Memeriksa kode dan menjaga konsistensi format.                                                                                        |

Alur pengolahan gambar tidak memerlukan backend HTTP, database, akun, atau API key.

## Arsitektur dan struktur proyek

```text
React UI → window.pixora (preload) → Electron IPC → Sharp → file hasil
```

**Renderer** menangani interaksi dan state. **Preload** menyediakan API `selectOutputDirectory` dan `processImage` melalui `contextBridge`. **Main process** menerima permintaan melalui IPC, memvalidasi file serta parameter, kemudian menjalankan Sharp dan mengembalikan path, ukuran, serta dimensi hasil.

```text
src/
├── main/
│   ├── index.ts                     # Siklus hidup aplikasi dan jendela
│   ├── ipc/image.ipc.ts             # Handler dialog folder dan proses gambar
│   └── service/image.service.ts     # Validasi, pipeline Sharp, penulisan hasil
├── preload/
│   ├── index.ts                     # Penghubung renderer dengan Electron
│   └── index.d.ts                   # Tipe API yang tersedia di window
└── renderer/src/
    ├── app/                         # Shell, sidebar, dan header
    ├── features/
    │   ├── converter/               # Halaman, pengaturan, dan store konversi
    │   ├── compressor/              # Halaman, pengaturan, dan store kompresi
    │   ├── resizer/                 # Halaman, pengaturan, dan store resize
    │   └── images/                  # Workspace, dropzone, antrean, processor
    ├── shared/                      # Komponen UI, utilitas, dan tipe bersama
    └── assets/                      # CSS dan tema aplikasi
```

## Menjalankan proyek

Gunakan Node.js yang memenuhi kebutuhan tooling: `^20.19.0` atau `>=22.12.0`, beserta npm. Instalasi pertama membutuhkan internet untuk mengunduh dependensi dan binary Electron.

Jalankan dari direktori proyek:

```bash
npm ci
npm run dev
```

Perintah `dev` membuka aplikasi Electron dalam mode pengembangan. Fitur file lokal dan pemrosesan gambar membutuhkan runtime Electron karena menggunakan API preload `window.pixora`.

### Perintah pengembangan dan build

| Perintah               | Fungsi                                                        |
| ---------------------- | ------------------------------------------------------------- |
| `npm run typecheck`    | Memeriksa tipe main/preload dan renderer.                     |
| `npm run lint`         | Memeriksa kode dengan ESLint.                                 |
| `npm run format`       | Memformat file proyek dengan Prettier.                        |
| `npm run build`        | Menjalankan typecheck dan menghasilkan build di `out/`.       |
| `npm start`            | Menjalankan preview aplikasi dari hasil build.                |
| `npm run build:unpack` | Menghasilkan direktori aplikasi tanpa installer.              |
| `npm run build:win`    | Build dan paket Windows; konfigurasi installer NSIS tersedia. |
| `npm run build:mac`    | Build dan paket macOS; konfigurasi DMG tersedia.              |
| `npm run build:linux`  | Build dan paket Linux dengan target AppImage, Snap, dan DEB.  |

Pengemasan mengikuti `electron-builder.yml`. Script macOS dan Linux saat ini menjalankan build tanpa typecheck otomatis; jalankan `npm run typecheck` secara terpisah. Target paket yang tersedia di konfigurasi belum menyatakan bahwa seluruh platform telah diuji.

## Status pengembangan

Antarmuka masih memuat label **Preview** dan sebagian teks placeholder, termasuk keterangan resize yang belum diperbarui. Namun, ketiga mode sudah terhubung ke handler IPC dan layanan Sharp dalam kode. Dependensi `electron-updater` serta konfigurasi URL pembaruan contoh tersedia, tetapi alur pembaruan otomatis belum diimplementasikan.
