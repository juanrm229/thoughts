import type { Bank } from './types';

const N1 = 'akuntansi-sebelum-tulisan';
const N2 = 'lahirnya-pembukuan-berpasangan';
const N3 = 'akuntansi-dan-kapitalisme';
const N4 = 'krisis-dan-lahirnya-standar';
const N5 = 'sejarah-akuntansi-indonesia';

export const level0: Bank = {
  slug: 'level-0',
  moduleId: 'akt-0',
  intro: 'Sejarah sebagai fondasi: dari token tanah liat, pembukuan berpasangan, korporasi dan pabrik, krisis yang melahirkan standar, sampai perjalanan akuntansi Indonesia.',
  questions: [
    {
      id: 'l0-01', kind: 'pg', level: 1, note: N1,
      q: 'Menurut teori Denise Schmandt-Besserat, apa yang menjadi cikal bakal tulisan di Mesopotamia?',
      options: ['Puisi epik yang dipahat di batu', 'Token tanah liat untuk mencatat komoditas', 'Peta perbintangan para pendeta', 'Hukum yang dipahat di prasasti'],
      answer: 1,
      explain: 'Token berbentuk kerucut, bola, dan silinder mewakili komoditas. Token disegel dalam amplop tanah liat (bulla) dan dicapkan di permukaannya; lama-lama cap di permukaan dianggap cukup, lalu lahir lempeng bertanda, awal tulisan. Karena itu ada yang berpendapat **akuntansi lebih tua dari tulisan**.',
    },
    {
      id: 'l0-02', kind: 'pg', level: 1, note: N1,
      q: 'Fungsi akuntansi apa yang paling jelas diwakili oleh **bulla** (amplop tanah liat berisi token)?',
      options: ['Menghitung laba', 'Verifikasi: catatan tidak bisa diubah tanpa ketahuan', 'Menghitung pajak', 'Mengalokasikan biaya bersama'],
      answer: 1,
      explain: 'Isi bulla tidak bisa diubah tanpa memecahkan amplopnya, dan cap di luar memberi tahu isinya. Ini fungsi akuntansi tertua: membuat catatan yang **dapat dipercaya dan diperiksa** pihak lain.',
    },
    {
      id: 'l0-03', kind: 'pg', level: 2, note: N1,
      q: 'Kode Hammurabi mewajibkan agen dagang memberi dan meminta tanda terima bersegel. Dalam akuntansi modern, ketentuan ini paling mirip dengan konsep...',
      options: ['Dokumen sumber sebagai bukti transaksi', 'Penyusutan aset tetap', 'Laporan arus kas', 'Konsolidasi'],
      answer: 0,
      explain: 'Uang yang diserahkan tanpa tanda terima tidak dapat diklaim. Itulah cikal bakal **dokumen sumber**: setiap jurnal harus didukung bukti.',
    },
    {
      id: 'l0-04', kind: 'pg', level: 1, note: N1,
      q: 'Kata "audit" berasal dari bahasa Latin *audire*. Apa artinya dan kenapa?',
      options: ['Menghitung, karena auditor menghitung ulang', 'Mendengar, karena laporan dulu dibacakan di hadapan pemeriksa', 'Memeriksa, karena auditor memeriksa gudang', 'Menyetujui, karena auditor memberi persetujuan'],
      answer: 1,
      explain: 'Dulu pertanggungjawaban keuangan **dibacakan** dengan lantang dan pemeriksa "mendengarkannya".',
    },
    {
      id: 'l0-05', kind: 'pg', level: 1, note: N2,
      q: 'Pernyataan yang **benar** tentang Luca Pacioli adalah...',
      options: ['Ia menemukan pembukuan berpasangan pada 1494', 'Ia orang pertama yang menuliskan dan mencetak metode pembukuan berpasangan secara sistematis', 'Ia memperkenalkan angka Hindu-Arab ke Eropa', 'Ia mendirikan bank pertama di Venesia'],
      answer: 1,
      explain: 'Pembukuan berpasangan sudah dipraktikkan pedagang Italia sejak akhir abad ke-13 (misalnya buku Farolfi 1299–1300). Pacioli menuliskannya dalam *Summa* (1494) sehingga menyebar. Angka Hindu-Arab dipopulerkan **Fibonacci** (1202).',
    },
    {
      id: 'l0-06', kind: 'pg', level: 2, note: N2,
      q: 'Kenapa angka Romawi menghambat pembukuan berpasangan?',
      options: ['Tidak bisa menulis angka besar', 'Tidak punya nilai tempat dan nol, sehingga sulit menjumlah langsung di atas kertas', 'Hanya dipakai gereja', 'Dilarang oleh pedagang Venesia'],
      answer: 1,
      explain: 'Tanpa nilai tempat dan nol, orang berhitung dengan abakus lalu mencatat hasilnya. Angka Hindu-Arab memungkinkan penjumlahan langsung di buku, syarat praktis untuk menyeimbangkan debit dan kredit.',
    },
    {
      id: 'l0-07', kind: 'pg', level: 1, note: N2,
      q: 'Dalam sistem Venesia yang dijelaskan Pacioli, buku tempat transaksi dirumuskan sebagai debit dan kredit secara kronologis disebut...',
      options: ['Memoriale', 'Giornale', 'Quaderno', 'Inventario'],
      answer: 1,
      explain: '**Memoriale** = catatan kasar; **Giornale** = jurnal (debit dan kredit); **Quaderno** = buku besar (satu akun per halaman). Semuanya diawali inventarisasi harta dan utang.',
    },
    {
      id: 'l0-08', kind: 'kasus', level: 3, note: N2,
      q: 'Seorang pedagang kopi di pasar hanya mencatat uang masuk dan keluar di satu buku (pembukuan tunggal). Jelaskan dua hal yang **tidak bisa** ia ketahui dengan andal, dan bagaimana pembukuan berpasangan mengatasinya.',
      model: `1. **Kesalahan pencatatan** tidak terdeteksi, karena tidak ada mekanisme keseimbangan. Pembukuan berpasangan mencatat setiap transaksi di dua sisi sehingga total debit harus sama dengan kredit; selisih menandakan kesalahan (cikal bakal neraca saldo).
2. **Laba dan kekayaan bersih**: buku kas tidak menunjukkan piutang, utang, persediaan, atau peralatan, sehingga kas bertambah belum tentu untung. Pembukuan berpasangan memiliki akun aset, utang, modal, pendapatan, dan beban, sehingga laba dan modal dapat diukur sistematis dan usaha terpisah dari pribadi pemilik.`,
      rubric: ['Menyebut deteksi kesalahan melalui keseimbangan debit dan kredit', 'Menyebut pengukuran laba dan modal (bukan hanya kas)', 'Menyebut pemisahan usaha dan pribadi'],
      explain: 'Lihat juga tesis Sombart tentang hubungan pembukuan berpasangan dan kapitalisme, yang masih diperdebatkan sejarawan.',
    },
    {
      id: 'l0-09', kind: 'pg', level: 1, note: N3,
      q: 'Kenapa VOC (1602) penting dalam sejarah pelaporan keuangan?',
      options: ['VOC menemukan audit independen', 'VOC termasuk perusahaan pertama dengan modal permanen dan saham yang diperdagangkan publik, sehingga muncul tuntutan pelaporan kepada pemegang saham', 'VOC menerbitkan standar akuntansi pertama', 'VOC menerapkan IFRS'],
      answer: 1,
      explain: 'Ribuan investor menitipkan uang kepada direksi yang tidak mereka kenal. VOC sendiri terkenal tertutup dan pembukuannya buruk, pelajaran awal tentang pentingnya transparansi.',
    },
    {
      id: 'l0-10', kind: 'pg', level: 2, note: N3,
      q: 'Perusahaan kereta api abad ke-19 memaksa akuntansi menjawab pertanyaan baru. Konsep apa yang lahir dari situ?',
      options: ['Pembukuan berpasangan', 'Penyusutan dan pemisahan belanja modal dari beban operasional', 'Pajak pertambahan nilai', 'Laporan keberlanjutan'],
      answer: 1,
      explain: 'Rel, lokomotif, dan stasiun berumur puluhan tahun. Biayanya harus dibebankan ke banyak periode (penyusutan), dan belanja modal dipisahkan dari beban operasi.',
    },
    {
      id: 'l0-11', kind: 'hitung', level: 2, note: N3,
      q: 'Formula DuPont: ROI = margin laba × perputaran aset. Sebuah pabrik memiliki penjualan Rp800 juta, laba Rp60 juta, dan total aset Rp500 juta. Berapa ROI-nya (dalam persen)?',
      answer: 12, unit: '%', tolerance: 0.05,
      explain: 'Margin = 60 ÷ 800 = 7,5%; perputaran aset = 800 ÷ 500 = 1,6 kali; ROI = 7,5% × 1,6 = **12%** (sama dengan 60 ÷ 500).',
    },
    {
      id: 'l0-12', kind: 'pg', level: 1, note: N4,
      q: 'Urutan badan penyusun standar akuntansi di Amerika Serikat dari yang tertua adalah...',
      options: ['FASB → APB → CAP', 'APB → CAP → FASB', 'CAP → APB → FASB', 'SEC → FASB → APB'],
      answer: 2,
      explain: 'CAP (1939–1959) → APB (1959–1973) → FASB (1973–sekarang). SEC punya kewenangan hukum tetapi mendelegasikan penyusunan standar kepada badan swasta.',
    },
    {
      id: 'l0-13', kind: 'pg', level: 2, note: N4,
      q: 'Inti kecurangan WorldCom adalah...',
      options: ['Mengakui pendapatan fiktif dari pelanggan palsu', 'Mencatat beban sewa jaringan sebagai aset (belanja modal)', 'Menyembunyikan utang di entitas bertujuan khusus', 'Menjual persediaan kepada pihak berelasi'],
      answer: 1,
      explain: 'Beban operasional dipindah ke aset sehingga beban turun dan laba naik miliaran dolar. SPE di luar neraca adalah teknik **Enron**.',
    },
    {
      id: 'l0-14', kind: 'pg', level: 2, note: N4,
      q: 'Perubahan utama pencadangan kerugian kredit setelah krisis 2008 adalah peralihan dari...',
      options: ['Nilai wajar ke biaya historis', 'Model kerugian terjadi (incurred loss) ke kerugian kredit ekspektasian (expected credit loss)', 'Metode langsung ke metode tidak langsung', 'Basis kas ke basis akrual'],
      answer: 1,
      explain: 'Model lama dinilai "too little, too late". IFRS 9 (PSAK 71, kini PSAK 109) mewajibkan cadangan berdasarkan perkiraan sejak awal.',
    },
    {
      id: 'l0-15', kind: 'pg', level: 1, note: N5,
      q: 'Standar akuntansi nasional pertama Indonesia, Prinsip Akuntansi Indonesia (PAI) 1973, disusun terutama untuk...',
      options: ['Mengganti ICW kolonial', 'Menyongsong diaktifkannya kembali pasar modal', 'Memenuhi syarat IMF', 'Mengatur koperasi'],
      answer: 1,
      explain: 'Bursa Efek Jakarta dibuka kembali tahun 1977; perusahaan yang go public memerlukan standar laporan keuangan yang jelas.',
    },
    {
      id: 'l0-16', kind: 'pg', level: 2, note: N5,
      q: 'Dengan logika penomoran PSAK sejak 2024, PSAK yang setara IAS 16 (aset tetap) adalah...',
      options: ['PSAK 16', 'PSAK 116', 'PSAK 216', 'PSAK 416'],
      answer: 2,
      explain: 'PSAK 1xx = IFRS xx, PSAK 2xx = IAS xx, PSAK 4xx = syariah. Jadi IAS 16 = **PSAK 216**, sedangkan PSAK 116 = IFRS 16 (sewa).',
    },
    {
      id: 'l0-17', kind: 'kasus', level: 3, note: N5,
      q: 'Kasus laporan keuangan Garuda Indonesia tahun buku 2018 sering dipakai untuk mengajar pengakuan pendapatan. Jelaskan masalahnya dan prinsip akuntansi yang dilanggar.',
      model: `Garuda mengakui **pendapatan dari kerja sama dengan Mahata** yang kasnya belum diterima dan masih bersyarat, sehingga melaporkan laba padahal semestinya rugi. Prinsip yang dilanggar: pendapatan baru boleh diakui ketika entitas **telah memenuhi kewajiban pelaksanaan** dan berhak atas imbalan yang kemungkinan besar diterima (logika PSAK 72, kini PSAK 115), bukan saat kontrak ditandatangani. Setelah sorotan publik, OJK dan Kementerian Keuangan menjatuhkan sanksi kepada perusahaan dan auditornya, dan laporan **disajikan ulang**.`,
      rubric: ['Menyebut pendapatan diakui sebelum berhak atau sebelum kewajiban dipenuhi', 'Menyebut dampak: rugi menjadi laba', 'Menyebut sanksi regulator dan penyajian ulang'],
      explain: 'Kasus ini menunjukkan bahwa standar yang baik tetap memerlukan penerapan dan pengawasan yang baik.',
    },
    {
      id: 'l0-18', kind: 'pg', level: 1, note: N5,
      q: 'SAK yang sejak 2025 berlaku untuk entitas tanpa akuntabilitas publik, menggantikan SAK ETAP, adalah...',
      options: ['SAK EMKM', 'SAK Entitas Privat (SAK EP)', 'SAK Syariah', 'SAP'],
      answer: 1,
      explain: 'SAK EMKM untuk usaha mikro, kecil, dan menengah; SAP untuk pemerintah (disusun KSAP); SAK EP menggantikan SAK ETAP mulai 2025.',
    },
  ],
};
