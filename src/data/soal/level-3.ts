import type { Bank } from './types';

export const level3: Bank = {
  slug: 'level-3',
  moduleId: 'akt-3',
  intro: 'Akuntansi biaya dan manajemen, perpajakan Indonesia, pengendalian, audit, fraud, etika, serta sistem informasi akuntansi. Bentuk soalnya mendekati ujian mata kuliah dan modul awal ujian profesi.',
  questions: [
    // Bagian A: biaya dan manajemen
    {
      id: 'l3-01', kind: 'hitung', level: 2, part: 'a', note: 'konsep-biaya-dan-hpp-manufaktur',
      q: 'Data roastery (Rp juta): bahan baku awal 20, pembelian 150, bahan baku akhir 30; tenaga kerja langsung 90; BOP 70; BDP awal 25, BDP akhir 35; barang jadi awal 40, barang jadi akhir 50. Berapa **harga pokok penjualan**?',
      answer: 280, unit: 'Rp juta', tolerance: 0,
      explain: 'Bahan dipakai = 140; biaya produksi = 140 + 90 + 70 = 300; harga pokok produksi = 300 + 25 − 35 = 290; HPP = 290 + 40 − 50 = **280**.',
    },
    {
      id: 'l3-02', kind: 'hitung', level: 2, part: 'a', note: 'biaya-pesanan',
      q: 'Tarif BOP ditentukan di muka: estimasi BOP Rp600 juta ÷ 20.000 jam mesin. Aktual: 21.000 jam mesin dan BOP Rp640 juta. Berapa BOP yang kurang dibebankan (underapplied)? (Rp juta)',
      answer: 10, unit: 'Rp juta', tolerance: 0,
      explain: 'Tarif Rp30.000 per jam × 21.000 = 630 dibebankan; aktual 640 → kurang dibebankan **10**, biasanya ditambahkan ke HPP jika tidak material.',
    },
    {
      id: 'l3-03', kind: 'hitung', level: 2, part: 'a', note: 'biaya-proses',
      q: 'Metode rata-rata tertimbang: 9.000 unit selesai dan ditransfer; BDP akhir 2.000 unit dengan tingkat penyelesaian biaya konversi 40%. Berapa unit ekuivalen biaya konversi?',
      answer: 9800, unit: 'unit', tolerance: 0,
      explain: '9.000 + 2.000 × 40% = **9.800**.',
    },
    {
      id: 'l3-04', kind: 'hitung', level: 2, part: 'a', note: 'activity-based-costing',
      q: 'Kelompok biaya persiapan mesin (setup) Rp120 juta untuk 400 kali setup setahun. Kopi edisi terbatas memerlukan 30 kali setup. Berapa biaya setup yang dibebankan ke produk itu? (Rp juta)',
      answer: 9, unit: 'Rp juta', tolerance: 0,
      explain: 'Tarif aktivitas Rp300.000 per setup × 30 = **9**. Dengan tarif tunggal berbasis volume, produk kecil seperti ini cenderung dibebani terlalu rendah.',
    },
    {
      id: 'l3-05', kind: 'hitung', level: 2, part: 'a', note: 'analisis-biaya-volume-laba',
      q: 'Harga per cangkir Rp40.000, biaya variabel Rp16.000, biaya tetap kedai Rp360 juta per bulan. Berapa cangkir yang harus terjual untuk **laba Rp120 juta** per bulan?',
      answer: 20000, unit: 'cangkir', tolerance: 0,
      explain: 'Margin kontribusi Rp24.000. (360 + 120) juta ÷ 24.000 = **20.000** cangkir. Titik impasnya 15.000 cangkir.',
    },
    {
      id: 'l3-06', kind: 'hitung', level: 3, part: 'a', note: 'analisis-biaya-volume-laba',
      q: 'Lanjutan: pada penjualan 20.000 cangkir, berapa **tingkat leverage operasi** (DOL)?',
      answer: 4, unit: 'kali', tolerance: 0.01,
      explain: 'Margin kontribusi total 480 juta ÷ laba 120 juta = **4**: penjualan naik 10% → laba naik 40%. Margin keamanan (20.000 − 15.000) ÷ 20.000 = 25%.',
    },
    {
      id: 'l3-07', kind: 'hitung', level: 2, part: 'a', note: 'biaya-standar-dan-analisis-varians',
      q: 'Standar harga biji kopi Rp60.000/kg. Dibeli dan dipakai 5.200 kg seharga Rp61.000/kg. Kuantitas standar untuk output aktual 5.000 kg. Berapa **varians kuantitas (efisiensi) bahan**? (Rp juta, tulis angka positif)',
      answer: 12, unit: 'Rp juta (tidak menguntungkan)', tolerance: 0,
      explain: 'Varians kuantitas = (5.200 − 5.000) × 60.000 = **12 juta tidak menguntungkan**. Varians harga = (61.000 − 60.000) × 5.200 = 5,2 juta tidak menguntungkan.',
    },
    {
      id: 'l3-08', kind: 'hitung', level: 2, part: 'a', note: 'biaya-relevan-dan-keputusan-jangka-pendek',
      q: 'Kapasitas menganggur. Hotel memesan 1.000 kemasan kopi seharga Rp25.000; biaya variabel Rp18.000 per kemasan; biaya setup khusus Rp2 juta; biaya tetap pabrik tidak berubah. Berapa tambahan laba jika pesanan diterima? (Rp juta)',
      answer: 5, unit: 'Rp juta', tolerance: 0,
      explain: '(25.000 − 18.000) × 1.000 − 2.000.000 = **5 juta**. Biaya tetap yang tidak berubah tidak relevan.',
    },
    {
      id: 'l3-09', kind: 'pg', level: 1, part: 'a', note: 'biaya-relevan-dan-keputusan-jangka-pendek',
      q: 'Dalam keputusan mengganti mesin lama, **nilai buku mesin lama** adalah...',
      options: ['Biaya relevan karena masih tercatat', 'Biaya tertanam (sunk cost) yang tidak relevan', 'Biaya peluang', 'Biaya diferensial'],
      answer: 1,
      explain: 'Biaya yang sudah terjadi tidak berubah apa pun keputusannya. Yang relevan: nilai jual mesin lama, biaya mesin baru, dan perbedaan biaya operasi ke depan (serta dampak pajaknya).',
    },
    {
      id: 'l3-10', kind: 'pg', level: 2, part: 'a', note: 'produk-rusak-pengerjaan-ulang-dan-biaya-mutu',
      q: 'Produk rusak **abnormal** (melebihi batas yang wajar dalam proses efisien) dicatat sebagai...',
      options: ['Bagian dari harga pokok produk baik', 'Kerugian periode', 'Aset', 'Pengurang pendapatan'],
      answer: 1,
      explain: 'Kerusakan normal melekat pada produk baik; kerusakan abnormal adalah inefisiensi yang dibebankan sebagai **kerugian periode**.',
    },
    {
      id: 'l3-11', kind: 'hitung', level: 2, part: 'a', note: 'penganggaran',
      q: 'Anggaran penjualan 10.000 kemasan; persediaan barang jadi akhir yang diinginkan 1.500; persediaan awal 1.200. Berapa anggaran produksi?',
      answer: 10300, unit: 'kemasan', tolerance: 0,
      explain: '10.000 + 1.500 − 1.200 = **10.300**.',
    },
    // Bagian B: perpajakan
    {
      id: 'l3-12', kind: 'hitung', level: 2, part: 'b', note: 'ppn-dan-faktur-pajak',
      q: 'PT KSN menjual biji kopi sangrai (barang bukan mewah) seharga Rp100 juta. Dengan tarif PPN 12% dan DPP nilai lain 11/12, berapa PPN keluaran? (Rp juta)',
      answer: 11, unit: 'Rp juta', tolerance: 0,
      explain: '12% × 11/12 × 100 = **11**, beban efektif tetap 11%.',
    },
    {
      id: 'l3-13', kind: 'hitung', level: 2, part: 'b', note: 'ppn-dan-faktur-pajak',
      q: 'Dalam satu masa pajak, PPN keluaran Rp27,5 juta dan PPN masukan yang dapat dikreditkan Rp18 juta. Berapa PPN kurang bayar? (Rp juta)',
      answer: 9.5, unit: 'Rp juta', tolerance: 0,
      explain: '27,5 − 18 = **9,5** disetor sebelum SPT Masa PPN dilaporkan.',
    },
    {
      id: 'l3-14', kind: 'hitung', level: 3, part: 'b', note: 'pph-badan-dan-rekonsiliasi-fiskal',
      q: 'Laba komersial Rp2.000 juta. Koreksi: sumbangan yang tidak dapat dikurangkan Rp50 juta; biaya jamuan tanpa daftar nominatif Rp30 juta; bunga deposito yang sudah dikenai PPh final Rp30 juta; penyusutan fiskal Rp40 juta lebih besar dari komersial. Berapa penghasilan kena pajak? (Rp juta)',
      answer: 2010, unit: 'Rp juta', tolerance: 0,
      explain: 'Koreksi positif 80, koreksi negatif 70 (bunga final dikeluarkan, penyusutan fiskal lebih besar) → 2.000 + 80 − 70 = **2.010**.',
    },
    {
      id: 'l3-15', kind: 'hitung', level: 3, part: 'b', note: 'pph-badan-dan-rekonsiliasi-fiskal',
      q: 'Wajib pajak badan dengan peredaran bruto Rp12 miliar dan PKP Rp1.500 juta memakai fasilitas Pasal 31E. Berapa PPh badan terutang? (Rp juta)',
      answer: 264, unit: 'Rp juta', tolerance: 0,
      explain: 'PKP fasilitas = 4,8 ÷ 12 × 1.500 = 600 × 11% = 66; sisa 900 × 22% = 198; total **264**.',
    },
    {
      id: 'l3-16', kind: 'hitung', level: 2, part: 'b', note: 'pemotongan-pph-dan-pph-final-umkm',
      q: 'Seorang pemilik kedai (orang pribadi) memakai PPh final UMKM 0,5% dengan omzet setahun Rp700 juta. Berapa PPh final setahun? (Rp juta)',
      answer: 1, unit: 'Rp juta', tolerance: 0,
      explain: 'Omzet sampai Rp500 juta tidak dikenai pajak bagi orang pribadi. 0,5% × 200 juta = **1 juta**.',
    },
    {
      id: 'l3-17', kind: 'hitung', level: 2, part: 'b', note: 'pemotongan-pph-dan-pph-final-umkm',
      q: 'PT KSN menyewa forklift dari perusahaan rental senilai Rp50 juta (di luar PPN). Berapa PPh 23 yang dipotong? (Rp juta)',
      answer: 1, unit: 'Rp juta', tolerance: 0,
      explain: 'PPh 23 atas sewa harta selain tanah dan bangunan 2% × 50 = **1**.',
    },
    {
      id: 'l3-18', kind: 'pg', level: 2, part: 'b', note: 'pemotongan-pph-dan-pph-final-umkm',
      q: 'PT KSN menyewa ruko untuk kedai dari pemilik badan usaha. Pemotongan pajaknya adalah...',
      options: ['PPh 23 sebesar 2%', 'PPh Pasal 4 ayat (2) final 10%', 'PPh 21', 'Tidak ada pemotongan'],
      answer: 1,
      explain: 'Sewa tanah dan/atau bangunan dikenai **PPh final Pasal 4 ayat (2)** 10% dari nilai bruto sewa.',
    },
    {
      id: 'l3-19', kind: 'hitung', level: 2, part: 'b', note: 'pbb-bphtb-bea-meterai-dan-pajak-daerah',
      q: 'PT KSN membeli tanah dan bangunan dengan NPOP Rp1.000 juta. Dengan tarif BPHTB 5% dan NPOPTKP Rp80 juta, berapa BPHTB? (Rp juta)',
      answer: 46, unit: 'Rp juta', tolerance: 0,
      explain: '5% × (1.000 − 80) = **46**. NPOPTKP dan tarif ditetapkan perda masing-masing.',
    },
    {
      id: 'l3-20', kind: 'pg', level: 2, part: 'b', note: 'pemeriksaan-keberatan-dan-sengketa-pajak',
      q: 'Keberatan PT KSN atas SKPKB ditolak Direktur Jenderal Pajak. Upaya hukum berikutnya adalah...',
      options: ['Mengajukan keberatan ulang', 'Banding ke Pengadilan Pajak', 'Gugatan ke pengadilan negeri', 'Langsung peninjauan kembali ke Mahkamah Agung'],
      answer: 1,
      explain: 'Urutan umum: keberatan → **banding** ke Pengadilan Pajak → peninjauan kembali ke Mahkamah Agung.',
    },
    {
      id: 'l3-21', kind: 'pg', level: 2, part: 'b', note: 'transfer-pricing-dan-pajak-internasional',
      q: 'Prinsip utama dalam transfer pricing antarperusahaan dalam satu grup adalah...',
      options: ['Harga ditetapkan serendah mungkin untuk menghemat pajak', 'Prinsip kewajaran dan kelaziman usaha (arm’s length)', 'Harga sama dengan biaya produksi', 'Harga ditetapkan oleh otoritas pajak negara tujuan'],
      answer: 1,
      explain: 'Transaksi dengan pihak afiliasi harus diberi harga seperti antara pihak independen dalam kondisi sebanding, didukung dokumentasi transfer pricing.',
    },
    // Bagian C: pengendalian, audit, fraud, etika
    {
      id: 'l3-22', kind: 'pg', level: 1, part: 'c', note: 'pengendalian-internal-dan-coso',
      q: 'Lima komponen pengendalian internal menurut COSO adalah...',
      options: [
        'Lingkungan pengendalian, penilaian risiko, aktivitas pengendalian, informasi dan komunikasi, pemantauan',
        'Perencanaan, pelaksanaan, pelaporan, tindak lanjut, evaluasi',
        'Otorisasi, pencatatan, penyimpanan, rekonsiliasi, audit',
        'Strategi, operasi, pelaporan, kepatuhan, tata kelola',
      ],
      answer: 0,
      explain: 'Komponen COSO 2013 dijabarkan lagi menjadi 17 prinsip.',
    },
    {
      id: 'l3-23', kind: 'pg', level: 2, part: 'c', note: 'audit-siklus-pengeluaran-dan-persediaan',
      q: 'Prosedur yang paling tepat untuk menguji asersi **kelengkapan** utang usaha adalah...',
      options: ['Konfirmasi saldo kepada pemasok terbesar di buku besar pembantu', 'Pencarian liabilitas yang tidak tercatat: memeriksa pembayaran dan faktur setelah tanggal neraca', 'Menghitung ulang saldo utang', 'Memeriksa otorisasi pesanan pembelian'],
      answer: 1,
      explain: 'Risiko utama utang adalah **kurang saji**. Menelusuri dari pembayaran dan dokumen setelah tanggal neraca ke catatan menemukan utang yang belum dicatat. Konfirmasi atas saldo tercatat lebih menguji keberadaan.',
    },
    {
      id: 'l3-24', kind: 'pg', level: 2, part: 'c', note: 'audit-proses-bukti-dan-opini',
      q: 'Jika risiko salah saji material yang dinilai auditor **tinggi**, maka...',
      options: ['Risiko deteksi yang dapat diterima juga tinggi, sehingga prosedur substantif dikurangi', 'Risiko deteksi yang dapat diterima rendah, sehingga prosedur substantif diperluas', 'Auditor wajib menolak penugasan', 'Materialitas dinaikkan'],
      answer: 1,
      explain: 'Risiko audit = risiko salah saji material × risiko deteksi. Untuk menjaga risiko audit tetap rendah, risiko deteksi harus diturunkan: lebih banyak, lebih tepat waktu, dan lebih andal.',
    },
    {
      id: 'l3-25', kind: 'hitung', level: 2, part: 'c', note: 'audit-proses-bukti-dan-opini',
      q: 'Laba sebelum pajak PT KSN Rp7.200 juta. Auditor menetapkan materialitas keseluruhan 5% dari laba sebelum pajak dan materialitas pelaksanaan 75% dari materialitas keseluruhan. Berapa materialitas pelaksanaan? (Rp juta)',
      answer: 270, unit: 'Rp juta', tolerance: 0,
      explain: 'Materialitas keseluruhan 360; materialitas pelaksanaan 75% × 360 = **270**.',
    },
    {
      id: 'l3-26', kind: 'hitung', level: 3, part: 'c', note: 'sampling-audit',
      q: 'Sampling unit moneter: populasi piutang Rp6.000 juta, salah saji yang dapat ditoleransi Rp300 juta, faktor keandalan 3,0 (tanpa salah saji yang diperkirakan). Berapa ukuran sampelnya?',
      answer: 60, unit: 'item', tolerance: 0,
      explain: 'Interval sampling = 300 ÷ 3,0 = 100 juta; ukuran sampel = 6.000 ÷ 100 = **60**.',
    },
    {
      id: 'l3-27', kind: 'pg', level: 2, part: 'c', note: 'penyelesaian-audit-dan-laporan-auditor',
      q: 'Auditor menemukan salah saji material pada persediaan yang tidak dikoreksi manajemen, tetapi dampaknya tidak pervasif. Opini yang tepat adalah...',
      options: ['Wajar tanpa modifikasian dengan paragraf penekanan', 'Wajar dengan pengecualian', 'Tidak wajar', 'Tidak menyatakan pendapat'],
      answer: 1,
      explain: 'Material tetapi tidak pervasif → **wajar dengan pengecualian**. Material dan pervasif → tidak wajar. Tidak memperoleh bukti yang cukup dan dampaknya pervasif → tidak menyatakan pendapat.',
    },
    {
      id: 'l3-28', kind: 'pg', level: 1, part: 'c', note: 'fraud-dan-akuntansi-forensik',
      q: 'Tiga unsur segitiga kecurangan (fraud triangle) adalah...',
      options: ['Tekanan, kesempatan, rasionalisasi', 'Niat, kemampuan, kerugian', 'Motif, bukti, saksi', 'Risiko, pengendalian, pemantauan'],
      answer: 0,
      explain: 'Rumusan Donald Cressey. Pengendalian internal terutama mempersempit **kesempatan**.',
    },
    {
      id: 'l3-29', kind: 'pg', level: 2, part: 'c', note: 'etika-profesi-akuntan',
      q: 'Partner audit memiliki saham PT KSN, klien auditnya. Ancaman etika yang paling utama adalah...',
      options: ['Ancaman telaah pribadi', 'Ancaman kepentingan pribadi', 'Ancaman advokasi', 'Ancaman intimidasi'],
      answer: 1,
      explain: 'Kepemilikan kepentingan keuangan langsung pada klien audit menimbulkan **ancaman kepentingan pribadi** yang sangat signifikan sehingga tidak dapat ditoleransi; saham harus dilepas atau partner keluar dari penugasan.',
    },
    {
      id: 'l3-30', kind: 'pg', level: 2, part: 'c', note: 'audit-ti-dan-analitik-data',
      q: 'Pengendalian yang termasuk **pengendalian umum TI** (bukan pengendalian aplikasi) adalah...',
      options: ['Validasi nomor faktur di layar input penjualan', 'Pengelolaan hak akses pengguna dan perubahan program', 'Pencocokan tiga arah otomatis (PO, penerimaan, faktur)', 'Batas kredit pelanggan di modul penjualan'],
      answer: 1,
      explain: 'Pengendalian umum (akses, perubahan program, operasi TI) menopang semua aplikasi. Jika lemah, auditor sulit mengandalkan pengendalian aplikasi otomatis.',
    },
    {
      id: 'l3-31', kind: 'kasus', level: 3, part: 'c', note: 'audit-siklus-pendapatan-dan-piutang',
      q: 'Penjualan PT KSN pada minggu terakhir Desember melonjak 40% dibandingkan rata-rata mingguan, dan banyak retur terjadi pada Januari. Kamu auditor. Risiko apa yang muncul dan prosedur apa yang kamu lakukan?',
      model: `**Risiko**: salah saji pendapatan karena **pisah batas** (pengiriman Januari dicatat Desember), penjualan fiktif, atau *channel stuffing* (distributor dipaksa menerima barang yang kemudian diretur), yang semuanya mendorong laba tahun berjalan; asersi terjadinya dan pisah batas.
**Prosedur**:
- Uji pisah batas: telusuri faktur akhir Desember dan awal Januari ke dokumen pengiriman dan tanda terima pelanggan.
- Analisis retur Januari–Februari dan bandingkan dengan penjualan Desember per pelanggan; periksa memo kredit.
- Konfirmasi piutang kepada pelanggan terkait, termasuk syarat pengembalian.
- Periksa kontrak dan syarat khusus (hak retur, konsinyasi, tagih-tahan).
- Analitik per pelanggan dan per hari; tanyakan target penjualan dan skema bonus manajemen.
- Jika retur diperkirakan, nilai apakah perlu liabilitas pengembalian dana dan penyesuaian pendapatan.`,
      rubric: ['Mengidentifikasi risiko pisah batas atau penjualan fiktif dan channel stuffing', 'Uji pisah batas ke dokumen pengiriman', 'Analisis retur setelah tanggal neraca dan memo kredit', 'Konfirmasi atau pemeriksaan syarat kontrak'],
      explain: 'Lonjakan menjelang tutup buku adalah tanda klasik risiko pengakuan pendapatan, yang menurut standar audit dianggap risiko kecurangan.',
    },
    // Bagian D: sistem informasi
    {
      id: 'l3-32', kind: 'pg', level: 2, part: 'd', note: 'basis-data-erd-dan-sql',
      q: 'Query SQL untuk menjumlahkan penjualan per pelanggan dari tabel `faktur(id, pelanggan_id, tanggal, total)` adalah...',
      options: [
        'SELECT pelanggan_id, total FROM faktur ORDER BY total',
        'SELECT pelanggan_id, SUM(total) FROM faktur GROUP BY pelanggan_id',
        'SELECT SUM(pelanggan_id) FROM faktur',
        'SELECT * FROM faktur WHERE total = SUM(total)',
      ],
      answer: 1,
      explain: '`GROUP BY` mengelompokkan baris per pelanggan, dan `SUM` menjumlahkan totalnya.',
    },
    {
      id: 'l3-33', kind: 'pg', level: 2, part: 'd', note: 'basis-data-erd-dan-sql',
      q: 'Satu pelanggan dapat memiliki banyak faktur. Dalam desain basis data relasional, kunci tamu (foreign key) diletakkan di...',
      options: ['Tabel pelanggan, berisi daftar id faktur', 'Tabel faktur, berisi id pelanggan', 'Tabel terpisah tanpa relasi', 'Kedua tabel sebagai teks bebas'],
      answer: 1,
      explain: 'Pada relasi satu-ke-banyak, kunci tamu ditempatkan di sisi "banyak": setiap faktur menyimpan `pelanggan_id`.',
    },
    {
      id: 'l3-34', kind: 'pg', level: 1, part: 'd', note: 'excel-untuk-akuntan',
      q: 'Fungsi Excel yang paling tepat untuk menjumlahkan penjualan dengan dua kriteria (misalnya cabang dan bulan) adalah...',
      options: ['SUM', 'SUMIFS', 'COUNTIF', 'VLOOKUP'],
      answer: 1,
      explain: '`SUMIFS(rentang_jumlah, rentang_kriteria1, kriteria1, rentang_kriteria2, kriteria2)`.',
    },
    {
      id: 'l3-35', kind: 'kasus', level: 3, part: 'd', note: 'sistem-informasi-akuntansi-dan-erp',
      q: 'Setelah implementasi ERP, satu staf pembelian di PT KSN ternyata memiliki hak akses untuk membuat pemasok baru, membuat pesanan pembelian, menyetujui faktur, dan merilis pembayaran. Jelaskan risikonya dan rancang perbaikannya.',
      model: `**Risiko**: tidak ada pemisahan tugas sehingga satu orang dapat membuat **pemasok fiktif**, memesan, menyetujui faktur, dan membayar dirinya sendiri tanpa terdeteksi; juga risiko kesalahan tanpa pemeriksa.
**Perbaikan**:
- Desain ulang **peran berbasis akses** (role-based access): data induk pemasok dipegang fungsi terpisah (misalnya akuntansi), pembuatan PO oleh pembelian, persetujuan faktur oleh akuntansi utang, rilis pembayaran oleh keuangan dengan otorisasi berjenjang.
- Matriks konflik pemisahan tugas dan tinjauan akses berkala.
- Pencocokan tiga arah otomatis dan batas persetujuan.
- Laporan pengecualian: pemasok baru, perubahan rekening bank pemasok, pembayaran tanpa PO.
- Telusuri transaksi masa lalu staf tersebut untuk memastikan tidak ada penyalahgunaan.`,
      rubric: ['Mengidentifikasi konflik pemisahan tugas dan risiko pemasok fiktif', 'Mengusulkan pemisahan peran dan otorisasi', 'Mengusulkan pemantauan atau laporan pengecualian', 'Menyarankan penelusuran transaksi lampau'],
      explain: 'ERP tidak otomatis aman; konfigurasi hak akses adalah pengendalian kunci.',
    },
    {
      id: 'l3-36', kind: 'pg', level: 1, part: 'b', note: 'dasar-perpajakan-indonesia',
      q: 'Sistem pemungutan pajak di mana wajib pajak menghitung, menyetor, dan melaporkan sendiri pajaknya disebut...',
      options: ['Official assessment', 'Self assessment', 'Withholding', 'Final assessment'],
      answer: 1,
      explain: 'PPh dan PPN di Indonesia memakai **self assessment**; withholding dipakai untuk pemotongan oleh pihak ketiga, dan official assessment misalnya PBB-P2.',
    },
  ],
};
