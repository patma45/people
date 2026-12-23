# Website PEOPLE – versi multipage

## Publikasi GitHub Pages
1. Ekstrak ZIP. Unggah **isi** folder hasil ekstrak ke root repository `people` (bukan ZIP dan bukan folder pembungkus).
2. Timpa index.html lama, unggah semua folder halaman dan assets, serta sitemap.xml, robots.txt, 404.html dan .nojekyll. Jangan hapus CNAME atau pengaturan domain yang sudah dipakai.
3. Commit, lalu periksa Settings → Pages dan tunggu deployment.
4. URL bersih contoh https://patma45.github.io/people/layanan/ (setiap folder mempunyai index.html).
5. Jika memakai domain kustom, sesuaikan canonical, og:url, sitemap, robots dan link 404 dari URL GitHub saat ini ke domain final sebelum ajukan indeks.

## Agenda
Tetap gunakan Google Sheet tab Agenda. Kolom Tampilkan = Ya. Kolom M Link Instagram opsional. Untuk MP4 langsung, isi URL Gambar dengan URL HTTPS video publik dan Tipe Gambar dengan Video; video tidak autoplay. Link Instagram valid diprioritaskan jika diisi. Refresh agenda setiap 60 detik. Jangan masukkan data privat pada sheet publik.

## Catatan
Form permintaan proposal tetap mengarahkan ke WhatsApp; tidak ada payment gateway atau backend pendaftaran.

## Pratinjau lokal
Ekstrak semua isi ZIP, lalu buka index.html di folder utama dengan Chrome/Edge. Link menu otomatis menuju index.html masing-masing folder untuk mode file lokal. Pada GitHub Pages link tetap berupa clean URL. Konten Tentang Kami sudah dipindah ke Beranda; folder tentang-kami hanya pengalihan untuk tautan lama.

## SEO dan Google Search Console
- Font lokal Inter Regular dan Bold; semua halaman memakai satu sistem tipografi.
- Delapan halaman utama yang siap diindeks memiliki title, meta description, canonical, metadata berbagi sosial, dan structured data JSON-LD yang sesuai dengan isi halaman. Daftar layanan, paket dan katalog awal ditulis di HTML; 16 skema sertifikasi tetap tersedia pada filter Certification dalam Produk & Program. JavaScript menangani jumlah produk per kategori, deskripsi, filter, detail, dan formulir. Tautan lama sertifikasi diarahkan otomatis ke katalog, sehingga tidak perlu menghapus folder sertifikasi dari repository.
- Setelah publikasi, buka https://search.google.com/search-console/ dan tambahkan properti **Awalan URL**: `https://patma45.github.io/people/` (termasuk folder dan garis miring akhir).
- Pilih metode verifikasi **File HTML**, unduh file dari Google, dan unggah file tersebut tanpa mengubah namanya ke root repository bersama index.html. Commit, tunggu deployment, buka URL verifikasi untuk memastikan file dapat diakses, kemudian klik Verifikasi di Search Console. Simpan file verifikasi pada pembaruan berikutnya.
- Di menu Peta Situs/Sitemaps, masukkan `sitemap.xml` dan kirim. Gunakan Inspeksi URL untuk beranda serta halaman utama dan minta pengindeksan bila diperlukan.
- Sitemap: https://patma45.github.io/people/sitemap.xml. Robots.txt hanya berlaku pada root host; file robots.txt di /people/ bukan aturan robots tingkat host. Sitemap dapat dikirim langsung di Search Console.
- Bila beralih ke domain resmi, ganti seluruh URL berbasis GitHub di canonical, JSON-LD, Open Graph, Twitter, sitemap, robots, 404 serta URL verifikasi dengan domain final; daftarkan properti baru. Jangan deklarasikan dua domain sebagai canonical.
- Kesiapan teknis tidak menjamin pengindeksan/ranking. Verifikasi dan pengiriman sitemap harus dilakukan setelah situs dipublikasikan.

## Tipografi dan interaksi
Paragraf konten rata kanan-kiri pada layar lebar; pada layar kecil tetap rata kiri untuk mencegah jarak antar kata berlebihan. Tombol memiliki efek hover naik 3 px dan efek tekan halus, dengan dukungan preferensi reduce motion.

## Career Center
- Gunakan spreadsheet Career tersendiri: https://docs.google.com/spreadsheets/d/1G2lxJ7MAe3WoleEqbQm-HZKiy5eLQUa9V4pDD0jnqlA/edit?usp=sharing (tab **Career** sudah tersedia). Agenda tetap menggunakan spreadsheet sebelumnya. Pastikan akses Career "Siapa saja yang memiliki link" sebagai Viewer dan jangan simpan data pelamar di file publik.
- Header baris 1 harus persis dengan template. Gunakan tanggal valid YYYY-MM-DD dan link HTTPS pendaftaran resmi.
- Kolom wajib: Job ID unik, Job Title, Company, Department, Location, Employment Type, Work Arrangement, Job Description, Qualifications, Responsibilities, Posted Date, Closing Date, Apply Link, Status, Tampilkan. Pilih Open dan Ya; baris tidak lengkap atau kedaluwarsa tidak tampil. Tanggal penutupan termasuk hari tersebut dalam WIB. Kolom lainnya opsional.
- Informasi lowongan publik dapat diperbarui setiap 60 detik ketika halaman Career terbuka. Saat sumber gagal dimuat, website tidak menampilkan lowongan lama yang mungkin sudah ditutup.
- Data pelamar, CV, dan dokumen pribadi tidak boleh masuk spreadsheet publik. Gunakan formulir privat yang dituju Apply Link.
- Halaman Career memiliki canonical dan metadata sendiri. Detail lowongan muncul dalam dialog dan dapat dibagikan dengan hash; tidak dibuat halaman HTML statis atau schema JobPosting individual.

## Corporate dan Struktur Organisasi
- Menu Corporate berisi dua submenu: Layanan Korporasi (`corporate/`) dan Struktur Organisasi (`struktur-organisasi/`). Keduanya memiliki halaman tersendiri. Dropdown terbuka otomatis saat mouse diarahkan ke Corporate; ketuk pada touchscreen atau gunakan Enter/Spasi pada fokus keyboard.
- Halaman Struktur Organisasi hanya berisi judul sementara, tanpa deskripsi, model operasional, atau bagan. Setelah gambar resmi tersedia, tambahkan gambar responsif dan teks alternatif di `struktur-organisasi/index.html`.
- Untuk menghindari indeks halaman kosong, halaman Struktur Organisasi sementara memakai `noindex, follow` dan tidak masuk sitemap. Setelah bagan resmi dipasang, ubah robots menjadi `index, follow` dan tambahkan URL tersebut kembali ke sitemap.

## Floating WhatsApp
- Ikon WhatsApp tanpa label, dengan animasi hover, tersedia pada sembilan halaman utama. Klik atau ketuk untuk membuka enam pilihan pertanyaan.
- Semua pilihan menautkan nomor konsultasi (0819-5334-1874) dengan pesan sesuai topik. Pengunjung menekan kirim di WhatsApp; website tidak mengirim pesan otomatis.
- Panel ditutup melalui tombol tutup, klik di luar panel, tombol Escape, atau pemilihan topik. Tombol kembali ke atas disembunyikan sementara ketika panel terbuka.
