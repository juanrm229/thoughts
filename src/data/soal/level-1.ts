import type { Bank } from './types';

export const level1: Bank = {
  slug: 'level-1',
  moduleId: 'akt-1',
  intro: 'Setara ujian Pengantar Akuntansi 1 dan 2: persamaan akuntansi, debit-kredit, siklus perusahaan jasa dari jurnal sampai penutupan, pengendalian kas, dan siklus perusahaan dagang.',
  questions: [
    // Bagian A
    {
      id: 'l1-01', kind: 'pg', level: 1, part: 'a', note: 'persamaan-akuntansi',
      q: 'Pemilik menyetor uang tunai Rp50 juta sebagai modal awal usaha. Pengaruhnya terhadap persamaan akuntansi adalah...',
      options: ['Aset naik, liabilitas naik', 'Aset naik, ekuitas naik', 'Aset tetap, ekuitas naik', 'Liabilitas turun, ekuitas naik'],
      answer: 1,
      explain: 'Kas (aset) bertambah Rp50 juta dan modal pemilik (ekuitas) bertambah Rp50 juta. Persamaan tetap seimbang: **Aset = Liabilitas + Ekuitas**.',
    },
    {
      id: 'l1-02', kind: 'hitung', level: 1, part: 'a', note: 'persamaan-akuntansi',
      q: 'Total aset Rana Studio Rp120 juta dan total liabilitas Rp45 juta. Berapa ekuitasnya? (Rp juta)',
      answer: 75, unit: 'Rp juta', tolerance: 0,
      explain: 'Ekuitas = Aset − Liabilitas = 120 − 45 = **75**.',
    },
    {
      id: 'l1-03', kind: 'hitung', level: 2, part: 'a', note: 'persamaan-akuntansi',
      q: 'Ekuitas awal tahun Rp80 juta dan akhir tahun Rp95 juta. Selama tahun itu pemilik menambah setoran Rp10 juta dan mengambil prive Rp6 juta. Berapa laba bersih tahun itu? (Rp juta)',
      answer: 11, unit: 'Rp juta', tolerance: 0,
      explain: 'Ekuitas akhir = awal + setoran + laba − prive → 95 = 80 + 10 + laba − 6 → laba = **11**.',
    },
    {
      id: 'l1-04', kind: 'pg', level: 1, part: 'a', note: 'debit-dan-kredit',
      q: 'Akun mana yang bersaldo normal **kredit**?',
      options: ['Prive', 'Sewa dibayar di muka', 'Pendapatan diterima di muka', 'Piutang usaha'],
      answer: 2,
      explain: 'Pendapatan diterima di muka adalah **liabilitas** (kewajiban memberi jasa), bersaldo normal kredit. Prive, sewa dibayar di muka (aset), dan piutang bersaldo normal debit.',
    },
    {
      id: 'l1-05', kind: 'pg', level: 1, part: 'a', note: 'debit-dan-kredit',
      q: 'Kelompok akun yang **bertambah di sisi debit** adalah...',
      options: ['Aset, beban, dan prive', 'Aset, liabilitas, dan beban', 'Liabilitas, ekuitas, dan pendapatan', 'Aset, pendapatan, dan prive'],
      answer: 0,
      explain: 'Aset, beban, dan prive bertambah di debit. Liabilitas, ekuitas (modal), dan pendapatan bertambah di kredit.',
    },
    {
      id: 'l1-06', kind: 'pg', level: 2, part: 'a', note: 'asumsi-dan-prinsip-akuntansi',
      q: 'Pemilik membayar tagihan listrik rumahnya dengan uang kas usaha. Konsep apa yang mengharuskan transaksi ini dicatat sebagai **prive**, bukan beban usaha?',
      options: ['Kelangsungan usaha', 'Entitas ekonomi (pemisahan usaha dan pemilik)', 'Periode akuntansi', 'Unit moneter'],
      answer: 1,
      explain: 'Konsep **entitas ekonomi**: usaha dipisahkan dari pribadi pemilik. Pengeluaran pribadi bukan beban usaha, melainkan pengambilan pemilik.',
    },
    {
      id: 'l1-07', kind: 'pg', level: 2, part: 'a', note: 'asumsi-dan-prinsip-akuntansi',
      q: 'Tanah dibeli Rp500 juta tiga tahun lalu; harga pasarnya kini Rp800 juta. Dengan model biaya, tanah disajikan sebesar...',
      options: ['Rp800 juta karena lebih relevan', 'Rp500 juta (biaya historis)', 'Rp650 juta (rata-rata)', 'Rp500 juta dikurangi penyusutan'],
      answer: 1,
      explain: 'Dengan model biaya, tanah dicatat sebesar **biaya perolehan** dan **tidak disusutkan** karena umurnya tidak terbatas.',
    },
    {
      id: 'l1-08', kind: 'pg', level: 1, part: 'a', note: 'bentuk-usaha-dan-standar',
      q: 'Dalam bentuk usaha berikut, pemilik yang tanggung jawabnya **terbatas** pada modal yang disetor adalah...',
      options: ['Pemilik usaha perseorangan', 'Sekutu firma', 'Sekutu komplementer CV', 'Pemegang saham PT'],
      answer: 3,
      explain: 'PT adalah badan hukum sehingga harta perusahaan terpisah dari harta pemegang saham. Pemilik perseorangan, sekutu firma, dan sekutu komplementer CV bertanggung jawab sampai harta pribadi.',
    },
    {
      id: 'l1-09', kind: 'pg', level: 1, part: 'a', note: 'bagan-akun',
      q: 'Dalam bagan akun dengan kode awal 1 = aset, 2 = liabilitas, 3 = ekuitas, 4 = pendapatan, 5 = beban, akun **Sewa Dibayar di Muka** diberi kode awal...',
      options: ['1', '2', '4', '5'],
      answer: 0,
      explain: 'Sewa dibayar di muka adalah **aset**: hak menempati ruang di masa depan yang sudah dibayar.',
    },
    // Bagian B
    {
      id: 'l1-10', kind: 'pg', level: 1, part: 'b', note: 'siklus-akuntansi',
      q: 'Urutan siklus akuntansi yang benar adalah...',
      options: [
        'Jurnal → neraca saldo → posting → penyesuaian → laporan',
        'Transaksi dan dokumen → jurnal → posting ke buku besar → neraca saldo → penyesuaian → laporan keuangan → jurnal penutup',
        'Transaksi → laporan keuangan → jurnal → buku besar',
        'Buku besar → jurnal → neraca saldo → laporan → penyesuaian',
      ],
      answer: 1,
      explain: 'Dokumen sumber dianalisis dan dijurnal, diposting ke buku besar, diringkas dalam neraca saldo, disesuaikan, dilaporkan, lalu akun nominal ditutup.',
    },
    {
      id: 'l1-11', kind: 'pg', level: 1, part: 'b', note: 'jurnal-umum',
      q: 'Rana Studio menyelesaikan sesi foto pernikahan senilai Rp8 juta; klien akan membayar bulan depan. Jurnalnya...',
      options: ['Kas D / Pendapatan jasa K', 'Piutang usaha D / Pendapatan jasa K', 'Pendapatan jasa D / Piutang usaha K', 'Piutang usaha D / Pendapatan diterima di muka K'],
      answer: 1,
      explain: 'Jasa sudah diberikan sehingga pendapatan diakui (basis akrual), dan hak menagih dicatat sebagai **piutang usaha**.',
    },
    {
      id: 'l1-12', kind: 'pg', level: 2, part: 'b', note: 'buku-besar-dan-neraca-saldo',
      q: 'Kesalahan mana yang **tidak** terdeteksi oleh neraca saldo yang seimbang?',
      options: ['Debit diposting Rp540.000 tetapi kredit Rp450.000', 'Satu transaksi sama sekali tidak dicatat', 'Saldo akun dijumlah salah di satu sisi', 'Kredit diposting dua kali'],
      answer: 1,
      explain: 'Transaksi yang tidak dicatat tidak memengaruhi keseimbangan debit dan kredit. Begitu juga salah akun dengan jumlah benar, atau jurnal dengan jumlah salah di kedua sisi.',
    },
    {
      id: 'l1-13', kind: 'hitung', level: 2, part: 'b', note: 'koreksi-kesalahan',
      q: 'Pembayaran Rp5.430.000 tercatat di buku besar sebagai Rp5.340.000 di salah satu sisi. Berapa selisih neraca saldo yang muncul? (Rp)',
      answer: 90000, unit: 'Rp', tolerance: 0,
      explain: 'Selisih = 5.430.000 − 5.340.000 = **90.000**. Selisih yang habis dibagi 9 adalah petunjuk khas **kesalahan transposisi** (dua digit tertukar).',
    },
    {
      id: 'l1-14', kind: 'pg', level: 2, part: 'b', note: 'koreksi-kesalahan',
      q: 'Pembelian peralatan Rp6 juta tunai keliru dijurnal Beban perlengkapan D / Kas K. Jurnal koreksinya adalah...',
      options: ['Peralatan D / Kas K Rp6 juta', 'Peralatan D / Beban perlengkapan K Rp6 juta', 'Beban perlengkapan D / Peralatan K Rp6 juta', 'Hapus jurnal lama dan tulis ulang'],
      answer: 1,
      explain: 'Kas sudah benar dikredit. Yang salah hanya akun debitnya, jadi pindahkan dari beban ke aset. Jurnal lama **tidak dihapus**, agar jejak audit terjaga.',
    },
    {
      id: 'l1-15', kind: 'hitung', level: 2, part: 'b', note: 'basis-akrual-dan-penyesuaian',
      q: 'Saldo awal perlengkapan Rp2.000.000, pembelian selama periode Rp3.500.000, dan hasil penghitungan fisik akhir periode Rp1.200.000. Berapa beban perlengkapan yang dicatat dalam jurnal penyesuaian? (Rp)',
      answer: 4300000, unit: 'Rp', tolerance: 0,
      explain: 'Tersedia = 2.000.000 + 3.500.000 = 5.500.000; terpakai = 5.500.000 − 1.200.000 = **4.300.000**. Jurnal: Beban perlengkapan D / Perlengkapan K.',
    },
    {
      id: 'l1-16', kind: 'hitung', level: 2, part: 'b', note: 'basis-akrual-dan-penyesuaian',
      q: 'Pada 1 Oktober dibayar sewa Rp24 juta untuk 12 bulan dan dicatat sebagai Sewa Dibayar di Muka. Berapa beban sewa dalam jurnal penyesuaian 31 Desember? (Rp juta)',
      answer: 6, unit: 'Rp juta', tolerance: 0,
      explain: 'Oktober–Desember = 3 bulan × (24 ÷ 12) = **6**. Sisa Sewa Dibayar di Muka 18 juta.',
    },
    {
      id: 'l1-17', kind: 'hitung', level: 2, part: 'b', note: 'ragam-penyesuaian',
      q: 'Kamera dibeli 1 Maret seharga Rp36 juta, nilai sisa Rp6 juta, umur manfaat 5 tahun, metode garis lurus. Berapa beban penyusutan tahun pertama (sampai 31 Desember)? (Rp juta)',
      answer: 5, unit: 'Rp juta', tolerance: 0,
      explain: 'Penyusutan setahun = (36 − 6) ÷ 5 = 6. Maret–Desember = 10 bulan → 6 × 10/12 = **5**.',
    },
    {
      id: 'l1-18', kind: 'hitung', level: 2, part: 'b', note: 'ragam-penyesuaian',
      q: 'Gaji asisten Rp7,5 juta per minggu kerja (Senin–Jumat), dibayar setiap Jumat. Tanggal 31 Desember jatuh pada hari Rabu. Berapa gaji terutang yang diakru? (Rp juta)',
      answer: 4.5, unit: 'Rp juta', tolerance: 0,
      explain: 'Gaji per hari = 7,5 ÷ 5 = 1,5. Senin–Rabu = 3 hari → **4,5**. Jurnal: Beban gaji D / Utang gaji K.',
    },
    {
      id: 'l1-19', kind: 'hitung', level: 2, part: 'b', note: 'ragam-penyesuaian',
      q: 'Pada 1 November klien membayar di muka Rp12 juta untuk jasa dokumentasi 6 bulan dan dicatat sebagai Pendapatan Diterima di Muka. Berapa pendapatan yang diakui dalam penyesuaian 31 Desember? (Rp juta)',
      answer: 4, unit: 'Rp juta', tolerance: 0,
      explain: 'November–Desember = 2 bulan × 2 = **4**. Jurnal: Pendapatan diterima di muka D / Pendapatan jasa K.',
    },
    {
      id: 'l1-20', kind: 'pg', level: 2, part: 'b', note: 'jurnal-pembalik',
      q: 'Jurnal penyesuaian mana yang **paling tepat** dibuatkan jurnal pembalik di awal periode berikutnya?',
      options: ['Beban penyusutan D / Akumulasi penyusutan K', 'Beban gaji D / Utang gaji K (gaji akrual)', 'Beban perlengkapan D / Perlengkapan K', 'Pendapatan diterima di muka D / Pendapatan K'],
      answer: 1,
      explain: 'Jurnal pembalik dipakai untuk **akrual** (dan penangguhan yang dicatat dengan pendekatan laba rugi), agar pembayaran berikutnya bisa dicatat rutin tanpa memisah porsi tahun lalu. Penyusutan tidak pernah dibalik.',
    },
    {
      id: 'l1-21', kind: 'pg', level: 1, part: 'b', note: 'jurnal-penutup',
      q: 'Akun berikut ditutup pada akhir periode, **kecuali**...',
      options: ['Pendapatan jasa', 'Beban sewa', 'Prive', 'Akumulasi penyusutan'],
      answer: 3,
      explain: 'Akumulasi penyusutan adalah akun riil (kontra aset) yang saldonya berlanjut. Pendapatan, beban, dan prive adalah akun sementara yang ditutup ke modal (melalui ikhtisar laba rugi).',
    },
    {
      id: 'l1-22', kind: 'hitung', level: 2, part: 'b', note: 'laporan-keuangan',
      q: 'Modal awal Rp200 juta, pendapatan Rp150 juta, total beban Rp112 juta, prive Rp10 juta, tidak ada setoran tambahan. Berapa modal akhir? (Rp juta)',
      answer: 228, unit: 'Rp juta', tolerance: 0,
      explain: 'Laba = 150 − 112 = 38. Modal akhir = 200 + 38 − 10 = **228**.',
    },
    {
      id: 'l1-23', kind: 'hitung', level: 2, part: 'b', note: 'neraca-klasifikasian-dan-rasio',
      q: 'Aset lancar Rp90 juta dan liabilitas jangka pendek Rp60 juta. Berapa rasio lancarnya? (kali)',
      answer: 1.5, unit: 'kali', tolerance: 0.01,
      explain: 'Rasio lancar = 90 ÷ 60 = **1,5 kali**: setiap Rp1 utang jangka pendek dijamin Rp1,5 aset lancar.',
    },
    {
      id: 'l1-24', kind: 'kasus', level: 3, part: 'b', note: 'basis-akrual-dan-penyesuaian',
      q: 'Pemilik Rana Studio berkata: "Kas saya naik Rp30 juta tahun ini, jadi laba saya Rp30 juta." Jelaskan kenapa pernyataan itu bisa salah, dengan minimal tiga contoh transaksi yang membuat kenaikan kas berbeda dari laba.',
      model: `Laba diukur dengan **basis akrual**: pendapatan diakui saat jasa diberikan dan beban saat dipakai, bukan saat kas berpindah. Contoh:
- **Piutang**: jasa Desember belum dibayar → laba naik, kas belum.
- **Pendapatan diterima di muka**: klien membayar paket tahun depan → kas naik, laba belum.
- **Penyusutan** kamera → beban tanpa kas keluar.
- **Pembelian peralatan** tunai → kas turun tanpa beban sekaligus.
- **Pinjaman bank** atau **setoran modal** → kas naik, bukan laba; **prive** → kas turun, bukan beban.
Karena itu laba bisa lebih besar atau lebih kecil dari kenaikan kas; laporan arus kas menjelaskan selisihnya.`,
      rubric: ['Menjelaskan basis akrual', 'Minimal tiga contoh yang benar dan beragam arah', 'Menyebut transaksi pendanaan (pinjaman, modal, prive) bukan laba'],
      explain: 'Inilah alasan perlunya jurnal penyesuaian sebelum menyusun laporan keuangan.',
    },
    // Bagian C
    {
      id: 'l1-25', kind: 'pg', level: 1, part: 'c', note: 'pengendalian-internal-dan-kas-kecil',
      q: 'Prinsip pengendalian internal yang dilanggar jika kasir kedai sekaligus mencatat penerimaan kas dan membuat rekonsiliasi bank adalah...',
      options: ['Dokumentasi', 'Pemisahan tugas', 'Rotasi pegawai', 'Pengamanan fisik'],
      answer: 1,
      explain: 'Orang yang memegang aset tidak boleh juga mencatat dan merekonsiliasinya, karena ia bisa menyembunyikan kecurangannya sendiri.',
    },
    {
      id: 'l1-26', kind: 'hitung', level: 2, part: 'c', note: 'pengendalian-internal-dan-kas-kecil',
      q: 'Dana kas kecil Rp2.000.000. Saat pengisian kembali, bukti pengeluaran berjumlah Rp1.650.000 dan uang tersisa Rp320.000. Berapa jumlah cek pengisian kembali? (Rp)',
      answer: 1680000, unit: 'Rp', tolerance: 0,
      explain: 'Pengisian = 2.000.000 − 320.000 = **1.680.000**. Selisihnya dengan bukti (30.000) dicatat sebagai **selisih kas** (kurang), beban lain-lain.',
    },
    {
      id: 'l1-27', kind: 'hitung', level: 2, part: 'c', note: 'rekonsiliasi-bank',
      q: 'Saldo menurut bank Rp25.400 ribu, setoran dalam perjalanan Rp3.200 ribu, cek beredar Rp4.100 ribu. Menurut buku Rp23.950 ribu; bank menagih wesel untuk perusahaan Rp500 ribu, memberi jasa giro Rp120 ribu, dan membebankan biaya administrasi Rp70 ribu. Berapa saldo kas yang benar? (Rp ribu)',
      answer: 24500, unit: 'Rp ribu', tolerance: 0,
      explain: 'Sisi bank: 25.400 + 3.200 − 4.100 = **24.500**. Sisi buku: 23.950 + 500 + 120 − 70 = **24.500**. Hanya pos sisi buku yang dijurnal.',
    },
    {
      id: 'l1-28', kind: 'pg', level: 2, part: 'c', note: 'rekonsiliasi-bank',
      q: 'Setelah rekonsiliasi bank, pos mana yang memerlukan jurnal di buku perusahaan?',
      options: ['Setoran dalam perjalanan', 'Cek beredar', 'Biaya administrasi bank', 'Kesalahan bank mencatat cek perusahaan lain'],
      answer: 2,
      explain: 'Pos yang belum diketahui perusahaan (biaya bank, jasa giro, tagihan oleh bank, cek kosong) dijurnal. Setoran dalam perjalanan, cek beredar, dan kesalahan bank disesuaikan di sisi bank.',
    },
    {
      id: 'l1-29', kind: 'hitung', level: 2, part: 'c', note: 'pembelian-dan-penjualan-barang',
      q: 'Dibeli barang dagang Rp20 juta dengan syarat 2/10, n/30. Barang Rp2 juta diretur, lalu sisanya dibayar dalam periode diskon. Berapa kas yang dibayar? (Rp juta)',
      answer: 17.64, unit: 'Rp juta', tolerance: 0.001,
      explain: 'Utang setelah retur = 18; diskon 2% = 0,36; dibayar **17,64**.',
    },
    {
      id: 'l1-30', kind: 'hitung', level: 2, part: 'c', note: 'sistem-periodik-dan-hpp',
      q: 'Sistem periodik: persediaan awal 30, pembelian 70, retur pembelian 3, potongan pembelian 1, ongkos angkut pembelian 2, persediaan akhir 25 (Rp juta). Berapa harga pokok penjualan? (Rp juta)',
      answer: 73, unit: 'Rp juta', tolerance: 0,
      explain: 'Pembelian bersih = 70 − 3 − 1 = 66; ditambah ongkos angkut 2 = 68; tersedia = 30 + 68 = 98; HPP = 98 − 25 = **73**.',
    },
    {
      id: 'l1-31', kind: 'pg', level: 2, part: 'c', note: 'pembelian-dan-penjualan-barang',
      q: 'Barang dikirim dengan syarat **FOB shipping point** dan masih dalam perjalanan pada tanggal neraca. Barang itu termasuk persediaan...',
      options: ['Penjual', 'Pembeli', 'Perusahaan ekspedisi', 'Tidak dicatat siapa pun sampai tiba'],
      answer: 1,
      explain: 'Dengan FOB shipping point, kepemilikan berpindah saat barang diserahkan ke pengangkut, sehingga barang dalam perjalanan milik **pembeli**, yang juga menanggung ongkos angkut.',
    },
    {
      id: 'l1-32', kind: 'pg', level: 1, part: 'c', note: 'jurnal-khusus-dan-buku-pembantu',
      q: 'Total saldo buku pembantu piutang harus sama dengan...',
      options: ['Total jurnal penjualan bulan itu', 'Saldo akun kontrol Piutang Usaha di buku besar', 'Saldo kas', 'Total penjualan tunai'],
      answer: 1,
      explain: 'Buku pembantu merinci saldo per pelanggan; jumlahnya harus sama dengan **akun kontrol** di buku besar. Selisih menandakan kesalahan posting.',
    },
    {
      id: 'l1-33', kind: 'pg', level: 1, part: 'c', note: 'jurnal-khusus-dan-buku-pembantu',
      q: 'Penerimaan pembayaran dari pelanggan atas penjualan kredit bulan lalu dicatat di...',
      options: ['Jurnal penjualan', 'Jurnal pembelian', 'Jurnal penerimaan kas', 'Jurnal pengeluaran kas'],
      answer: 2,
      explain: 'Semua penerimaan kas masuk **jurnal penerimaan kas**; jurnal penjualan hanya untuk penjualan kredit.',
    },
    {
      id: 'l1-34', kind: 'kasus', level: 3, part: 'c', note: 'pengendalian-internal-dan-kas-kecil',
      q: 'Kedai Kopi Senja punya satu kasir per sif. Selama sebulan, kas fisik sering kurang Rp50–150 ribu dibandingkan laporan mesin kasir, dan pemilik curiga ada transaksi yang tidak diinput. Rancang minimal empat pengendalian yang realistis untuk kedai kecil.',
      model: `- **Tanggung jawab tunggal per laci**: satu kasir per laci per sif, dengan hitung kas awal dan akhir yang ditandatangani kasir dan supervisor.
- **Bukti untuk pelanggan**: struk wajib dicetak atau dikirim digital; promo "struk gratis jika tidak diberi" mendorong pelanggan ikut mengawasi.
- **Dorong pembayaran nontunai** (QRIS, kartu) yang tercatat otomatis.
- **Rekonsiliasi harian** penjualan sistem dengan kas, pembayaran digital, dan pemakaian bahan baku (misalnya jumlah gelas dan biji kopi terpakai dibandingkan jumlah minuman terjual).
- **Pemisahan tugas**: orang yang menghitung dan menyetor kas berbeda dari yang mencatat; void atau pembatalan transaksi memerlukan otorisasi supervisor dan dilaporkan.
- **Setoran bank harian** dan rotasi sif; CCTV di area kasir.`,
      rubric: ['Pemisahan tugas atau tanggung jawab tunggal', 'Bukti transaksi dan otorisasi pembatalan', 'Rekonsiliasi harian termasuk dengan pemakaian bahan', 'Pengamanan fisik atau setoran rutin'],
      explain: 'Pengendalian yang baik untuk usaha kecil harus murah, sederhana, dan dijalankan konsisten.',
    },
    {
      id: 'l1-35', kind: 'hitung', level: 3, part: 'c', note: 'studi-kasus-siklus-dagang',
      q: 'Penjualan Rp100 juta, retur penjualan Rp4 juta, potongan penjualan Rp1,5 juta, dan HPP Rp73 juta. Berapa laba kotor? (Rp juta)',
      answer: 21.5, unit: 'Rp juta', tolerance: 0,
      explain: 'Penjualan bersih = 100 − 4 − 1,5 = 94,5; laba kotor = 94,5 − 73 = **21,5** (margin laba kotor sekitar 22,8%).',
    },
  ],
};
