# PEOPLE — Website profil dan katalog resmi

**People Services, Business Excellence**  
PT Performa Optima Ekselen

## Struktur
- `index.html` — halaman utama.
- `assets/css/style.css` — desain, warna, responsive layout, dan tipografi.
- `assets/js/catalog.js` — 129 layanan berdasarkan Company Profile 2026, Lampiran A, hlm. 24–30, serta 16 skema Certification dari Matriks Skema Sertifikasi LSP MKN.
- `assets/js/app.js` — pencarian, kategori, pagination, detail, daftar kebutuhan dan WhatsApp.
- `assets/images/` — logo, favicon, foto banner dan 64 foto bertema layanan, seluruhnya lokal.
- `assets/fonts/` — Inter regular/bold dan lisensi OFL.

## Cara unggah
1. Ekstrak ZIP.
2. Upload **isi ZIP** (bukan ZIP-nya), dengan `index.html` di root repository GitHub dan folder `assets` tetap lengkap.
3. Untuk review lokal, buka `index.html` atau gunakan file preview HTML mandiri.
4. Untuk website komersial, gunakan hosting yang mengizinkan e-commerce. Konfigurasi hosting dan domain merupakan tahap terpisah.

## Catatan pengembangan
- Nomor WhatsApp sementara saat ini 0819-5334-1874. Ganti nomor tujuan di `assets/js/app.js` sebelum publikasi jika diperlukan. Pesan baru terkirim jika pengguna menekan Kirim di WhatsApp.
- Harga resmi belum tersedia. Daftar kebutuhan dan permintaan penawaran tersedia; pembayaran, akun pelanggan, database, dashboard administrator masih perlu backend.
- Foto produk dan banner adalah gambar ilustratif fotorealistis yang dibuat dengan AI, bukan dokumentasi aktual perusahaan. Foto dipetakan berdasarkan aktivitas layanan; layanan sejenis dapat berbagi foto yang relevan. Setiap dari 14 program Academy dan 16 skema Certification menggunakan foto berbeda. Foto tentang perusahaan diambil dari company profile sebelumnya.
- Font Inter dibundel secara lokal dengan lisensi OFL pada folder fonts.

- Kategori Certification memuat 16 skema dengan 119 unit kompetensi (jumlah seluruh paket skema) sesuai matriks. Persyaratan dasar, biaya, dan jadwal perlu dikonfirmasi kepada Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara.
- Tombol kembali ke atas tampil setelah pengguna menggulir halaman.

- Pengenalan PEOPLE berada setelah banner dan statistik. Angka statistik memiliki animasi count-up saat terlihat.
- Countdown acara: konfigurasi countdownConfig.title dan countdownConfig.target dalam assets/js/app.js. Gunakan format ISO dengan offset WIB +07:00, misalnya YYYY-MM-DDTHH:mm:ss+07:00. Target null berarti tanggal belum ditentukan dan angka tidak berjalan. Jangan menampilkan tanggal yang belum disetujui.

- Menu Sertifikasi menampilkan seluruh 16 skema secara terpisah, dengan gambar, unit kompetensi dan permintaan informasi WhatsApp; filter Certification tetap tersedia pada katalog.
