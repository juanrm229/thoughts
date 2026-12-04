import type { Bank } from './types';

export const level5: Bank = {
  slug: 'level-5',
  moduleId: 'akt-5',
  intro: 'Akuntansi pemerintahan, nirlaba, koperasi, syariah, industri khusus (ritel, perbankan, konstruksi, SaaS, pertambangan), teori akuntansi, dan profesi. Soalnya menguji apakah kamu bisa memindahkan konsep dasar ke konteks yang aturannya berbeda.',
  questions: [
    // Bagian A: sektor publik, nirlaba, koperasi
    {
      id: 'l5-01', kind: 'pg', level: 2, part: 'a', note: 'akuntansi-pemerintahan-sap',
      q: 'Dalam SAP berbasis akrual, laporan yang tetap disusun dengan **basis kas** adalah...',
      options: ['Laporan Operasional', 'Neraca', 'Laporan Realisasi Anggaran', 'Laporan Perubahan Ekuitas'],
      answer: 2,
      explain: 'LRA membandingkan anggaran (yang disusun berbasis kas) dengan realisasinya. LO, neraca, dan LPE berbasis akrual.',
    },
    {
      id: 'l5-02', kind: 'hitung', level: 2, part: 'a', note: 'akuntansi-pemerintahan-sap',
      q: 'Realisasi pendapatan-LRA sebuah kabupaten Rp1.000 miliar, belanja dan transfer Rp950 miliar, penerimaan pembiayaan Rp40 miliar, pengeluaran pembiayaan Rp20 miliar. Berapa SiLPA? (Rp miliar)',
      answer: 70, unit: 'Rp miliar', tolerance: 0,
      explain: 'Surplus 50 + pembiayaan neto 20 = SiLPA **70**.',
    },
    {
      id: 'l5-03', kind: 'pg', level: 2, part: 'a', note: 'akuntansi-pemerintahan-sap',
      q: 'Pemerintah daerah membayar Rp5 miliar untuk membangun puskesmas. Jurnal di sisi finansial mencatat belanja modal-LRA. Apa jurnal **korolari** di sisi akrual?',
      options: ['Beban pada Laporan Operasional', 'Aset tetap (gedung) bertambah dengan ekuitas sebagai pasangannya', 'Utang jangka panjang', 'Tidak ada jurnal lain'],
      answer: 1,
      explain: 'Belanja modal bukan beban di LO; ia menambah aset tetap di neraca.',
    },
    {
      id: 'l5-04', kind: 'pg', level: 2, part: 'a', note: 'akuntansi-entitas-nirlaba',
      q: 'Yayasan menerima hibah Rp500 juta yang hanya boleh dipakai untuk beasiswa. Saat diterima, hibah itu dicatat sebagai penghasilan dalam kelompok...',
      options: ['Aset neto tanpa pembatasan dari pemberi sumber daya', 'Aset neto dengan pembatasan dari pemberi sumber daya', 'Liabilitas', 'Modal pendiri'],
      answer: 1,
      explain: 'ISAK 335 memisahkan aset neto tanpa pembatasan dan dengan pembatasan; saat beasiswa dibayarkan, pembatasannya berakhir dan jumlahnya dipindahkan (pelepasan pembatasan).',
    },
    {
      id: 'l5-05', kind: 'hitung', level: 2, part: 'a', note: 'akuntansi-koperasi',
      q: 'SHU koperasi yang dibagikan kepada anggota Rp1.200 juta; 30% dibagi berdasarkan jasa usaha (transaksi). Transaksi anggota A setara 2% dari total transaksi anggota. Berapa SHU jasa usaha untuk anggota A? (Rp juta)',
      answer: 7.2, unit: 'Rp juta', tolerance: 0,
      explain: '30% × 1.200 = 360 × 2% = **7,2**. Porsi lain dibagi berdasarkan jasa modal (simpanan).',
    },
    {
      id: 'l5-06', kind: 'pg', level: 1, part: 'a', note: 'akuntansi-koperasi',
      q: 'Di neraca koperasi, **simpanan sukarela** anggota disajikan sebagai...',
      options: ['Ekuitas, sama seperti simpanan pokok dan wajib', 'Liabilitas, karena dapat ditarik sewaktu-waktu', 'Pendapatan', 'Cadangan'],
      answer: 1,
      explain: 'Simpanan pokok dan wajib adalah ekuitas; simpanan sukarela dapat ditarik sehingga merupakan **liabilitas**.',
    },
    // Bagian B: syariah
    {
      id: 'l5-07', kind: 'hitung', level: 2, part: 'b', note: 'dasar-akuntansi-syariah-dan-murabahah',
      q: 'Bank syariah membeli mesin seharga Rp1.200 juta lalu menjualnya secara murabahah dengan margin Rp240 juta, diangsur 24 bulan. Berapa angsuran per bulan? (Rp juta)',
      answer: 60, unit: 'Rp juta', tolerance: 0,
      explain: '(1.200 + 240) ÷ 24 = **60**. Dengan pengakuan margin proporsional, margin per bulan 240 ÷ 24 = 10.',
    },
    {
      id: 'l5-08', kind: 'pg', level: 2, part: 'b', note: 'dasar-akuntansi-syariah-dan-murabahah',
      q: 'Perbedaan mendasar murabahah dengan kredit berbunga adalah...',
      options: ['Murabahah tidak memiliki keuntungan bagi bank', 'Murabahah adalah jual beli: harga dan margin disepakati di awal dan tidak berubah, bank memiliki barang sebelum menjualnya', 'Murabahah selalu lebih murah', 'Murabahah tidak mencatat piutang'],
      answer: 1,
      explain: 'Bank menanggung risiko kepemilikan barang sebelum menjual; piutang murabahah tidak bertambah karena keterlambatan seperti bunga.',
    },
    {
      id: 'l5-09', kind: 'hitung', level: 2, part: 'b', note: 'mudharabah-musyarakah-dan-ijarah',
      q: 'Akad mudharabah: nisbah bagi hasil pemilik dana : pengelola = 60 : 40. Laba usaha periode ini Rp500 juta. Berapa bagian pemilik dana? (Rp juta)',
      answer: 300, unit: 'Rp juta', tolerance: 0,
      explain: '60% × 500 = **300**.',
    },
    {
      id: 'l5-10', kind: 'pg', level: 2, part: 'b', note: 'mudharabah-musyarakah-dan-ijarah',
      q: 'Usaha mudharabah merugi bukan karena kelalaian pengelola. Kerugian finansial ditanggung oleh...',
      options: ['Pengelola dana (mudharib)', 'Pemilik dana (shahibul maal); pengelola kehilangan jerih payahnya', 'Dibagi sesuai nisbah', 'Pemerintah'],
      answer: 1,
      explain: 'Dalam mudharabah keuntungan dibagi sesuai nisbah, tetapi kerugian modal ditanggung pemilik dana kecuali ada kelalaian atau pelanggaran akad.',
    },
    {
      id: 'l5-11', kind: 'pg', level: 2, part: 'b', note: 'mudharabah-musyarakah-dan-ijarah',
      q: 'Ijarah muntahiyah bittamlik (IMBT) berbeda dari ijarah biasa karena...',
      options: ['Tidak ada pembayaran sewa', 'Ada janji pemindahan kepemilikan objek sewa kepada penyewa di akhir masa sewa', 'Objek sewa tidak boleh disusutkan', 'Selalu dicatat sebagai jual beli sejak awal'],
      answer: 1,
      explain: 'Pemindahan kepemilikan dilakukan melalui akad terpisah (hibah atau jual beli) di akhir masa sewa.',
    },
    {
      id: 'l5-12', kind: 'hitung', level: 2, part: 'b', note: 'zakat-wakaf-dan-sukuk',
      q: 'Dengan metode sederhana, aset lancar zakatable PT KSN Rp15.000 juta dan kewajiban jangka pendek Rp3.400 juta. Berapa zakat perusahaan pada tarif 2,5%? (Rp juta)',
      answer: 290, unit: 'Rp juta', tolerance: 0,
      explain: '(15.000 − 3.400) × 2,5% = **290**.',
    },
    {
      id: 'l5-13', kind: 'pg', level: 2, part: 'b', note: 'zakat-wakaf-dan-sukuk',
      q: 'Imbal hasil pemegang **sukuk ijarah** berasal dari...',
      options: ['Bunga tetap atas pinjaman', 'Ujrah (sewa) atas aset dasar yang manfaatnya disewakan kepada penerbit', 'Kenaikan harga saham penerbit', 'Dividen'],
      answer: 1,
      explain: 'Sukuk mewakili kepemilikan atas aset atau manfaat aset dasar, sehingga imbalnya adalah sewa, bukan bunga utang.',
    },
    // Bagian C: industri
    {
      id: 'l5-14', kind: 'hitung', level: 3, part: 'c', note: 'akuntansi-ritel-dan-fnb',
      q: 'Pelanggan membeli kopi Rp100.000 dan memperoleh poin loyalitas. Harga jual berdiri sendiri kopi Rp100.000 dan poin Rp10.000. Berapa pendapatan yang **ditangguhkan** untuk poin? (Rp, bulatkan)',
      answer: 9091, unit: 'Rp', tolerance: 1,
      explain: 'Alokasi berdasarkan harga jual relatif: 100.000 × 10 ÷ 110 = **Rp9.091** sebagai liabilitas kontrak; Rp90.909 pendapatan kopi diakui sekarang.',
    },
    {
      id: 'l5-15', kind: 'pg', level: 1, part: 'c', note: 'akuntansi-ritel-dan-fnb',
      q: 'Metrik **same-store sales growth** (SSSG) dipakai analis ritel karena...',
      options: ['Menghitung laba bersih per toko', 'Memisahkan pertumbuhan dari toko yang sudah beroperasi dengan pertumbuhan karena pembukaan toko baru', 'Mengukur nilai persediaan', 'Wajib menurut PSAK'],
      answer: 1,
      explain: 'Penjualan total bisa naik hanya karena toko bertambah; SSSG menunjukkan apakah toko lama makin laku.',
    },
    {
      id: 'l5-16', kind: 'hitung', level: 2, part: 'c', note: 'akuntansi-perbankan',
      q: 'Pendapatan bunga bank Rp900 miliar, beban bunga Rp400 miliar, rata-rata aset produktif Rp10.000 miliar. Berapa net interest margin (%)?',
      answer: 5, unit: '%', tolerance: 0.01,
      explain: '(900 − 400) ÷ 10.000 = **5%**.',
    },
    {
      id: 'l5-17', kind: 'hitung', level: 3, part: 'c', note: 'akuntansi-konstruksi',
      q: 'Kontrak Rp8.000 juta, estimasi total biaya Rp6.000 juta. Biaya kumulatif sampai akhir tahun 1 Rp3.000 juta. Dengan metode input (biaya ke biaya), berapa pendapatan tahun 1? (Rp juta)',
      answer: 4000, unit: 'Rp juta', tolerance: 0,
      explain: 'Kemajuan 3.000 ÷ 6.000 = 50% × 8.000 = **4.000**.',
    },
    {
      id: 'l5-18', kind: 'hitung', level: 3, part: 'c', note: 'akuntansi-konstruksi',
      q: 'Lanjutan: tahun 2 nilai kontrak berubah menjadi Rp8.400 juta (perubahan disetujui), estimasi total biaya tetap Rp6.000 juta, biaya kumulatif Rp4.500 juta. Berapa pendapatan tahun 2? (Rp juta)',
      answer: 2300, unit: 'Rp juta', tolerance: 0,
      explain: 'Kumulatif 75% × 8.400 = 6.300 − 4.000 tahun 1 = **2.300** (penyesuaian kumulatif).',
    },
    {
      id: 'l5-19', kind: 'pg', level: 2, part: 'c', note: 'akuntansi-konstruksi',
      q: 'Estimasi total biaya kontrak naik melampaui nilai kontrak. Kerugian yang diperkirakan...',
      options: ['Diakui bertahap sesuai kemajuan', 'Diakui seluruhnya segera sebagai provisi kontrak memberatkan', 'Diakui saat proyek selesai', 'Tidak diakui karena masih estimasi'],
      answer: 1,
      explain: 'Kontrak yang memberatkan (onerous) diakui segera menurut PSAK 237; prinsip kehati-hatian atas kerugian.',
    },
    {
      id: 'l5-20', kind: 'hitung', level: 2, part: 'c', note: 'akuntansi-startup-dan-saas',
      q: 'ARR awal tahun Rp10.000 juta. Selama tahun: ekspansi pelanggan lama Rp1.000 juta, kontraksi Rp300 juta, churn Rp1.500 juta. Berapa net revenue retention (%)?',
      answer: 92, unit: '%', tolerance: 0.01,
      explain: '(10.000 + 1.000 − 300 − 1.500) ÷ 10.000 = **92%**. Pelanggan baru tidak dihitung.',
    },
    {
      id: 'l5-21', kind: 'pg', level: 2, part: 'c', note: 'akuntansi-startup-dan-saas',
      q: 'Komisi tenaga penjual yang hanya dibayar jika kontrak langganan tiga tahun ditandatangani, menurut PSAK 115...',
      options: ['Selalu dibebankan saat terjadi', 'Dikapitalisasi sebagai biaya inkremental untuk memperoleh kontrak dan diamortisasi selama periode manfaat', 'Mengurangi pendapatan', 'Dicatat sebagai aset takberwujud PSAK 238'],
      answer: 1,
      explain: 'Biaya inkremental memperoleh kontrak diakui sebagai aset jika diharapkan terpulihkan (ada cara praktis jika amortisasinya satu tahun atau kurang).',
    },
    {
      id: 'l5-22', kind: 'pg', level: 2, part: 'c', note: 'akuntansi-startup-dan-saas',
      q: 'Biaya pengembangan fitur aplikasi baru dapat dikapitalisasi sebagai aset takberwujud jika...',
      options: ['Manajemen yakin aplikasi akan populer', 'Seluruh kriteria PSAK 238 terpenuhi, antara lain kelayakan teknis, niat dan kemampuan menyelesaikan, manfaat ekonomik, sumber daya, dan pengukuran andal', 'Biayanya material', 'Dibiayai investor'],
      answer: 1,
      explain: 'Fase riset selalu dibebankan; fase pengembangan dikapitalisasi hanya jika semua kriteria terpenuhi.',
    },
    {
      id: 'l5-23', kind: 'pg', level: 2, part: 'c', note: 'akuntansi-pertambangan-dan-migas',
      q: 'Biaya eksplorasi dan evaluasi sumber daya mineral diatur dalam...',
      options: ['PSAK 206', 'PSAK 216', 'PSAK 238', 'PSAK 115'],
      answer: 0,
      explain: 'PSAK 206 memberi keleluasaan kebijakan kapitalisasi aset eksplorasi dan evaluasi serta mensyaratkan uji penurunan nilai saat ada indikasi.',
    },
    {
      id: 'l5-24', kind: 'hitung', level: 3, part: 'c', note: 'akuntansi-pertambangan-dan-migas',
      q: 'Kontrak bagi hasil migas (skema cost recovery): nilai produksi Rp1.000 miliar, biaya yang dapat dipulihkan Rp400 miliar, bagian kontraktor 15% dari sisa yang dibagi (equity to be split). Berapa penerimaan kontraktor seluruhnya sebelum pajak? (Rp miliar)',
      answer: 490, unit: 'Rp miliar', tolerance: 0,
      explain: 'Kontraktor menerima pemulihan biaya 400 ditambah 15% × (1.000 − 400) = 90, sehingga totalnya **490**. Angka ini disederhanakan: FTP, DMO, dan pajak diabaikan.',
    },
    // Bagian D: teori dan profesi
    {
      id: 'l5-25', kind: 'pg', level: 1, part: 'd', note: 'teori-akuntansi',
      q: 'Dua karakteristik kualitatif **fundamental** informasi keuangan menurut Kerangka Konseptual adalah...',
      options: ['Keterbandingan dan ketepatwaktuan', 'Relevansi dan representasi tepat', 'Keterpahaman dan keterverifikasian', 'Konservatisme dan objektivitas'],
      answer: 1,
      explain: 'Keterbandingan, keterverifikasian, ketepatwaktuan, dan keterpahaman adalah karakteristik peningkat.',
    },
    {
      id: 'l5-26', kind: 'pg', level: 2, part: 'd', note: 'teori-akuntansi',
      q: 'Menurut hipotesis rencana bonus dalam teori akuntansi positif (Watts & Zimmerman), manajer yang bonusnya berbasis laba cenderung...',
      options: ['Memilih metode yang menggeser laba dari periode mendatang ke periode berjalan', 'Memilih metode paling konservatif', 'Tidak peduli pilihan metode', 'Menunda pengakuan pendapatan'],
      answer: 0,
      explain: 'Teori positif menjelaskan dan memprediksi pilihan akuntansi berdasarkan insentif (bonus, utang, politis), bukan menilai mana yang seharusnya.',
    },
    {
      id: 'l5-27', kind: 'pg', level: 2, part: 'd', note: 'teori-akuntansi',
      q: 'Pendekatan **normatif** dalam teori akuntansi bertanya...',
      options: ['Bagaimana praktik akuntansi yang sebenarnya terjadi', 'Bagaimana akuntansi seharusnya dilakukan', 'Berapa harga saham setelah pengumuman laba', 'Siapa yang menyusun standar'],
      answer: 1,
      explain: 'Normatif = preskriptif (seharusnya); positif = deskriptif dan prediktif (apa yang terjadi dan mengapa).',
    },
    {
      id: 'l5-28', kind: 'pg', level: 1, part: 'd', note: 'peta-karier-dan-sertifikasi-akuntan',
      q: 'Untuk menandatangani laporan auditor atas laporan keuangan di Indonesia, seorang akuntan memerlukan...',
      options: ['Gelar sarjana akuntansi saja', 'Sertifikat CPA Indonesia (IAPI) dan izin akuntan publik dari Kementerian Keuangan', 'Sertifikat CMA', 'Sertifikat brevet pajak'],
      answer: 1,
      explain: 'Ujian CPA diselenggarakan IAPI; izin praktik diberikan Kementerian Keuangan. CA (IAI) diakui luas untuk akuntan profesional, tetapi bukan izin menandatangani audit.',
    },
    {
      id: 'l5-29', kind: 'kasus', level: 3, part: 'b', note: 'mudharabah-musyarakah-dan-ijarah',
      q: 'PT KSN ingin membiayai truk distribusi senilai Rp4.000 juta dari bank syariah. Bandingkan murabahah dan IMBT dari sudut pandang PT KSN: struktur akad, pencatatan, dan pertimbangan memilih.',
      model: `**Murabahah**: bank membeli truk lalu menjualnya ke KSN dengan harga pokok + margin yang disepakati, dibayar cicilan. KSN langsung memiliki truk: aset tetap pada harga perolehan dan utang murabahah; beban margin diakui selama masa cicilan. Angsuran pasti dan tidak berubah.
**IMBT**: bank tetap memiliki truk dan menyewakannya ke KSN dengan janji pemindahan kepemilikan di akhir masa sewa. Selama masa sewa, KSN membayar ujrah; perlakuan di sisi penyewa mengikuti PSAK syariah ijarah (dan dalam praktik perlu dicermati interaksinya dengan pelaporan konsolidasi berbasis PSAK 116). Risiko kepemilikan besar (misalnya kerusakan berat) ada pada bank sebagai pemilik.
**Pertimbangan**: kepastian angsuran (murabahah) versus fleksibilitas ujrah yang dapat ditinjau ulang (IMBT); siapa menanggung risiko aset; dampak pada rasio utang dan covenant; biaya total; kebutuhan agunan.`,
      rubric: ['Menjelaskan struktur jual beli murabahah dan kepemilikan langsung', 'Menjelaskan struktur sewa IMBT dengan janji pemindahan kepemilikan', 'Membedakan pencatatan di sisi KSN', 'Memberi kriteria pemilihan yang masuk akal'],
      explain: 'Inti perbedaannya: murabahah memindahkan kepemilikan di awal, sedangkan IMBT di akhir.',
    },
    {
      id: 'l5-30', kind: 'kasus', level: 3, part: 'd', note: 'teori-akuntansi',
      q: 'Seorang manajer berargumen: "Selama sesuai PSAK, menunda pemeliharaan mesin di akhir tahun supaya target laba tercapai itu sah." Analisis dengan konsep manajemen laba dan teori akuntansi.',
      model: `- Ini **manajemen laba riil** (mengubah keputusan operasi), bukan manajemen laba akrual. Ia memang sah secara standar karena tidak ada salah saji, tetapi dapat merusak nilai jangka panjang (kerusakan mesin, biaya lebih besar kemudian).
- **Teori keagenan**: manajer berperilaku oportunistik karena insentif bonus berbasis laba jangka pendek; ini prediksi hipotesis rencana bonus.
- Dari sudut **kualitas laba**, laba tahun ini tidak berkelanjutan: biaya hanya digeser.
- Penanganan: desain kompensasi berbasis kinerja jangka panjang, anggaran pemeliharaan yang dipantau komite audit, pengungkapan yang jujur kepada pemangku kepentingan; dari sisi etika, akuntan profesional wajib mengutamakan integritas dan objektivitas.`,
      rubric: ['Mengidentifikasi manajemen laba riil versus akrual', 'Mengaitkan dengan teori keagenan atau hipotesis bonus', 'Menyinggung kualitas dan keberlanjutan laba', 'Mengusulkan perbaikan tata kelola atau insentif'],
      explain: 'Sesuai standar tidak sama dengan menyajikan kinerja ekonomik secara jujur.',
    },
  ],
};
