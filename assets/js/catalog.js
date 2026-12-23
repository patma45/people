
/* Katalog 129 layanan PEOPLE dan 16 skema Certification dari matriks LSP. */
const products = [
  {
    "id": 51,
    "cat": "Training & Development",
    "name": "Training Needs Analysis",
    "scope": "Kebutuhan individu, fungsi, organisasi",
    "basis": "Proyek / unit",
    "page": 26,
    "benefits": [
      "Petakan kesenjangan kompetensi sebelum merancang pelatihan.",
      "Prioritaskan kebutuhan belajar individu, fungsi dan organisasi."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A01.webp"
  },
  {
    "id": 52,
    "cat": "Training & Development",
    "name": "Annual learning plan",
    "scope": "Prioritas, kalender, peserta, anggaran",
    "basis": "Perusahaan / tahun",
    "page": 26,
    "benefits": [
      "Susun agenda belajar yang lebih terarah.",
      "Selaraskan peserta, waktu dan anggaran dengan prioritas pengembangan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A02.webp"
  },
  {
    "id": 53,
    "cat": "Training & Development",
    "name": "In-house / public training",
    "scope": "Pelatihan internal atau terbuka",
    "basis": "Kelas / hari atau peserta",
    "page": 26,
    "benefits": [
      "Kembangkan keterampilan sesuai tantangan pekerjaan.",
      "Pilih format internal atau kelas terbuka sesuai kebutuhan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A03.webp"
  },
  {
    "id": 54,
    "cat": "Training & Development",
    "name": "Leadership development",
    "scope": "Modul, praktik, evaluasi penerapan",
    "basis": "Cohort / program",
    "page": 26,
    "benefits": [
      "Perkuat keterampilan memimpin melalui pembelajaran dan praktik.",
      "Evaluasi penerapan kompetensi dalam pekerjaan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A04.webp"
  },
  {
    "id": 55,
    "cat": "Training & Development",
    "name": "Management trainee",
    "scope": "Kurikulum, rotasi, mentoring",
    "basis": "Cohort / program",
    "page": 26,
    "benefits": [
      "Siapkan calon pemimpin melalui pengalaman belajar terstruktur.",
      "Hubungkan pembelajaran, rotasi dan mentoring."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A05.webp"
  },
  {
    "id": 56,
    "cat": "Training & Development",
    "name": "Executive coaching",
    "scope": "Coaching individual bagi pimpinan",
    "basis": "Orang / sesi / paket",
    "page": 26,
    "benefits": [
      "Dapatkan pendampingan individual untuk pengembangan kepemimpinan.",
      "Fokus pada tantangan dan tujuan pimpinan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A06.webp"
  },
  {
    "id": 57,
    "cat": "Training & Development",
    "name": "Team coaching / mentoring",
    "scope": "Efektivitas tim dan pendampingan",
    "basis": "Tim / sesi atau program",
    "page": 26,
    "benefits": [
      "Bangun efektivitas serta kolaborasi tim.",
      "Dukung penerapan pembelajaran melalui pendampingan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A07.webp"
  },
  {
    "id": 58,
    "cat": "Training & Development",
    "name": "Train the trainer",
    "scope": "Pengembangan fasilitator internal",
    "basis": "Kelas / program",
    "page": 26,
    "benefits": [
      "Kembangkan kapasitas fasilitator internal.",
      "Dukung kesiapan organisasi menjalankan program pembelajaran."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A08.webp"
  },
  {
    "id": 59,
    "cat": "Training & Development",
    "name": "Technical training",
    "scope": "Keterampilan fungsi atau teknis",
    "basis": "Kelas / hari / peserta",
    "page": 26,
    "benefits": [
      "Tingkatkan keterampilan fungsi atau teknis sesuai kebutuhan peran.",
      "Hubungkan pengembangan kemampuan dengan pekerjaan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A09.webp"
  },
  {
    "id": 60,
    "cat": "Training & Development",
    "name": "E-learning content",
    "scope": "Naskah, modul, video, kuis",
    "basis": "Modul / menit konten",
    "page": 26,
    "benefits": [
      "Bangun materi pembelajaran digital yang terstruktur.",
      "Sediakan naskah, modul, video atau kuis sesuai lingkup proyek."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A10.webp"
  },
  {
    "id": 61,
    "cat": "Training & Development",
    "name": "LMS administration",
    "scope": "User, kelas, laporan, dukungan",
    "basis": "User aktif / bulan",
    "page": 26,
    "benefits": [
      "Kelola pengguna dan kelas dengan lebih tertib.",
      "Permudah pemantauan aktivitas belajar dan laporan."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A11.webp"
  },
  {
    "id": 62,
    "cat": "Training & Development",
    "name": "Learning impact evaluation",
    "scope": "Evaluasi penerapan dan hasil",
    "basis": "Program / proyek",
    "page": 26,
    "benefits": [
      "Evaluasi penerapan dan hasil pembelajaran.",
      "Gunakan temuan evaluasi sebagai dasar perbaikan program."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A12.webp"
  },
  {
    "id": 63,
    "cat": "Training & Development",
    "name": "Team building",
    "scope": "Aktivitas, fasilitasi, refleksi",
    "basis": "Program + logistik peserta",
    "page": 27,
    "benefits": [
      "Perkuat kolaborasi tim melalui aktivitas terarah.",
      "Gunakan fasilitasi dan refleksi untuk mendukung kerja sama."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A13.webp"
  },
  {
    "id": 64,
    "cat": "Training & Development",
    "name": "Sertifikasi kompetensi",
    "scope": "Persiapan dan koordinasi sertifikasi",
    "basis": "Peserta / skema",
    "page": 27,
    "benefits": [
      "Persiapkan kebutuhan untuk proses sertifikasi kompetensi.",
      "Dapatkan koordinasi sertifikasi sesuai skema yang tersedia."
    ],
    "target": "Profesional, HR, L&D, perusahaan",
    "image": "A14.webp"
  },
  {
    "id": 1,
    "cat": "Shared Services",
    "name": "Payroll processing",
    "scope": "Gaji, potongan, lembur, slip, file pembayaran",
    "basis": "Karyawan diproses / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B01.webp"
  },
  {
    "id": 2,
    "cat": "Shared Services",
    "name": "BPJS administration",
    "scope": "Pendaftaran, perubahan, rekonsiliasi",
    "basis": "Karyawan / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "C07.webp"
  },
  {
    "id": 3,
    "cat": "Shared Services",
    "name": "PPh 21 payroll administration",
    "scope": "Data pajak dan dokumen payroll terkait",
    "basis": "Karyawan / bulan + lingkup tahunan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B01.webp"
  },
  {
    "id": 4,
    "cat": "Shared Services",
    "name": "Employee master data",
    "scope": "Data identitas, jabatan, status, riwayat",
    "basis": "Karyawan aktif / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B02.webp"
  },
  {
    "id": 5,
    "cat": "Shared Services",
    "name": "Absensi dan cuti",
    "scope": "Validasi kehadiran, jadwal, cuti, lembur",
    "basis": "Karyawan / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "C06.webp"
  },
  {
    "id": 6,
    "cat": "Shared Services",
    "name": "Employee helpdesk",
    "scope": "Pertanyaan gaji, benefit, dokumen, kebijakan",
    "basis": "Retainer + kuota tiket",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "C05.webp"
  },
  {
    "id": 7,
    "cat": "Shared Services",
    "name": "Surat kepegawaian",
    "scope": "Surat kerja, mutasi, promosi standar",
    "basis": "Dokumen / paket bulanan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "C08.webp"
  },
  {
    "id": 8,
    "cat": "Shared Services",
    "name": "Benefit administration",
    "scope": "Asuransi, reimbursement, klaim",
    "basis": "Karyawan / bulan atau klaim",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "C07.webp"
  },
  {
    "id": 9,
    "cat": "Shared Services",
    "name": "Onboarding & offboarding admin",
    "scope": "Checklist, dokumen, akses, clearance",
    "basis": "Orang masuk / keluar",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B07.webp"
  },
  {
    "id": 10,
    "cat": "Shared Services",
    "name": "HRIS managed service",
    "scope": "Akun, konfigurasi ringan, dukungan user",
    "basis": "User aktif / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B09.webp"
  },
  {
    "id": 11,
    "cat": "Shared Services",
    "name": "HR reporting",
    "scope": "Headcount, turnover, biaya tenaga kerja",
    "basis": "Entitas / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B10.webp"
  },
  {
    "id": 12,
    "cat": "Shared Services",
    "name": "Performance & learning admin",
    "scope": "Monitoring penilaian, kelas, sertifikat",
    "basis": "Karyawan / siklus atau kelas",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "A11.webp"
  },
  {
    "id": 13,
    "cat": "Shared Services",
    "name": "GA service desk",
    "scope": "Permintaan fasilitas dan dukungan kantor",
    "basis": "Lokasi / bulan",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B13.webp"
  },
  {
    "id": 14,
    "cat": "Shared Services",
    "name": "Vendor & asset administration",
    "scope": "Database, kontrak, jadwal maintenance",
    "basis": "Lokasi / bulan atau aset",
    "page": 24,
    "benefits": [
      "Bantu memastikan proses rutin HRGA terstandar dan terdokumentasi."
    ],
    "target": "HR, Payroll, GA",
    "image": "B16.webp"
  },
  {
    "id": 15,
    "cat": "Konsultansi",
    "name": "HR diagnostic / audit",
    "scope": "Kondisi HR, gap, risiko proses, prioritas",
    "basis": "Entitas / lokasi / proyek",
    "page": 24,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B03.webp"
  },
  {
    "id": 16,
    "cat": "Konsultansi",
    "name": "Organization design",
    "scope": "Struktur, span of control, hubungan kerja",
    "basis": "Entitas / direktorat / proyek",
    "page": 24,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B03.webp"
  },
  {
    "id": 17,
    "cat": "Konsultansi",
    "name": "Job analysis & description",
    "scope": "Tugas, kewenangan, syarat jabatan",
    "basis": "Job title unik",
    "page": 24,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B11.webp"
  },
  {
    "id": 18,
    "cat": "Konsultansi",
    "name": "Job evaluation & grading",
    "scope": "Nilai jabatan, grade, metodologi",
    "basis": "Jabatan unik + desain metode",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B12.webp"
  },
  {
    "id": 19,
    "cat": "Konsultansi",
    "name": "Salary structure",
    "scope": "Rentang gaji dan simulasi penyesuaian",
    "basis": "Perusahaan / proyek",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B12.webp"
  },
  {
    "id": 20,
    "cat": "Konsultansi",
    "name": "Compensation benchmarking",
    "scope": "Perbandingan remunerasi pasar",
    "basis": "Benchmark job + biaya data",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B12.webp"
  },
  {
    "id": 21,
    "cat": "Konsultansi",
    "name": "Workload analysis",
    "scope": "Beban kerja dan kebutuhan kapasitas",
    "basis": "Fungsi / lokasi / proyek",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B10.webp"
  },
  {
    "id": 22,
    "cat": "Konsultansi",
    "name": "Competency framework",
    "scope": "Kompetensi dan level kemahiran",
    "basis": "Keluarga jabatan / proyek",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "A01.webp"
  },
  {
    "id": 23,
    "cat": "Konsultansi",
    "name": "KPI & performance design",
    "scope": "Kamus KPI, bobot, proses penilaian",
    "basis": "Jabatan / unit / proyek",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B10.webp"
  },
  {
    "id": 24,
    "cat": "Konsultansi",
    "name": "Policy dan SOP",
    "scope": "Kebijakan, prosedur, formulir, kewenangan",
    "basis": "Dokumen / paket proses",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B11.webp"
  },
  {
    "id": 25,
    "cat": "Konsultansi",
    "name": "Culture diagnostic",
    "scope": "Kondisi budaya dan rekomendasi",
    "basis": "Proyek + responden",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "C12.webp"
  },
  {
    "id": 26,
    "cat": "Konsultansi",
    "name": "GA efficiency review",
    "scope": "Analisis fasilitas, fleet, vendor, aset",
    "basis": "Lokasi / proyek",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B13.webp"
  },
  {
    "id": 27,
    "cat": "Konsultansi",
    "name": "HR advisor",
    "scope": "Konsultasi rutin untuk pimpinan",
    "basis": "Retainer dengan kuota waktu",
    "page": 25,
    "benefits": [
      "Dapatkan rekomendasi yang mendukung perbaikan sistem organisasi."
    ],
    "target": "Direksi, HR, organisasi",
    "image": "B03.webp"
  },
  {
    "id": 28,
    "cat": "Outsourcing / Dedicated Services",
    "name": "HR administrator / payroll officer",
    "scope": "Personel khusus administrasi atau payroll",
    "basis": "Tenaga / bulan",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "B01.webp"
  },
  {
    "id": 29,
    "cat": "Outsourcing / Dedicated Services",
    "name": "Recruiter dedicated",
    "scope": "Personel untuk pipeline dan seleksi",
    "basis": "Recruiter / bulan",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "A15.webp"
  },
  {
    "id": 30,
    "cat": "Outsourcing / Dedicated Services",
    "name": "HRBP dedicated",
    "scope": "Dukungan pimpinan dan kebutuhan orang",
    "basis": "HRBP / bulan atau paket unit",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "B06.webp"
  },
  {
    "id": 31,
    "cat": "Outsourcing / Dedicated Services",
    "name": "GA / asset officer",
    "scope": "Pengelolaan fasilitas, vendor, aset",
    "basis": "Tenaga / bulan",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "B14.webp"
  },
  {
    "id": 32,
    "cat": "Outsourcing / Dedicated Services",
    "name": "Receptionist / office support",
    "scope": "Penerimaan tamu dan dukungan kantor",
    "basis": "Tenaga / bulan",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "C01.webp"
  },
  {
    "id": 33,
    "cat": "Outsourcing / Dedicated Services",
    "name": "Driver",
    "scope": "Penugasan pengemudi sesuai jadwal",
    "basis": "Tenaga / bulan atau shift",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "C02.webp"
  },
  {
    "id": 34,
    "cat": "Outsourcing / Dedicated Services",
    "name": "Cleaning / facility support",
    "scope": "Kebersihan dan dukungan fasilitas",
    "basis": "Lokasi / luas / shift",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "C03.webp"
  },
  {
    "id": 35,
    "cat": "Outsourcing / Dedicated Services",
    "name": "Managed payroll",
    "scope": "Pengelolaan proses payroll dengan SLA",
    "basis": "Karyawan / bulan + minimum fee",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "B01.webp"
  },
  {
    "id": 36,
    "cat": "Outsourcing / Dedicated Services",
    "name": "RPO",
    "scope": "Sebagian atau seluruh proses rekrutmen",
    "basis": "Retainer / hire / kombinasi",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "A15.webp"
  },
  {
    "id": 37,
    "cat": "Outsourcing / Dedicated Services",
    "name": "Managed GA / HR function",
    "scope": "Pengelolaan fungsi berkelanjutan",
    "basis": "Entitas / lokasi / bulan",
    "page": 25,
    "benefits": [
      "Dapatkan kapasitas personel atau pengelolaan fungsi sesuai lingkup layanan."
    ],
    "target": "Perusahaan dan unit bisnis",
    "image": "B13.webp"
  },
  {
    "id": 38,
    "cat": "HR Project",
    "name": "Implementasi HRIS",
    "scope": "Konfigurasi, UAT, pelatihan, go-live",
    "basis": "Proyek / modul / entitas",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B09.webp"
  },
  {
    "id": 39,
    "cat": "HR Project",
    "name": "Migrasi & cleansing data",
    "scope": "Data bersih, pemetaan, migrasi",
    "basis": "Proyek / record",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B10.webp"
  },
  {
    "id": 40,
    "cat": "HR Project",
    "name": "Pembentukan shared services",
    "scope": "Tim, proses, SLA. kesiapan operasi",
    "basis": "Proyek / fase",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B03.webp"
  },
  {
    "id": 41,
    "cat": "HR Project",
    "name": "Transisi HRGA ke entitas layanan",
    "scope": "Proses, tenaga, biaya, kesiapan layanan",
    "basis": "Proyek / fase / entitas",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B04.webp"
  },
  {
    "id": 42,
    "cat": "HR Project",
    "name": "Implementasi grading / remunerasi",
    "scope": "Pemetaan dan penerapan struktur gaji",
    "basis": "Proyek / jumlah jabatan",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B12.webp"
  },
  {
    "id": 43,
    "cat": "HR Project",
    "name": "Performance management",
    "scope": "Sistem, pilot, sosialisasi, siklus awal",
    "basis": "Proyek / entitas",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "C12.webp"
  },
  {
    "id": 44,
    "cat": "HR Project",
    "name": "HR dashboard",
    "scope": "Model data, dashboard, pengujian",
    "basis": "Dashboard / proyek",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B10.webp"
  },
  {
    "id": 45,
    "cat": "HR Project",
    "name": "Culture transformation",
    "scope": "Intervensi, komunikasi, pengukuran",
    "basis": "Program / fase",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "A13.webp"
  },
  {
    "id": 46,
    "cat": "HR Project",
    "name": "Engagement survey",
    "scope": "Survei, analisis, workshop tindak lanjut",
    "basis": "Proyek + responden",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "C12.webp"
  },
  {
    "id": 47,
    "cat": "HR Project",
    "name": "Stock opname / asset tagging",
    "scope": "Inventarisasi dan rekonsiliasi aset",
    "basis": "Aset / lokasi + mobilisasi",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B14.webp"
  },
  {
    "id": 48,
    "cat": "HR Project",
    "name": "Relokasi / pembukaan kantor",
    "scope": "Koordinasi dan kesiapanfasilitas",
    "basis": "Lokasi / proyek",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "C04.webp"
  },
  {
    "id": 49,
    "cat": "HR Project",
    "name": "HR integration pascaakuisisi",
    "scope": "Integrasi data, kebijakan, proses",
    "basis": "Proyek / entitas",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B04.webp"
  },
  {
    "id": 50,
    "cat": "HR Project",
    "name": "Penataan dokumen karyawan",
    "scope": "Arsip dan daftar kekurangan dokumen",
    "basis": "File karyawan / proyek",
    "page": 26,
    "benefits": [
      "Dukung implementasi melalui hasil pekerjaan dan tahapan yang disepakati."
    ],
    "target": "HR, IT, manajemen",
    "image": "B02.webp"
  },
  {
    "id": 65,
    "cat": "Recruitment & Assessment",
    "name": "Staff-supervisor recruitment",
    "scope": "Pencarian sampai penempatan",
    "basis": "Hire berhasil",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A15.webp"
  },
  {
    "id": 66,
    "cat": "Recruitment & Assessment",
    "name": "Manager-GM recruitment",
    "scope": "Search, seleksi, rekomendasi",
    "basis": "Posisi / hire",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A16.webp"
  },
  {
    "id": 67,
    "cat": "Recruitment & Assessment",
    "name": "Executive search",
    "scope": "Market mapping, approach, shortlist",
    "basis": "Penugasan + tahapan fee",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A16.webp"
  },
  {
    "id": 68,
    "cat": "Recruitment & Assessment",
    "name": "Mass recruitment",
    "scope": "Pemenuhan tenaga volume besar",
    "basis": "Hire + mobilisasi",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A15.webp"
  },
  {
    "id": 69,
    "cat": "Recruitment & Assessment",
    "name": "Sourcing / longlisting",
    "scope": "Kandidat sesuai kriteria awal",
    "basis": "Posisi / paket kandidat",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A16.webp"
  },
  {
    "id": 70,
    "cat": "Recruitment & Assessment",
    "name": "Screening kandidat",
    "scope": "CV review, screening call, ringkasan",
    "basis": "Kandidat / batch",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A15.webp"
  },
  {
    "id": 71,
    "cat": "Recruitment & Assessment",
    "name": "BEI / STAR interview",
    "scope": "Wawancara terstruktur dan laporan",
    "basis": "Kandidat",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A15.webp"
  },
  {
    "id": 72,
    "cat": "Recruitment & Assessment",
    "name": "Psikotes",
    "scope": "Tes, interpretasi, laporan",
    "basis": "Peserta / paket tes",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "B05.webp"
  },
  {
    "id": 73,
    "cat": "Recruitment & Assessment",
    "name": "Assessment center",
    "scope": "Simulasi, observasi, laporan",
    "basis": "Peserta / batch",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "B05.webp"
  },
  {
    "id": 74,
    "cat": "Recruitment & Assessment",
    "name": "Executive assessment",
    "scope": "Evaluasi kepemimpinan",
    "basis": "Orang / paket",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "B05.webp"
  },
  {
    "id": 75,
    "cat": "Recruitment & Assessment",
    "name": "Talent mapping / nine-box",
    "scope": "Integrasi potensi dan kinerja",
    "basis": "Peserta + workshop",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "C12.webp"
  },
  {
    "id": 76,
    "cat": "Recruitment & Assessment",
    "name": "360-degree feedback",
    "scope": "Penilaian multi-sumber dan laporan",
    "basis": "Orang dinilai",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "C12.webp"
  },
  {
    "id": 77,
    "cat": "Recruitment & Assessment",
    "name": "Background / reference check",
    "scope": "Verifikasi sesuai lingkup persetujuan",
    "basis": "Kandidat / paket",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "C10.webp"
  },
  {
    "id": 78,
    "cat": "Recruitment & Assessment",
    "name": "Feedback dan IDP",
    "scope": "Umpan balik dan rencana pengembangan",
    "basis": "Orang / sesi / paket",
    "page": 27,
    "benefits": [
      "Dukung keputusan rekrutmen dan pengembangan talenta yang lebih terarah."
    ],
    "target": "HR, Talent Acquisition dan pimpinan",
    "image": "A06.webp"
  },
  {
    "id": 79,
    "cat": "HR Strategy",
    "name": "Human capital strategy",
    "scope": "Strategi SDM terkait target bisnis",
    "basis": "Grup / perusahaan / proyek",
    "page": 27,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B04.webp"
  },
  {
    "id": 80,
    "cat": "HR Strategy",
    "name": "HR roadmap 3-5 tahun",
    "scope": "Prioritas, tahapan, investasi, indikator",
    "basis": "Proyek",
    "page": 27,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B04.webp"
  },
  {
    "id": 81,
    "cat": "HR Strategy",
    "name": "Strategic workforce planning",
    "scope": "Kebutuhan tenaga untuk skenario bisnis",
    "basis": "Grup / unit / proyek",
    "page": 27,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B04.webp"
  },
  {
    "id": 82,
    "cat": "HR Strategy",
    "name": "HR operating model",
    "scope": "Peran corporate HR, HRBP, CoE, services",
    "basis": "Proyek",
    "page": 27,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B03.webp"
  },
  {
    "id": 83,
    "cat": "HR Strategy",
    "name": "Talent & succession strategy",
    "scope": "Posisi kritis, pipeline, sistem suksesi",
    "basis": "Proyek / posisi kritis",
    "page": 27,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "A04.webp"
  },
  {
    "id": 84,
    "cat": "HR Strategy",
    "name": "Total rewards strategy",
    "scope": "Prinsip gaji, insentif, benefit",
    "basis": "Perusahaan / proyek",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B12.webp"
  },
  {
    "id": 85,
    "cat": "HR Strategy",
    "name": "Culture / employee experience",
    "scope": "Nilai, perilaku, agenda pengalaman",
    "basis": "Proyek",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "A13.webp"
  },
  {
    "id": 86,
    "cat": "HR Strategy",
    "name": "People productivity strategy",
    "scope": "Kapasitas, produktivitas, biaya tenaga",
    "basis": "Proyek / unit",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B10.webp"
  },
  {
    "id": 87,
    "cat": "HR Strategy",
    "name": "HR digital strategy",
    "scope": "Sistem, data, integrasi, otomatisasi",
    "basis": "Proyek",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B09.webp"
  },
  {
    "id": 88,
    "cat": "HR Strategy",
    "name": "People risk framework",
    "scope": "Risiko, indikator, kontrol, governance",
    "basis": "Proyek / grup",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "C10.webp"
  },
  {
    "id": 89,
    "cat": "HR Strategy",
    "name": "People due diligence",
    "scope": "Analisis SDM untuk investasi/akuisisi",
    "basis": "Transaksi / entitas",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "B04.webp"
  },
  {
    "id": 90,
    "cat": "HR Strategy",
    "name": "Fractional CHRO / advisor",
    "scope": "Pendampingan CEO dan BOD",
    "basis": "Retainer + kuota hari",
    "page": 28,
    "benefits": [
      "Selaraskan strategi SDM dengan kebutuhan dan target bisnis."
    ],
    "target": "Direksi, HR dan pimpinan bisnis",
    "image": "A06.webp"
  },
  {
    "id": 91,
    "cat": "Industrial Relations",
    "name": "IR advisory",
    "scope": "Konsultasi hubungan kerja rutin",
    "basis": "Retainer + kuota",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "B08.webp"
  },
  {
    "id": 92,
    "cat": "Industrial Relations",
    "name": "Review dokumen kerja",
    "scope": "Kontrak dan kebijakan terkait",
    "basis": "Dokumen / paket",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C08.webp"
  },
  {
    "id": 93,
    "cat": "Industrial Relations",
    "name": "Peraturan Perusahaan",
    "scope": "Draft, pembahasan, pendampingan proses",
    "basis": "Entitas / proyek",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "B11.webp"
  },
  {
    "id": 94,
    "cat": "Industrial Relations",
    "name": "Pendampingan PKB",
    "scope": "Persiapan dan pembahasan negosiasi",
    "basis": "Siklus / proyek + batas sesi",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C09.webp"
  },
  {
    "id": 95,
    "cat": "Industrial Relations",
    "name": "Grievance handling",
    "scope": "Klarifikasi keluhan dan rekomendasi",
    "basis": "Kasus / kuota retainer",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "B08.webp"
  },
  {
    "id": 96,
    "cat": "Industrial Relations",
    "name": "Investigasi internal",
    "scope": "Wawancara, bukti, laporan temuan",
    "basis": "Kasus / tambahan hari",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C10.webp"
  },
  {
    "id": 97,
    "cat": "Industrial Relations",
    "name": "Pendampingan disiplin",
    "scope": "Fakta, dokumen, rekomendasi proses",
    "basis": "Kasus",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "B08.webp"
  },
  {
    "id": 98,
    "cat": "Industrial Relations",
    "name": "Pengakhiran hubungan kerja",
    "scope": "Kajian, skenario, dokumen, pendampingan",
    "basis": "Kasus / batch",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C11.webp"
  },
  {
    "id": 99,
    "cat": "Industrial Relations",
    "name": "Bipartit / mediasi",
    "scope": "Persiapan dan pendampingan pertemuan",
    "basis": "Kasus / tahap / sesi",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "B08.webp"
  },
  {
    "id": 100,
    "cat": "Industrial Relations",
    "name": "Hubungan serikat pekerja",
    "scope": "Forum dan agenda hubungan kerja",
    "basis": "Entitas / lokasi / bulan",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C09.webp"
  },
  {
    "id": 101,
    "cat": "Industrial Relations",
    "name": "IR risk audit",
    "scope": "Pemetaan risiko dan perbaikan",
    "basis": "Entitas / lokasi / proyek",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C10.webp"
  },
  {
    "id": 102,
    "cat": "Industrial Relations",
    "name": "IR training",
    "scope": "Pembekalan pimpinan",
    "basis": "Kelas / hari",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "A03.webp"
  },
  {
    "id": 103,
    "cat": "Industrial Relations",
    "name": "Dukungan perkara",
    "scope": "Koordinasi dengan penasihat hukum",
    "basis": "Perkara / tahap",
    "page": 28,
    "benefits": [
      "Dukung pengelolaan hubungan kerja dengan proses yang terdokumentasi."
    ],
    "target": "HR, IR dan manajemen",
    "image": "C10.webp"
  },
  {
    "id": 104,
    "cat": "HR Operations",
    "name": "HR generalist",
    "scope": "Administrasi dan koordinasi harian",
    "basis": "Entitas / lokasi / bulan",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "B02.webp"
  },
  {
    "id": 105,
    "cat": "HR Operations",
    "name": "On-site HRBP",
    "scope": "Pendampingan pimpinan dan karyawan",
    "basis": "Tenaga / bulan atau paket unit",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "B06.webp"
  },
  {
    "id": 106,
    "cat": "HR Operations",
    "name": "Onboarding execution",
    "scope": "Induksi dan monitoring awal",
    "basis": "Karyawan baru / batch",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "B07.webp"
  },
  {
    "id": 107,
    "cat": "HR Operations",
    "name": "Probation monitoring",
    "scope": "Evaluasi dan administrasi keputusan",
    "basis": "Orang / siklus",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C12.webp"
  },
  {
    "id": 108,
    "cat": "HR Operations",
    "name": "Contract renewal",
    "scope": "Monitoring dan administrasi perpanjangan",
    "basis": "Kontrak / paket bulanan",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C08.webp"
  },
  {
    "id": 109,
    "cat": "HR Operations",
    "name": "Mutasi dan promosi",
    "scope": "Koordinasi perubahan status/jabatan",
    "basis": "Transaksi / paket",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "B06.webp"
  },
  {
    "id": 110,
    "cat": "HR Operations",
    "name": "Attendance follow-up",
    "scope": "Klarifikasi kehadiran dengan atasan",
    "basis": "Lokasi / bulan",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C06.webp"
  },
  {
    "id": 111,
    "cat": "HR Operations",
    "name": "Benefit support",
    "scope": "Pendampingan klaim dan kebutuhan",
    "basis": "Karyawan / bulan",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C07.webp"
  },
  {
    "id": 112,
    "cat": "HR Operations",
    "name": "Performance execution",
    "scope": "Sosialisasi, monitoring, kalibrasi",
    "basis": "Entitas / siklus",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C12.webp"
  },
  {
    "id": 113,
    "cat": "HR Operations",
    "name": "Employee communication",
    "scope": "Sosialisasi dan komunikasi internal",
    "basis": "Retainer / campaign",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "B06.webp"
  },
  {
    "id": 114,
    "cat": "HR Operations",
    "name": "Engagement activities",
    "scope": "Town hall, recognition, kegiatan",
    "basis": "Kegiatan / program",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "A13.webp"
  },
  {
    "id": 115,
    "cat": "HR Operations",
    "name": "Exit interview / clearance",
    "scope": "Wawancara keluar dan administrasi",
    "basis": "Karyawan keluar",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C11.webp"
  },
  {
    "id": 116,
    "cat": "HR Operations",
    "name": "Compliance administration",
    "scope": "Kelengkapan dan jadwal administrasi",
    "basis": "Entitas / bulan",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "C10.webp"
  },
  {
    "id": 117,
    "cat": "HR Operations",
    "name": "Site HR support",
    "scope": "Cabang, workshop, gudang, proyek",
    "basis": "Lokasi / bulan",
    "page": 29,
    "benefits": [
      "Permudah koordinasi siklus karyawan dan layanan HR harian."
    ],
    "target": "HR, pimpinan unit dan perusahaan",
    "image": "B06.webp"
  },
  {
    "id": 118,
    "cat": "General Affairs",
    "name": "Facility management",
    "scope": "Pengelolaan fasilitas kantor",
    "basis": "Lokasi / bulan",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "B13.webp"
  },
  {
    "id": 119,
    "cat": "General Affairs",
    "name": "Asset register",
    "scope": "Administrasi dan monitoring aset",
    "basis": "Aset / lokasi / bulan",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "B14.webp"
  },
  {
    "id": 120,
    "cat": "General Affairs",
    "name": "Stock opname / tagging",
    "scope": "Pendataan dan rekonsiliasi",
    "basis": "Aset / proyek + mobilisasi",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "B14.webp"
  },
  {
    "id": 121,
    "cat": "General Affairs",
    "name": "Fleet management",
    "scope": "Administrasi dan koordinasi kendaraan",
    "basis": "Kendaraan / bulan",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "B15.webp"
  },
  {
    "id": 122,
    "cat": "General Affairs",
    "name": "Maintenance coordination",
    "scope": "Jadwal dan koordinasi pemeliharaan",
    "basis": "Lokasi / bulan",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "B13.webp"
  },
  {
    "id": 123,
    "cat": "General Affairs",
    "name": "Vendor management",
    "scope": "Kinerja, administrasi, kontrak vendor",
    "basis": "Lokasi / bulan / paket",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "B16.webp"
  },
  {
    "id": 124,
    "cat": "General Affairs",
    "name": "Travel administration",
    "scope": "Perjalanan dan akomodasi",
    "basis": "Transaksi / kuota retainer",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "C13.webp"
  },
  {
    "id": 125,
    "cat": "General Affairs",
    "name": "Office supplies",
    "scope": "Administrasi kebutuhan kantor",
    "basis": "Retainer / transaksi",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "C14.webp"
  },
  {
    "id": 126,
    "cat": "General Affairs",
    "name": "Event / meeting support",
    "scope": "Dukungan kegiatan",
    "basis": "Kegiatan",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "C15.webp"
  },
  {
    "id": 127,
    "cat": "General Affairs",
    "name": "Relokasi kantor",
    "scope": "Koordinasi perpindahan",
    "basis": "Lokasi / proyek",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "C04.webp"
  },
  {
    "id": 128,
    "cat": "General Affairs",
    "name": "Sewa & dokumen fasilitas",
    "scope": "Administrasi kontrak fasilitas",
    "basis": "Kontrak / lokasi",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "C08.webp"
  },
  {
    "id": 129,
    "cat": "General Affairs",
    "name": "Pantry / coffee corner",
    "scope": "Pengelolaan layanan dan kebutuhan",
    "basis": "Lokasi / bulan",
    "page": 30,
    "benefits": [
      "Dukung pengelolaan fasilitas, aset dan layanan kantor yang tertib."
    ],
    "target": "GA, fasilitas dan perusahaan",
    "image": "C16.webp"
  },
  {
    "id": 130,
    "cat": "Certification",
    "name": "Ahli Muda Pengkaji Teknis Proteksi Kebakaran",
    "scope": "Pemeriksaan awal bahaya kebakaran dan dokumen sistem proteksi aktif/pasif gedung.",
    "benefits": [
      "Pemeriksaan awal bahaya kebakaran dan dokumen sistem proteksi aktif/pasif gedung.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D01.webp",
    "scheme": 1,
    "units": [
      "1. M.711000.001.01 — Menerapkan Keselamatan dan Kesehatan Kerja (K3)",
      "2. M.711000.002.01 — Menerapkan Komunikasi di Tempat Kerja",
      "3. M.711000.003.01 — Menganalisis Bahaya Kebakaran (Fire Hazard Analysis)",
      "4. M.711000.004.01 — Memeriksa Ketidaksesuaian Dokumen Administratif Sistem Proteksi Kebakaran Aktif/Pasif Bangunan Gedung"
    ],
    "unitCount": 4,
    "domain": "Proteksi Kebakaran",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 131,
    "cat": "Certification",
    "name": "Ahli Madya Pengkaji Teknis Proteksi Kebakaran",
    "scope": "Kajian teknis dan pemeriksaan kondisi sistem proteksi kebakaran gedung.",
    "benefits": [
      "Kajian teknis dan pemeriksaan kondisi sistem proteksi kebakaran gedung.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D02.webp",
    "scheme": 2,
    "units": [
      "1. M.711000.001.01 — Menerapkan Keselamatan dan Kesehatan Kerja (K3)",
      "2. M.711000.002.01 — Menerapkan Komunikasi di Tempat Kerja",
      "3. M.711000.003.01 — Menganalisis Bahaya Kebakaran (Fire Hazard Analysis)",
      "4. M.711000.004.01 — Memeriksa Ketidaksesuaian Dokumen Administratif Sistem Proteksi Kebakaran Aktif/Pasif Bangunan Gedung",
      "5. M.711000.005.01 — Melakukan Pemeriksaan Kondisi Sistem Proteksi Kebakaran Aktif/Pasif Bangunan Gedung"
    ],
    "unitCount": 5,
    "domain": "Proteksi Kebakaran",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 132,
    "cat": "Certification",
    "name": "Ahli Utama Pengkaji Teknis Proteksi Kebakaran",
    "scope": "Kajian menyeluruh dan penyusunan laporan teknis sistem proteksi kebakaran.",
    "benefits": [
      "Kajian menyeluruh dan penyusunan laporan teknis sistem proteksi kebakaran.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D03.webp",
    "scheme": 3,
    "units": [
      "1. M.711000.001.01 — Menerapkan Keselamatan dan Kesehatan Kerja (K3)",
      "2. M.711000.002.01 — Menerapkan Komunikasi di Tempat Kerja",
      "3. M.711000.003.01 — Menganalisis Bahaya Kebakaran (Fire Hazard Analysis)",
      "4. M.711000.004.01 — Memeriksa Ketidaksesuaian Dokumen Administratif Sistem Proteksi Kebakaran Aktif/Pasif Bangunan Gedung",
      "5. M.711000.005.01 — Melakukan Pemeriksaan Kondisi Sistem Proteksi Kebakaran Aktif/Pasif Bangunan Gedung",
      "6. M.711000.006.01 — Membuat Laporan Kajian Teknis Sistem Proteksi Kebakaran"
    ],
    "unitCount": 6,
    "domain": "Proteksi Kebakaran",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 133,
    "cat": "Certification",
    "name": "Teknisi Fire Alarm",
    "scope": "Pemasangan, pra-komisioning, pemeliharaan dan perawatan sistem alarm kebakaran.",
    "benefits": [
      "Pemasangan, pra-komisioning, pemeliharaan dan perawatan sistem alarm kebakaran.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D04.webp",
    "scheme": 4,
    "units": [
      "1. F.43TFA00.001.2 — Menerapkan UUJK, Keselamatan dan Kesehatan Kerja (K3), dan Lingkungan, Selama Melaksanakan Pekerjaan",
      "2. F.43TFA00.002.2 — Menggunakan Alat dan Perlengkapan Pemasangan Sistem Fire Alarm",
      "3. F.43TFA00.003.2 — Melaksanakan Pemasangan Sistem Fire Alarm",
      "4. F.43TFA00.004.2 — Melakukan Pra Komisioning Sistem Fire Alarm",
      "5. F.43TFA00.005.2 — Melaksanakan Pemeliharaan dan Perawatan Sistem Fire Alarm"
    ],
    "unitCount": 5,
    "domain": "Proteksi Kebakaran",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 134,
    "cat": "Certification",
    "name": "Ahli Muda Pesawat Lift dan Eskalator",
    "scope": "Perencanaan sistem dan komponen lift serta eskalator.",
    "benefits": [
      "Perencanaan sistem dan komponen lift serta eskalator.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D05.webp",
    "scheme": 5,
    "units": [
      "1. SPL.IG16.111.01 — Merencanakan Persyaratan Penerapan dan Pelaksanaan K3 dan Tata Lingkungan",
      "2. SPL.IG26.111.01 — Mempersiapkan Perencanaan Sistem Pesawat Lift dan Eskalator",
      "3. SPL.IG26.112.01 — Merencanakan Sistem Pesawat Lift dan Eskalator",
      "4. SPL.IG26.113.01 — Merencanakan Teknis Komponen Lift dan Eskalator"
    ],
    "unitCount": 4,
    "domain": "Lift dan Eskalator",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 135,
    "cat": "Certification",
    "name": "Ahli Madya Pesawat Lift dan Eskalator",
    "scope": "Perencanaan sistem lift dan eskalator, termasuk operasi kelompok, lokasi dan tata letak.",
    "benefits": [
      "Perencanaan sistem lift dan eskalator, termasuk operasi kelompok, lokasi dan tata letak.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D06.webp",
    "scheme": 6,
    "units": [
      "1. SPL.IG16.111.01 — Merencanakan Persyaratan Penerapan dan Pelaksanaan K3 dan Tata Lingkungan",
      "2. SPL.IG26.111.01 — Mempersiapkan Perencanaan Sistem Pesawat Lift dan Eskalator",
      "3. SPL.IG26.112.01 — Merencanakan Sistem Pesawat Lift dan Eskalator",
      "4. SPL.IG26.113.01 — Merencanakan Teknis Komponen Lift dan Eskalator",
      "5. SPL.IG26.114.01 — Memilih Jenis Operasi Kerja Kelompok, Lokasi dan Tata Letak Satuan-satuan Pesawat Lift dan Eskalator"
    ],
    "unitCount": 5,
    "domain": "Lift dan Eskalator",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 136,
    "cat": "Certification",
    "name": "Ahli Utama Pesawat Lift dan Eskalator",
    "scope": "Perencanaan lanjutan dan uji kesesuaian lift serta eskalator terhadap spesifikasi teknis.",
    "benefits": [
      "Perencanaan lanjutan dan uji kesesuaian lift serta eskalator terhadap spesifikasi teknis.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D07.webp",
    "scheme": 7,
    "units": [
      "1. SPL.IG16.111.01 — Merencanakan Persyaratan Penerapan dan Pelaksanaan K3 dan Tata Lingkungan",
      "2. SPL.IG26.111.01 — Mempersiapkan Perencanaan Sistem Pesawat Lift dan Eskalator",
      "3. SPL.IG26.112.01 — Merencanakan Sistem Pesawat Lift dan Eskalator",
      "4. SPL.IG26.113.01 — Merencanakan Teknis Komponen Lift dan Eskalator",
      "5. SPL.IG26.114.01 — Memilih Jenis Operasi Kerja Kelompok, Lokasi dan Tata Letak Satuan-satuan Pesawat Lift dan Eskalator",
      "6. SPL.IG26.115.01 — Melaksanakan Uji Kesesuaian (commisioning) atas satuan-satuan pesawat lift dan eskalator yang baru selesai terpasang untuk diverifikasi dengan spesifikasi teknis perencanaan"
    ],
    "unitCount": 6,
    "domain": "Lift dan Eskalator",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 137,
    "cat": "Certification",
    "name": "Ahli Muda Elektrikal Konstruksi Bangunan Gedung",
    "scope": "Perancangan, pelaksanaan, pengawasan dan pemeriksaan kelaikan sistem elektrikal gedung.",
    "benefits": [
      "Perancangan, pelaksanaan, pengawasan dan pemeriksaan kelaikan sistem elektrikal gedung.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D08.webp",
    "scheme": 8,
    "units": [
      "1. F.41AEG00.001.1 — Merancang Instalasi Listrik dan Sumber Tenaga Listrik pada Bangunan Gedung",
      "2. F.41AEG00.004.1 — Melakukan Persiapan Pekerjaan Instalasi Listrik, dan Sumber Tenaga Listrik untuk Bangunan Gedung",
      "3. F.41AEG00.005.1 — Mengelola Pelaksanaan Pekerjaan Instalasi Listrik dan Sumber Tenaga Listrik untuk Bangunan Gedung",
      "4. F.41AEG00.006.1 — Mengawasi Pelaksanaan Pekerjaan Instalasi Listrik dan Sumber Tenaga listrik untuk Bangunan Gedung",
      "5. F.410120.001.01 — Menerapkan Sistem Manajemen Keselamatan dan Kesehatan Kerja dan Lingkungan (SMK3-L) Bidang Konstruks",
      "6. F.410120.002.01 — Memeriksa Kelaikan Fungsi Sistem Daya Listrik pada Bangunan Gedung",
      "7. F.410120.003.01 — Memeriksa Kelaikan Fungsi Sistem Instalasi Listrik pada Bangunan Gedung",
      "8. F.410120.004.01 — Memeriksa Kelaikan Fungsi Sistem Komunikasi pada Bangunan Gedung",
      "9. F.410120.005.01 — Memeriksa Kelaikan Fungsi Tata Suara pada Bangunan Gedung",
      "10. F.410120.006.01 — Memeriksa Kelaikan Fungsi Sistem Alarm pada Bangunan Gedung",
      "11. F.410120.007.01 — Memeriksa Kelaikan Fungsi Sistem Keamanan (Security System) pada Bangunan Gedung",
      "12. F.410120.008.01 — Memeriksa Kelaikan Fungsi Sistem Otomatisasi Gedung (Building Automation System/ BAS)",
      "13. F 410120.009.01 — Memeriksa Kelaikan Fungsi Sistem Pencahayaan pada Bangunan Gedung",
      "14. F.410120.010.01 — Memeriksa Kelaikan Fungsi Sistem Proteksi pada Bangunan Gedung",
      "15. F.410120.011.01 — Membuat Laporan Akhir"
    ],
    "unitCount": 15,
    "domain": "Elektrikal Konstruksi",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 138,
    "cat": "Certification",
    "name": "Ahli Madya Elektrikal Konstruksi Bangunan Gedung",
    "scope": "Pengelolaan pekerjaan elektrikal gedung, kaji ulang rancangan, dokumen teknis dan aplikasi elektrikal.",
    "benefits": [
      "Pengelolaan pekerjaan elektrikal gedung, kaji ulang rancangan, dokumen teknis dan aplikasi elektrikal.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D09.webp",
    "scheme": 9,
    "units": [
      "1. F.41AEG00.001.1 — Merancang Instalasi Listrik dan Sumber Tenaga Listrik pada Bangunan Gedung",
      "2. F.41AEG00.002.1 — Membuat Dokumen Teknis Pelaksanaan Pekerjaan Instalasi Listrik dan Sumber Tenaga Listrik untuk Bangunan Gedung",
      "3. F.41AEG00.003.1 — Melakukan Kaji Ulang Rancangan Instalasi Listrik dan Sumber Tenaga Listrik pada Bangunan Gedung",
      "4. F.41AEG00.004.1 — Melakukan Persiapan Pekerjaan Instalasi Listrik, dan Sumber Tenaga Listrik untuk Bangunan Gedung",
      "5. F.41AEG00.005.1 — Mengelola Pelaksanaan Pekerjaan Instalasi Listrik dan Sumber Tenaga Listrik untuk Bangunan Gedung",
      "6. F.41AEG00.006.1 — Mengawasi Pelaksanaan Pekerjaan Instalasi Listrik dan Sumber Tenaga listrik untuk Bangunan Gedung",
      "7. F.410120.001.01 — Menerapkan Sistem Manajemen Keselamatan dan Kesehatan Kerja dan Lingkungan (SMK3-L) Bidang Konstruksi",
      "8. F.410120.002.01 — Memeriksa Kelaikan Fungsi Sistem Daya Listrik pada Bangunan Gedung",
      "9. F.410120.003.01 — Memeriksa Kelaikan Fungsi Sistem Instalasi Listrik pada Bangunan Gedung",
      "10. F.410120.004.01 — Memeriksa Kelaikan Fungsi Sistem Komunikasi pada Bangunan Gedung",
      "11. F.410120.005.01 — Memeriksa Kelaikan Fungsi Tata Suara pada Bangunan Gedung",
      "12. F.410120.006.01 — Memeriksa Kelaikan Fungsi Sistem Alarm pada Bangunan Gedung",
      "13. F.410120.007.01 — Memeriksa Kelaikan Fungsi Sistem Keamanan (Security System) pada Bangunan Gedung",
      "14. F.410120.008.01 — Memeriksa Kelaikan Fungsi Sistem Otomatisasi Gedung (Building Automation System/ BAS)",
      "15. F 410120.009.01 — Memeriksa Kelaikan Fungsi Sistem Pencahayaan pada Bangunan Gedung",
      "16. F.410120.010.01 — Memeriksa Kelaikan Fungsi Sistem Proteksi pada Bangunan Gedung",
      "17. F.410120.011.01 — Membuat Laporan Akhir",
      "18. F.410120.012.01 — Menggunakan Program Aplikasi Elektrikal Terapan"
    ],
    "unitCount": 18,
    "domain": "Elektrikal Konstruksi",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 139,
    "cat": "Certification",
    "name": "Pengawas Scaffolding",
    "scope": "Pengawasan pemasangan, operasi, keselamatan dan kualitas pekerjaan scaffolding.",
    "benefits": [
      "Pengawasan pemasangan, operasi, keselamatan dan kualitas pekerjaan scaffolding.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D10.webp",
    "scheme": 10,
    "units": [
      "1. F.43SCF00.005.3 — Membaca Gambar Kerja Scaffolding",
      "2. F.43SCF00.006.3 — Memeriksa Gambar Kerja Scaffolding",
      "3. F.43SCF00.007.3 — Mengidentifikasi Jadwal Pelaksanaan Scaffolding",
      "4. F.43SCF00.008.3 — Melaksanakan Keselamatan dan Kesehatan Kerja (K3) Scaffolding di Tempat Kerja",
      "5. F.43SCF00.009.3 — Melaksanakan Komunikasi di Tempat Kerja",
      "6. F.43SCF00.010.3 — Melaksanakan Keselamatan dan Kesehatan Kerja (K3) Bekerja di Ketinggian pada Scaffolding",
      "7. F.43SCF00.016.3 — Mengawasi Proses Operasi Scaffolding",
      "8. F.43SCF00.017.2 — Memeriksa Hasil Pemasangan Scaffolding di Tempat Kerja",
      "9. F.43SCF00.018.3 — Memberikan Kontribusi Kualitas Hasil Kerja"
    ],
    "unitCount": 9,
    "domain": "Scaffolding",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 140,
    "cat": "Certification",
    "name": "Operator Dump Truck",
    "scope": "Pengoperasian dump truck dan pemeliharaan harian untuk pekerjaan konstruksi.",
    "benefits": [
      "Pengoperasian dump truck dan pemeliharaan harian untuk pekerjaan konstruksi.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D11.webp",
    "scheme": 11,
    "units": [
      "1. F.439050.001.02 — Menerapkan Ketentuan Keselamatan dan Kesehatan Kerja serta Lingkungan dalam Pengoperasian Dump Truck",
      "2. F.439050.002.02 — Melakukan Komunikasi dan Kerjasama di Tempat Kerja",
      "3. F.439050.003.02 — Melakukan Pemeliharaan Harian Dump Truck",
      "4. F.439050.004.02 — Melakukan Persiapan Pengoperasian Dump truck",
      "5. F.439050.005.02 — Mengoperasikan Dump Truck Sesuai dengan Prosedur",
      "6. F.439050.006.02 — Melakukan Pemeliharaan setelah Selesai Pengoperasian Dump Truck"
    ],
    "unitCount": 6,
    "domain": "Alat Berat",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 141,
    "cat": "Certification",
    "name": "Operator Pemula Backhoe Loader",
    "scope": "Pengoperasian attachment loader dan backhoe, pemeliharaan serta mobilisasi unit.",
    "benefits": [
      "Pengoperasian attachment loader dan backhoe, pemeliharaan serta mobilisasi unit.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D12.webp",
    "scheme": 12,
    "units": [
      "1. MEK.PW12.211.00 — Menerapkan Ketentuan Keselamatan dan Kesehatan Kerja dan Lingkungan Hidup di tempat kerja",
      "2. MEK.PW12.212.00 — Melakukan Komunikasi dan Kerjasama di Tempat Kerja",
      "3. MEK.PW22.211.00 — Melakukan Pemeliharaan Harian Backhoe Loader Sebelum Operasi",
      "4. MEK.PW22.212.00 — Mengoperasikan Attachment Loader Pada Unit Backhoe Loader",
      "5. MEK.PW22.213.00 — Mengoperasikan Attachment Backhoe Pada Unit Backhoe Loader",
      "6. MEK.PW22.214.00 — Menaikkan dan Menurunkan Unit Backhoe Loader ke/dari atas Truck Trailer",
      "7. MEK.PW22.215.00 — Melaksanakan Pemeliharaan Harian Backhoe Loader Setelah Operasi"
    ],
    "unitCount": 7,
    "domain": "Alat Berat",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 142,
    "cat": "Certification",
    "name": "Operator Pemula Wheel Excavator Yunior",
    "scope": "Pengoperasian wheel excavator untuk penggalian, saluran, pemindahan material dan tanggul.",
    "benefits": [
      "Pengoperasian wheel excavator untuk penggalian, saluran, pemindahan material dan tanggul.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D13.webp",
    "scheme": 13,
    "units": [
      "1. MEK.PW12.221.00 — Menerapkan Ketentuan Keselamatan dan Kesehatan Kerja dan Lingkungan Hidup di Tempat Kerja",
      "2. MEK.PW12.222.00 — Melakukan Komunikasi dan Kerjasama di Tempat Kerja",
      "3. MEK.PW22.221.00 — Melakukan Pemeliharaan Harian Wheel Excavator",
      "4. MEK.PW22.222.00 — Mengoperasikan Wheel Excavator untuk Pekerjaan Pembuatan Saluran",
      "5. MEK.PW22.224.00 — Mengoperasikan Wheel Excavator untuk Pekerjaan Penggalian dan Pemindahan Material",
      "6. MEK.PW22.225.00 — Mengoperasikan Wheel Excavator untuk Pekerjaan Pembuatan Tanggul",
      "7. MEK.PW22.227.00 — Mengoperasikan Wheel Excavator untuk Pekerjaan Pindah Lokasi Kerja"
    ],
    "unitCount": 7,
    "domain": "Alat Berat",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 143,
    "cat": "Certification",
    "name": "Operator Scaffolding",
    "scope": "Pemasangan dan pembongkaran simple serta complex scaffold dengan penerapan K3.",
    "benefits": [
      "Pemasangan dan pembongkaran simple serta complex scaffold dengan penerapan K3.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D14.webp",
    "scheme": 14,
    "units": [
      "1. F.43SCF00.008.3 — Melaksanakan Keselamatan dan Kesehatan Kerja (K3) Scaffolding di Tempat Kerja",
      "2. F.43SCF00.009.3 — Melaksanakan Komunikasi di Tempat Kerja",
      "3. F.43SCF00.010.3 — Melaksanakan Keselamatan dan Kesehatan Kerja (K3) Bekerja di Ketinggian pada Scaffolding",
      "4. F.43SCF00.012.3 — Mempersiapkan Lokasi Penempatan Scaffolding",
      "5. F.43SCF00.013.3 — Memasang Simple Scaffold",
      "6. F.43SCF00.014.3 — Memasang Complex Scaffold",
      "7. F.43SCF00.015.2 — Membongkar Scaffolding di Tempat Kerja"
    ],
    "unitCount": 7,
    "domain": "Scaffolding",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 144,
    "cat": "Certification",
    "name": "Operator Pemula Gondola Pada Bangunan Gedung",
    "scope": "Pemeriksaan dan pengoperasian gondola untuk pekerjaan pada bangunan gedung.",
    "benefits": [
      "Pemeriksaan dan pengoperasian gondola untuk pekerjaan pada bangunan gedung.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D15.webp",
    "scheme": 15,
    "units": [
      "1. SPL.IG16.221.01 — Menerapkan Keselamatan dan Kesehatan Kerja (K3) Selama Mengoperasikan Gondola",
      "2. SPL.IG16.222.01 — Menerapkan Komunikasi yang Efektif di Tempat Kerja",
      "3. SPL.IG16.223.01 — Menerapkan Kerjasama di Tempat Kerja",
      "4. SPL.IG26.221.01 — Mengidentifikasi Spesifikasi Teknik Gondola",
      "5. SPL.IG26.222.01 — Melaksanakan Pemeriksaan Gondola sebelum Dioperasikan Sesuai Petunjuk Pengoperasian",
      "6. SPL.IG26.223.01 — Melakukan Gerakan Dasar Pengoperasian Gondola",
      "7. SPL.IG26.224.01 — Melaksanakan Tahapan Operasional Gondola"
    ],
    "unitCount": 7,
    "domain": "Gondola",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  },
  {
    "id": 145,
    "cat": "Certification",
    "name": "Operator Pemula Slinging and Rigging",
    "scope": "Pengikatan, pemanduan, pengendalian dan pemindahan beban menggunakan pesawat angkat.",
    "benefits": [
      "Pengikatan, pemanduan, pengendalian dan pemindahan beban menggunakan pesawat angkat.",
      "Mendukung pembuktian kompetensi sesuai unit skema melalui proses asesmen."
    ],
    "basis": "Informasi biaya dan jadwal melalui LSP.",
    "image": "D16.webp",
    "scheme": 16,
    "units": [
      "1. M.74OPA00.055.1 — Melakukan Pemasangan dan/atau Perakitan",
      "2. M.74OPA00.056.1 — Melakukan Pembongkaran Pesawat Angkat",
      "3. M.74OPA00.058.1 — Mempersiapkan Operasi Pemindahan Beban",
      "4. M.74OPA00.059.1 — Melaksanakan Operasi Pemindahan Beban",
      "5. M.74OPA00.062.3 — Mempersiapkan Pengikatan Beban",
      "6. M.74OPA00.063.3 — Memandu Operasi Pesawat Angkat",
      "7. M.74OPA00.064.3 — Mengendalikan Beban",
      "8. M.74OPA00.061.3 — Membuat Laporan Operasi Pemindahan Beban"
    ],
    "unitCount": 8,
    "domain": "Slinging dan Rigging",
    "provider": "Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara"
  }
];

