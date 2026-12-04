import type { Bank } from './types';

export const level4: Bank = {
  slug: 'level-4',
  moduleId: 'akt-4',
  intro: 'Akuntansi grup, valuta asing, instrumen keuangan lanjutan, manajemen keuangan, valuasi, dan pelaporan mutakhir. Banyak soal hitung bertingkat seperti di ujian akuntansi keuangan lanjutan dan manajemen keuangan.',
  questions: [
    // Bagian A: akuntansi grup
    {
      id: 'l4-01', kind: 'hitung', level: 2, part: 'a', note: 'kombinasi-bisnis',
      q: 'PT KSN membeli 80% saham PT Kebun Gayo seharga Rp7.000 juta. Nilai wajar aset neto teridentifikasi Rp8.000 juta. KNP diukur pada **porsi proporsional** aset neto. Berapa goodwill? (Rp juta)',
      answer: 600, unit: 'Rp juta', tolerance: 0,
      explain: 'KNP = 20% × 8.000 = 1.600. Goodwill = 7.000 + 1.600 − 8.000 = **600**.',
    },
    {
      id: 'l4-02', kind: 'hitung', level: 2, part: 'a', note: 'kombinasi-bisnis',
      q: 'Lanjutan: jika KNP diukur pada **nilai wajar** Rp1.900 juta, berapa goodwill? (Rp juta)',
      answer: 900, unit: 'Rp juta', tolerance: 0,
      explain: '7.000 + 1.900 − 8.000 = **900** (goodwill penuh). Selisih 300 adalah goodwill yang diatribusikan ke KNP.',
    },
    {
      id: 'l4-03', kind: 'pg', level: 2, part: 'a', note: 'kombinasi-bisnis',
      q: 'Imbalan yang dialihkan ditambah KNP **lebih kecil** daripada nilai wajar aset neto teridentifikasi. Setelah penilaian ulang, selisihnya diakui sebagai...',
      options: ['Goodwill negatif yang diamortisasi', 'Keuntungan pembelian dengan diskon di laba rugi pada tanggal akuisisi', 'Pengurang aset tetap secara proporsional', 'Tambahan modal disetor'],
      answer: 1,
      explain: 'PSAK 103 mensyaratkan identifikasi dan pengukuran ulang dahulu; jika selisih tetap ada, diakui sebagai **keuntungan pembelian dengan diskon** (bargain purchase) di laba rugi.',
    },
    {
      id: 'l4-04', kind: 'hitung', level: 2, part: 'a', note: 'konsolidasi-laporan-keuangan',
      q: 'Induk menjual persediaan ke entitas anak seharga Rp500 juta (biaya Rp400 juta). Pada akhir tahun 40% barang itu masih ada di gudang entitas anak. Berapa laba belum terealisasi yang dieliminasi? (Rp juta)',
      answer: 40, unit: 'Rp juta', tolerance: 0,
      explain: 'Laba 100 × 40% = **40**. Eliminasi: penjualan 500 dan HPP 500 dihapus, lalu HPP 40 didebit dan persediaan 40 dikredit.',
    },
    {
      id: 'l4-05', kind: 'hitung', level: 3, part: 'a', note: 'konsolidasi-laporan-keuangan',
      q: 'Laba entitas anak (80% dimiliki) Rp1.000 juta. Ada laba belum terealisasi Rp50 juta dari penjualan **entitas anak ke induk** (upstream). Berapa laba yang diatribusikan ke KNP? (Rp juta)',
      answer: 190, unit: 'Rp juta', tolerance: 0,
      explain: 'Transaksi upstream mengurangi laba entitas anak: 20% × (1.000 − 50) = **190**. Untuk transaksi downstream, eliminasi seluruhnya dibebankan ke induk dan KNP tetap 200.',
    },
    {
      id: 'l4-06', kind: 'pg', level: 2, part: 'a', note: 'konsolidasi-laporan-keuangan',
      q: 'Induk menjual 10% saham entitas anak (kepemilikan turun dari 80% ke 70%) dan **tetap memiliki pengendalian**. Selisih antara harga jual dan perubahan KNP dicatat di...',
      options: ['Laba rugi sebagai keuntungan pelepasan', 'Ekuitas (transaksi dengan pemilik)', 'Penghasilan komprehensif lain yang dapat direklasifikasi', 'Penyesuaian goodwill'],
      answer: 1,
      explain: 'Perubahan kepemilikan tanpa kehilangan pengendalian adalah transaksi ekuitas; goodwill tidak diukur ulang dan tidak ada laba rugi.',
    },
    {
      id: 'l4-07', kind: 'hitung', level: 2, part: 'a', note: 'entitas-asosiasi-dan-ventura-bersama',
      q: 'PT KSN membeli 30% saham entitas asosiasi seharga Rp3.000 juta. Tahun itu asosiasi melaporkan laba Rp800 juta dan membagikan dividen Rp200 juta. Berapa nilai tercatat investasi pada akhir tahun (metode ekuitas)? (Rp juta)',
      answer: 3180, unit: 'Rp juta', tolerance: 0,
      explain: '3.000 + 30% × 800 − 30% × 200 = 3.000 + 240 − 60 = **3.180**. Dividen mengurangi investasi, bukan pendapatan.',
    },
    {
      id: 'l4-08', kind: 'pg', level: 2, part: 'a', note: 'entitas-asosiasi-dan-ventura-bersama',
      q: 'Pengaturan bersama di mana para pihak memiliki hak atas **aset** dan kewajiban atas **liabilitas** yang terkait pengaturan itu disebut...',
      options: ['Ventura bersama, dicatat dengan metode ekuitas', 'Operasi bersama, dicatat dengan mengakui bagian aset, liabilitas, pendapatan, dan beban', 'Entitas asosiasi', 'Entitas anak'],
      answer: 1,
      explain: 'PSAK 111: operasi bersama → bagian langsung; ventura bersama (hak atas aset neto) → metode ekuitas.',
    },
    // Bagian B: valas dan instrumen
    {
      id: 'l4-09', kind: 'hitung', level: 2, part: 'b', note: 'transaksi-valuta-asing',
      q: 'PT KSN mengimpor mesin sangrai senilai USD10.000 secara kredit saat kurs Rp15.800. Pada tanggal neraca kurs Rp16.100. Berapa **rugi selisih kurs** yang diakui pada tanggal neraca? (Rp juta)',
      answer: 3, unit: 'Rp juta', tolerance: 0,
      explain: 'Utang naik 10.000 × (16.100 − 15.800) = **Rp3 juta** rugi. Mesin (pos nonmoneter) tetap pada kurs historis.',
    },
    {
      id: 'l4-10', kind: 'hitung', level: 2, part: 'b', note: 'transaksi-valuta-asing',
      q: 'Lanjutan: utang dilunasi bulan berikutnya pada kurs Rp16.000. Berapa laba selisih kurs saat pelunasan? (Rp juta)',
      answer: 1, unit: 'Rp juta', tolerance: 0,
      explain: '10.000 × (16.100 − 16.000) = **Rp1 juta** laba. Rugi bersih seluruh transaksi 2 juta.',
    },
    {
      id: 'l4-11', kind: 'pg', level: 2, part: 'b', note: 'penjabaran-laporan-keuangan-entitas-asing',
      q: 'Saat menjabarkan laporan keuangan entitas anak di Singapura ke rupiah (mata uang penyajian), selisih penjabaran diakui di...',
      options: ['Laba rugi tahun berjalan', 'Penghasilan komprehensif lain, terakumulasi di ekuitas sampai entitas anak dilepas', 'Saldo laba langsung', 'Goodwill'],
      answer: 1,
      explain: 'Aset dan liabilitas memakai kurs penutup, pendapatan dan beban memakai kurs transaksi atau rata-rata; selisihnya ke **OCI** dan direklasifikasi ke laba rugi saat pelepasan.',
    },
    {
      id: 'l4-12', kind: 'pg', level: 2, part: 'b', note: 'derivatif-dan-akuntansi-lindung-nilai',
      q: 'Pada **lindung nilai arus kas** yang memenuhi syarat, bagian efektif perubahan nilai wajar instrumen lindung nilai dicatat di...',
      options: ['Laba rugi', 'Penghasilan komprehensif lain (cadangan lindung nilai arus kas)', 'Nilai tercatat aset yang dilindungi langsung', 'Tidak dicatat sampai jatuh tempo'],
      answer: 1,
      explain: 'Bagian efektif ditampung di OCI lalu dipindahkan saat item yang dilindungi memengaruhi laba rugi; bagian tidak efektif langsung ke laba rugi.',
    },
    {
      id: 'l4-13', kind: 'hitung', level: 2, part: 'b', note: 'instrumen-keuangan-lanjutan',
      q: 'Piutang PT KSN pada distributor Rp1.000 juta. Probabilitas gagal bayar 12 bulan 2% dan kerugian saat gagal bayar (LGD) 45%. Berapa cadangan kerugian kredit ekspektasian tahap 1? (Rp juta)',
      answer: 9, unit: 'Rp juta', tolerance: 0,
      explain: 'ECL = PD × LGD × EAD = 2% × 45% × 1.000 = **9**.',
    },
    {
      id: 'l4-14', kind: 'pg', level: 2, part: 'b', note: 'instrumen-keuangan-lanjutan',
      q: 'Risiko kredit suatu aset keuangan **meningkat signifikan** sejak pengakuan awal, tetapi belum mengalami penurunan nilai kredit. Menurut PSAK 109, aset itu berada di...',
      options: ['Tahap 1: ECL 12 bulan', 'Tahap 2: ECL sepanjang umur, bunga atas nilai tercatat bruto', 'Tahap 3: ECL sepanjang umur, bunga atas nilai tercatat neto', 'Dihapusbukukan'],
      answer: 1,
      explain: 'Tahap 2 memakai ECL sepanjang umur. Bunga baru dihitung atas nilai neto (setelah cadangan) di tahap 3.',
    },
    {
      id: 'l4-15', kind: 'hitung', level: 3, part: 'b', note: 'instrumen-keuangan-lanjutan',
      q: 'PT KSN membeli obligasi nominal Rp1.000 juta, kupon 8% per tahun, seharga Rp950 juta, dan mengukurnya pada biaya perolehan diamortisasi. Suku bunga efektif 10%. Berapa nilai tercatat setelah tahun pertama? (Rp juta)',
      answer: 965, unit: 'Rp juta', tolerance: 0,
      explain: 'Pendapatan bunga 10% × 950 = 95; kas kupon 80; amortisasi diskonto 15 → 950 + 15 = **965**.',
    },
    // Bagian C: analisis, manajemen keuangan, valuasi
    {
      id: 'l4-16', kind: 'hitung', level: 2, part: 'c', note: 'analisis-laporan-keuangan',
      q: 'Analisis DuPont: margin laba bersih 10%, perputaran aset 1,5 kali, pengganda ekuitas (aset ÷ ekuitas) 2. Berapa ROE (%)?',
      answer: 30, unit: '%', tolerance: 0.01,
      explain: '10% × 1,5 × 2 = **30%**. Perhatikan bahwa sepertiga sumber ROE ini adalah leverage.',
    },
    {
      id: 'l4-17', kind: 'hitung', level: 2, part: 'c', note: 'manajemen-modal-kerja',
      q: 'Hari persediaan 60, hari piutang 30, hari utang usaha 45. Berapa siklus konversi kas (hari)?',
      answer: 45, unit: 'hari', tolerance: 0,
      explain: '60 + 30 − 45 = **45** hari.',
    },
    {
      id: 'l4-18', kind: 'hitung', level: 3, part: 'c', note: 'manajemen-modal-kerja',
      q: 'Kebutuhan biji kopi 12.000 kg per tahun, biaya pemesanan Rp50.000 per pesanan, biaya simpan Rp3.000 per kg per tahun. Berapa EOQ (kg, bulatkan)?',
      answer: 632, unit: 'kg', tolerance: 1,
      explain: 'EOQ = √(2 × 12.000 × 50.000 ÷ 3.000) = √400.000 ≈ **632 kg**, sekitar 19 pesanan setahun.',
    },
    {
      id: 'l4-19', kind: 'hitung', level: 2, part: 'c', note: 'biaya-modal-dan-struktur-modal',
      q: 'Tingkat bebas risiko 6,5%, beta saham 1,2, premi risiko pasar 7%. Berapa biaya ekuitas menurut CAPM (%)?',
      answer: 14.9, unit: '%', tolerance: 0.01,
      explain: '6,5% + 1,2 × 7% = **14,9%**.',
    },
    {
      id: 'l4-20', kind: 'hitung', level: 3, part: 'c', note: 'biaya-modal-dan-struktur-modal',
      q: 'Struktur modal target 60% ekuitas dan 40% utang. Biaya ekuitas 15%, biaya utang sebelum pajak 10%, tarif pajak 22%. Berapa WACC (%)?',
      answer: 12.12, unit: '%', tolerance: 0.01,
      explain: '60% × 15% + 40% × 10% × (1 − 22%) = 9% + 3,12% = **12,12%**.',
    },
    {
      id: 'l4-21', kind: 'hitung', level: 3, part: 'c', note: 'nilai-waktu-uang-dan-penganggaran-modal',
      q: 'Proyek mesin pengemas: investasi Rp1.000 juta, arus kas bersih Rp400 juta per tahun selama 3 tahun, tingkat diskonto 10%. Berapa NPV? (Rp juta, dua desimal)',
      answer: -5.26, unit: 'Rp juta', tolerance: 0.05,
      explain: 'Faktor anuitas 3 tahun 10% = 2,4869 → PV = 994,74; NPV = **−5,26**. Proyek ditolak walaupun periode pengembaliannya 2,5 tahun tampak menarik.',
    },
    {
      id: 'l4-22', kind: 'pg', level: 2, part: 'c', note: 'nilai-waktu-uang-dan-penganggaran-modal',
      q: 'Untuk dua proyek yang **saling meniadakan** dengan pola arus kas berbeda, NPV dan IRR memberi peringkat bertentangan. Kriteria yang dipakai adalah...',
      options: ['IRR, karena berbentuk persentase', 'NPV, karena langsung mengukur tambahan nilai perusahaan', 'Periode pengembalian', 'Proyek dengan investasi terkecil'],
      answer: 1,
      explain: 'IRR mengasumsikan reinvestasi pada IRR itu sendiri dan mengabaikan skala; **NPV** konsisten dengan tujuan memaksimalkan nilai.',
    },
    {
      id: 'l4-23', kind: 'hitung', level: 3, part: 'c', note: 'valuasi-perusahaan',
      q: 'FCFF tahun depan Rp1.000 juta, tumbuh 4% selamanya, WACC 12%. Utang neto Rp2.500 juta, saham beredar 100 juta lembar. Berapa nilai intrinsik per saham? (Rp)',
      answer: 100, unit: 'Rp per saham', tolerance: 0,
      explain: 'EV = 1.000 ÷ (12% − 4%) = 12.500; ekuitas = 12.500 − 2.500 = 10.000 juta ÷ 100 juta lembar = **Rp100**.',
    },
    {
      id: 'l4-24', kind: 'hitung', level: 2, part: 'c', note: 'valuasi-perusahaan',
      q: 'EBITDA perusahaan sasaran Rp1.500 juta, kelipatan EV/EBITDA perusahaan sebanding 8x, utang neto Rp2.000 juta. Berapa nilai ekuitas? (Rp juta)',
      answer: 10000, unit: 'Rp juta', tolerance: 0,
      explain: 'EV = 8 × 1.500 = 12.000; ekuitas = 12.000 − 2.000 = **10.000**.',
    },
    {
      id: 'l4-25', kind: 'hitung', level: 2, part: 'c', note: 'valuasi-perusahaan',
      q: 'Model Gordon: dividen tahun depan Rp500 per saham, biaya ekuitas 15%, pertumbuhan 5%. Berapa nilai saham? (Rp)',
      answer: 5000, unit: 'Rp', tolerance: 0,
      explain: '500 ÷ (15% − 5%) = **Rp5.000**.',
    },
    {
      id: 'l4-26', kind: 'pg', level: 2, part: 'c', note: 'perencanaan-dan-model-keuangan',
      q: 'Dalam model keuangan tiga laporan, angka yang **menyeimbangkan** neraca proyeksi biasanya adalah...',
      options: ['Pendapatan', 'Kas (atau fasilitas kredit bergulir) yang berasal dari laporan arus kas', 'Aset tetap', 'Modal saham'],
      answer: 1,
      explain: 'Kas akhir dari laporan arus kas mengalir ke neraca; jika neraca tidak seimbang, ada hubungan antarlaporan yang salah.',
    },
    // Bagian D: pelaporan mutakhir
    {
      id: 'l4-27', kind: 'pg', level: 2, part: 'd', note: 'pelaporan-kinerja-psak-118',
      q: 'Menurut PSAK 118, bagian laba entitas asosiasi yang dicatat dengan metode ekuitas (bagi entitas yang usaha utamanya bukan investasi) disajikan di kategori...',
      options: ['Operasi', 'Investasi', 'Pendanaan', 'Pajak penghasilan'],
      answer: 1,
      explain: 'PSAK 118 memperkenalkan kategori operasi, investasi, dan pendanaan di laporan laba rugi, dengan subtotal wajib laba operasi dan laba sebelum pendanaan dan pajak.',
    },
    {
      id: 'l4-28', kind: 'pg', level: 2, part: 'd', note: 'pelaporan-kinerja-psak-118',
      q: 'Manajemen PT KSN mengumumkan "EBITDA disesuaikan" di siaran pers. Menurut PSAK 118, ukuran kinerja yang ditetapkan manajemen seperti ini...',
      options: ['Dilarang dipakai', 'Harus diungkapkan di catatan atas laporan keuangan beserta rekonsiliasinya ke subtotal PSAK', 'Menggantikan laba operasi', 'Cukup dijelaskan di laporan tahunan tanpa rekonsiliasi'],
      answer: 1,
      explain: 'Ukuran kinerja yang ditetapkan manajemen (MPM) boleh dipakai, tetapi wajib diungkapkan dalam satu catatan beserta rekonsiliasi dan dampak pajak serta KNP-nya.',
    },
    {
      id: 'l4-29', kind: 'pg', level: 1, part: 'd', note: 'pelaporan-keberlanjutan',
      q: 'Emisi dari pengangkutan biji kopi oleh pihak ketiga dan dari pembuangan kemasan oleh pelanggan termasuk emisi...',
      options: ['Cakupan 1', 'Cakupan 2', 'Cakupan 3', 'Tidak perlu dihitung'],
      answer: 2,
      explain: 'Cakupan 1 = emisi langsung (mesin sangrai berbahan gas), cakupan 2 = listrik yang dibeli, **cakupan 3** = rantai nilai hulu dan hilir.',
    },
    {
      id: 'l4-30', kind: 'kasus', level: 3, part: 'a', note: 'konsolidasi-laporan-keuangan',
      q: 'Sebutkan jurnal eliminasi utama saat menyusun laporan konsolidasian PT KSN (induk, 80%) dan PT Kebun Gayo pada akhir tahun pertama setelah akuisisi. Kebun Gayo menjual biji kopi ke KSN sepanjang tahun, dan KSN memberi pinjaman ke Kebun Gayo.',
      model: `1. **Eliminasi investasi**: hapus investasi pada entitas anak dan ekuitas entitas anak pada tanggal akuisisi; akui penyesuaian nilai wajar aset, goodwill, dan KNP.
2. **Penyesuaian nilai wajar** setelah akuisisi: misalnya tambahan penyusutan atas kenaikan nilai wajar aset tetap.
3. **Bagian KNP** atas laba dan perubahan ekuitas tahun berjalan (setelah penyesuaian nilai wajar dan laba belum terealisasi upstream).
4. **Penjualan intragrup**: hapus penjualan dan HPP intragrup; hapus laba belum terealisasi dalam persediaan akhir KSN (upstream, sehingga sebagian dibebankan ke KNP).
5. **Saldo intragrup**: hapus piutang dan utang usaha antarperusahaan; hapus pinjaman, piutang bunga, pendapatan bunga, dan beban bunga intragrup.
6. **Dividen intragrup**: hapus pendapatan dividen induk terhadap dividen entitas anak.`,
      rubric: ['Eliminasi investasi dan pengakuan goodwill serta KNP', 'Eliminasi penjualan intragrup dan laba belum terealisasi dengan arah upstream', 'Eliminasi pinjaman dan bunga intragrup', 'Alokasi laba ke KNP'],
      explain: 'Prinsipnya: laporan konsolidasian menyajikan grup seolah satu entitas, sehingga transaksi di dalam grup harus hilang.',
    },
    {
      id: 'l4-31', kind: 'kasus', level: 3, part: 'd', note: 'studi-kasus-ekspansi-grup-ksn',
      q: 'Direksi PT KSN mempertimbangkan akuisisi produsen kemasan seharga Rp12.000 juta, dibiayai utang bank. Apa saja yang kamu analisis sebelum memberi rekomendasi?',
      model: `- **Valuasi**: DCF dengan WACC yang mencerminkan risiko bisnis kemasan, dibandingkan dengan kelipatan perusahaan sebanding; uji sensitivitas asumsi pertumbuhan dan margin.
- **Sinergi** yang realistis (biaya kemasan KSN turun, penjualan ke pihak luar) dan biaya integrasi.
- **Dampak pendanaan**: rasio utang terhadap EBITDA dan cakupan bunga setelah akuisisi, kepatuhan terhadap covenant, dampak pada biaya modal.
- **Dampak akuntansi**: alokasi harga beli, goodwill dan uji penurunan nilai tahunan, konsolidasi dan eliminasi transaksi intragrup.
- **Uji tuntas**: kualitas laba, modal kerja normal, liabilitas tersembunyi, pajak.
- **Rekomendasi**: bandingkan harga dengan nilai intrinsik plus sinergi; beli hanya jika NPV akuisisi positif dengan margin keamanan, atau pertimbangkan alternatif (kontrak pasokan jangka panjang).`,
      rubric: ['Valuasi DCF dan perbandingan kelipatan', 'Analisis sinergi dan NPV akuisisi', 'Dampak utang terhadap rasio dan covenant', 'Dampak akuntansi: goodwill dan konsolidasi', 'Menyebut uji tuntas'],
      explain: 'Akuisisi menciptakan nilai hanya jika harga yang dibayar lebih kecil dari nilai mandiri ditambah sinergi.',
    },
    {
      id: 'l4-32', kind: 'pg', level: 2, part: 'a', note: 'kombinasi-bisnis',
      q: 'Goodwill yang timbul dari kombinasi bisnis setelah pengakuan awal...',
      options: ['Diamortisasi selama 20 tahun', 'Tidak diamortisasi, tetapi diuji penurunan nilainya paling tidak setahun sekali', 'Langsung dibebankan', 'Direvaluasi ke nilai wajar setiap tahun'],
      answer: 1,
      explain: 'Goodwill dialokasikan ke unit penghasil kas dan diuji penurunan nilai tahunan (PSAK 236); rugi penurunan nilai goodwill tidak boleh dibalik.',
    },
  ],
};
