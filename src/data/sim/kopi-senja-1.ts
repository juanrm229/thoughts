// Babak 1 — Kedai Kopi Senja, Januari 2026.
// Semua nama orang, perusahaan, dan bank di sini fiktif.

export type AccType = 'aset' | 'kontra-aset' | 'liabilitas' | 'ekuitas' | 'prive' | 'pendapatan' | 'beban';
export type Account = { code: string; name: string; type: AccType; group?: 'lancar' | 'tetap'; desc: string };
export type Line = { acc: string; d?: number; k?: number };
export type Doc = { title: string; meta?: [string, string][]; lines?: [string, string][]; total?: [string, string]; footer?: string; style?: 'receipt' | 'invoice' | 'bank' | 'pos' };
export type Task = {
  id: string;
  date: string;
  phase: 'transaksi' | 'penyesuaian';
  kind: 'email' | 'nota' | 'faktur' | 'kwitansi' | 'bank' | 'pos' | 'memo' | 'chat';
  from: string;
  subject: string;
  body: string;
  doc?: Doc;
  answer: Line[] | null; // null = bukan transaksi, tidak perlu dijurnal
  hint: string;
  explain: string;
  concept?: string;
};
export type Question =
  | { id: string; q: string; kind: 'number'; answer: number; explain: string }
  | { id: string; q: string; kind: 'choice'; options: string[]; answer: number; explain: string };

export type Scenario = {
  id: string;
  act: number;
  title: string;
  company: string;
  period: string;
  role: string;
  nextRole: string;
  intro: { from: string; subject: string; body: string };
  accounts: Account[];
  tasks: Task[];
  exam: Question[];
};

const KIND_ICON = { email: '📧', nota: '🧾', faktur: '📄', kwitansi: '🧾', bank: '🏦', pos: '🖨️', memo: '📝', chat: '💬' } as const;
export const kindIcon = (k: Task['kind']) => KIND_ICON[k];

export const kopiSenja1: Scenario = {
  id: 'kopi-senja-1',
  act: 1,
  title: 'Babak 1 · Bulan Pertama',
  company: 'Kedai Kopi Senja',
  period: 'Januari 2026',
  role: 'Staf Akuntansi Junior',
  nextRole: 'Staf Akuntansi',
  intro: {
    from: 'Ratna Wulandari · Pemilik Kedai Kopi Senja',
    subject: 'Selamat datang di Kopi Senja ☕',
    body: `Halo, selamat bergabung!

Aku Ratna. Selama ini aku cuma mencatat uang masuk-keluar di buku tulis, dan jujur saja, aku tidak pernah tahu apakah kedai ini sebenarnya untung atau tidak. Tahun ini aku ingin semuanya rapi. Siapa tahu kita butuh pinjaman bank, atau bahkan investor.

Tugasmu bulan ini:
1. Catat setiap transaksi Januari ke Jurnal Umum. Dokumennya akan masuk ke inbox ini satu per satu.
2. Di akhir bulan, buat jurnal penyesuaian. Mas Dimas akan mengirim memo.
3. Susun laporan keuangan Januari: Laba Rugi, Perubahan Modal, dan Posisi Keuangan.

Mas Dimas Pratama, akuntan senior yang membantu kita paruh waktu, akan membimbingmu. Kalau bingung, pakai tombol "Petunjuk".

Satu pesan dari Mas Dimas: "Sebelum menjurnal, selalu tanya tiga hal. Akun apa saja yang terpengaruh? Bertambah atau berkurang? Jadi, debit atau kredit?"

Semangat!
— Ratna`,
  },
  accounts: [
    { code: '1-101', name: 'Kas', type: 'aset', group: 'lancar', desc: 'Uang tunai di laci kasir dan saldo rekening bank kedai.' },
    { code: '1-102', name: 'Piutang Usaha', type: 'aset', group: 'lancar', desc: 'Tagihan kepada pelanggan yang membeli secara kredit.' },
    { code: '1-103', name: 'Persediaan Bahan Baku', type: 'aset', group: 'lancar', desc: 'Biji kopi, susu, sirup, dan bahan lain yang belum dipakai.' },
    { code: '1-104', name: 'Perlengkapan', type: 'aset', group: 'lancar', desc: 'Cup, sedotan, tisu, dan barang habis pakai lain yang belum terpakai.' },
    { code: '1-105', name: 'Sewa Dibayar di Muka', type: 'aset', group: 'lancar', desc: 'Sewa yang sudah dibayar untuk periode yang belum dijalani.' },
    { code: '1-106', name: 'Asuransi Dibayar di Muka', type: 'aset', group: 'lancar', desc: 'Premi asuransi untuk periode mendatang.' },
    { code: '1-201', name: 'Peralatan', type: 'aset', group: 'tetap', desc: 'Mesin espresso, grinder, meja, kursi: aset yang dipakai lebih dari setahun.' },
    { code: '1-202', name: 'Akumulasi Penyusutan Peralatan', type: 'kontra-aset', group: 'tetap', desc: 'Total penyusutan yang sudah dibebankan atas peralatan. Akun kontra (pengurang) aset.' },
    { code: '2-101', name: 'Utang Usaha', type: 'liabilitas', desc: 'Kewajiban kepada pemasok atas pembelian kredit.' },
    { code: '2-102', name: 'Utang Gaji', type: 'liabilitas', desc: 'Gaji yang sudah menjadi hak karyawan tetapi belum dibayar.' },
    { code: '2-103', name: 'Pendapatan Diterima di Muka', type: 'liabilitas', desc: 'Uang yang sudah diterima untuk barang/jasa yang belum diserahkan.' },
    { code: '2-104', name: 'Utang Bank', type: 'liabilitas', desc: 'Pinjaman dari bank.' },
    { code: '3-101', name: 'Modal Ratna', type: 'ekuitas', desc: 'Investasi pemilik ke dalam usaha.' },
    { code: '3-102', name: 'Prive Ratna', type: 'prive', desc: 'Pengambilan uang atau aset usaha untuk keperluan pribadi pemilik. Mengurangi ekuitas.' },
    { code: '4-101', name: 'Pendapatan Penjualan', type: 'pendapatan', desc: 'Penjualan minuman dan makanan di kedai.' },
    { code: '4-102', name: 'Pendapatan Katering', type: 'pendapatan', desc: 'Pesanan katering untuk kantor atau acara.' },
    { code: '4-103', name: 'Pendapatan Lain-lain', type: 'pendapatan', desc: 'Pendapatan di luar usaha utama.' },
    { code: '5-101', name: 'Beban Bahan Baku', type: 'beban', desc: 'Biaya bahan yang sudah terpakai untuk menghasilkan produk yang terjual (harga pokok).' },
    { code: '5-102', name: 'Beban Gaji', type: 'beban', desc: 'Gaji dan upah karyawan untuk periode berjalan.' },
    { code: '5-103', name: 'Beban Sewa', type: 'beban', desc: 'Sewa yang sudah terpakai pada periode berjalan.' },
    { code: '5-104', name: 'Beban Utilitas', type: 'beban', desc: 'Listrik, air, internet.' },
    { code: '5-105', name: 'Beban Perlengkapan', type: 'beban', desc: 'Perlengkapan yang sudah terpakai.' },
    { code: '5-106', name: 'Beban Penyusutan', type: 'beban', desc: 'Alokasi biaya aset tetap untuk periode berjalan.' },
    { code: '5-107', name: 'Beban Lain-lain', type: 'beban', desc: 'Beban kecil yang tidak masuk kategori lain.' },
  ],
  tasks: [
    {
      id: 't01',
      date: '2 Jan 2026',
      phase: 'transaksi',
      kind: 'bank',
      from: 'Bank Nusantara · Mutasi Rekening',
      subject: 'Setoran awal modal pemilik',
      body: 'Bu Ratna: "Hari ini aku pindahkan tabunganku ke rekening kedai sebagai modal awal. Mulai sekarang uang kedai dan uang pribadiku harus dipisah, ya!"',
      doc: {
        title: 'MUTASI REKENING · 123-456-7890 a.n. KEDAI KOPI SENJA',
        style: 'bank',
        lines: [
          ['02/01  SALDO AWAL', '0'],
          ['02/01  SETORAN TUNAI · RATNA W.', '+50.000.000'],
        ],
        total: ['SALDO AKHIR', '50.000.000'],
      },
      answer: [{ acc: '1-101', d: 50_000_000 }, { acc: '3-101', k: 50_000_000 }],
      hint: 'Kas (aset) bertambah. Dari mana asalnya? Dari pemilik, jadi ekuitas pemilik juga bertambah. Aset bertambah di debit, ekuitas bertambah di kredit.',
      explain:
        'Kas bertambah Rp50 juta (debit) dan Modal Ratna bertambah Rp50 juta (kredit). Inilah **prinsip entitas**: kedai adalah entitas terpisah dari Bu Ratna, sehingga uang yang disetor pemilik dicatat sebagai modal, bukan pendapatan.',
      concept: 'persamaan-akuntansi',
    },
    {
      id: 't02',
      date: '3 Jan 2026',
      phase: 'transaksi',
      kind: 'nota',
      from: 'Toko Mesin Kopi Sentosa',
      subject: 'Beli mesin espresso (tunai)',
      body: 'Mesin espresso 2 group head beserta grinder dibeli tunai lewat transfer. Mesin diperkirakan bisa dipakai 5 tahun.',
      doc: {
        title: 'NOTA PENJUALAN No. 0117',
        style: 'receipt',
        meta: [['Kepada', 'Kedai Kopi Senja'], ['Tanggal', '03-01-2026']],
        lines: [
          ['1 × Mesin espresso 2 group', '15.500.000'],
          ['1 × Grinder kopi', '2.500.000'],
        ],
        total: ['TOTAL · LUNAS (transfer)', '18.000.000'],
      },
      answer: [{ acc: '1-201', d: 18_000_000 }, { acc: '1-101', k: 18_000_000 }],
      hint: 'Mesin akan dipakai bertahun-tahun, jadi ini aset, bukan beban. Satu aset bertambah, aset lain (kas) berkurang.',
      explain:
        'Peralatan bertambah (debit) dan Kas berkurang (kredit). Total aset tidak berubah, hanya berganti bentuk. Mesin ini **dikapitalisasi** (dicatat sebagai aset) karena manfaatnya lebih dari satu periode. Biayanya nanti dialokasikan sedikit demi sedikit lewat penyusutan.',
      concept: 'debit-dan-kredit',
    },
    {
      id: 't03',
      date: '3 Jan 2026',
      phase: 'transaksi',
      kind: 'kwitansi',
      from: 'Pak Hendra · Pemilik Ruko',
      subject: 'Bayar sewa ruko 3 bulan di muka',
      body: 'Sewa ruko dibayar sekaligus untuk 3 bulan: Januari, Februari, Maret 2026.',
      doc: {
        title: 'KWITANSI',
        style: 'receipt',
        meta: [['Telah terima dari', 'Kedai Kopi Senja'], ['Untuk pembayaran', 'Sewa ruko Jl. Melati No. 8, periode Jan–Mar 2026']],
        total: ['Uang sejumlah', 'Rp 9.000.000'],
        footer: 'Hendra S. — 03/01/2026',
      },
      answer: [{ acc: '1-105', d: 9_000_000 }, { acc: '1-101', k: 9_000_000 }],
      hint: 'Pada tanggal 3 Januari, manfaat sewa ini belum dinikmati sama sekali. Kedai punya "hak menempati ruko selama 3 bulan", dan hak itu adalah aset.',
      explain:
        'Sewa Dibayar di Muka (aset) bertambah, Kas berkurang. Belum ada beban, karena beban baru diakui seiring waktu berjalan (**basis akrual**). Di akhir bulan nanti, sepertiganya akan dipindahkan ke Beban Sewa lewat jurnal penyesuaian.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 't04',
      date: '5 Jan 2026',
      phase: 'transaksi',
      kind: 'faktur',
      from: 'Toko Mebel Jati Asri',
      subject: 'Beli meja & kursi: DP + sisa tempo',
      body: 'Satu set meja-kursi kayu untuk 24 kursi. Bayar DP hari ini, sisanya jatuh tempo 30 hari. Umur pakai diperkirakan 4 tahun.',
      doc: {
        title: 'FAKTUR No. JA/26/014',
        style: 'invoice',
        meta: [['Pembeli', 'Kedai Kopi Senja'], ['Termin', 'DP, sisa net 30']],
        lines: [
          ['6 × Meja kayu jati', '2.400.000'],
          ['24 × Kursi kayu', '2.400.000'],
          ['Total', '4.800.000'],
          ['Uang muka (DP) diterima', '(1.800.000)'],
        ],
        total: ['SISA TAGIHAN', '3.000.000'],
      },
      answer: [{ acc: '1-201', d: 4_800_000 }, { acc: '1-101', k: 1_800_000 }, { acc: '2-101', k: 3_000_000 }],
      hint: 'Ini jurnal majemuk (lebih dari dua akun). Aset yang diterima senilai penuh, dibayar sebagian dengan kas dan sebagian dengan janji membayar (utang).',
      explain:
        'Peralatan didebit sebesar harga penuh Rp4,8 juta. Kas dikredit Rp1,8 juta dan Utang Usaha dikredit Rp3 juta. Aset dicatat sebesar **harga perolehan** penuh, berapa pun yang sudah dibayar. Total debit = total kredit = Rp4,8 juta.',
      concept: 'jurnal-umum',
    },
    {
      id: 't05',
      date: '6 Jan 2026',
      phase: 'transaksi',
      kind: 'faktur',
      from: 'CV Gayo Lestari',
      subject: 'Pembelian biji kopi & bahan (kredit)',
      body: 'Stok bahan baku untuk sebulan. Pembayaran tempo 30 hari.',
      doc: {
        title: 'FAKTUR PENJUALAN No. GL-0391',
        style: 'invoice',
        meta: [['Kepada', 'Kedai Kopi Senja'], ['Jatuh tempo', '05-02-2026']],
        lines: [
          ['20 kg Arabika Gayo (roasted)', '4.200.000'],
          ['60 L Susu segar', '1.080.000'],
          ['Sirup & bahan lain', '720.000'],
        ],
        total: ['TOTAL', '6.000.000'],
      },
      answer: [{ acc: '1-103', d: 6_000_000 }, { acc: '2-101', k: 6_000_000 }],
      hint: 'Bahan ini belum dipakai, jadi masih aset (persediaan). Belum dibayar, jadi muncul kewajiban.',
      explain:
        'Persediaan Bahan Baku bertambah (debit), Utang Usaha bertambah (kredit). Bahan baru menjadi beban saat **terpakai**, dan itu akan kita hitung lewat stock opname di akhir bulan.',
      concept: 'persamaan-akuntansi',
    },
    {
      id: 't06',
      date: '6 Jan 2026',
      phase: 'transaksi',
      kind: 'nota',
      from: 'Toko Kemasan Makmur',
      subject: 'Beli cup, sedotan, tisu (tunai)',
      body: 'Perlengkapan habis pakai dibeli tunai dari laci kasir.',
      doc: {
        title: 'NOTA',
        style: 'receipt',
        lines: [
          ['1.000 × Cup plastik 16oz + tutup', '850.000'],
          ['Sedotan, tisu, kantong', '350.000'],
        ],
        total: ['TOTAL TUNAI', '1.200.000'],
      },
      answer: [{ acc: '1-104', d: 1_200_000 }, { acc: '1-101', k: 1_200_000 }],
      hint: 'Belum terpakai semua saat dibeli, jadi catat dulu sebagai aset.',
      explain:
        'Perlengkapan (aset) bertambah, Kas berkurang. Ada perusahaan yang langsung membebankan pembelian seperti ini (pendekatan beban). Itu juga sah asalkan disesuaikan di akhir periode. Di Kopi Senja kita memakai **pendekatan aset**.',
      concept: 'jurnal-umum',
    },
    {
      id: 't07',
      date: '10 Jan 2026',
      phase: 'transaksi',
      kind: 'email',
      from: 'Ratna Wulandari',
      subject: 'Kontrak barista baru mulai Februari',
      body: `Hai, info saja. Hari ini aku tanda tangan kontrak dengan Sari, barista baru. Dia mulai kerja 1 Februari dengan gaji Rp3.500.000/bulan.

Perlu dicatat di jurnal tidak, ya? 🤔`,
      answer: null,
      hint: 'Apakah hari ini ada aset, liabilitas, atau ekuitas yang berubah? Sari belum bekerja sehari pun, dan belum ada uang yang berpindah.',
      explain:
        'Tidak perlu dijurnal. Penandatanganan kontrak kerja adalah **janji yang belum dilaksanakan oleh kedua pihak**. Belum ada pertukaran nilai ekonomi, jadi persamaan akuntansi tidak berubah. Kewajiban baru muncul setelah Sari bekerja. Tidak semua peristiwa bisnis adalah transaksi akuntansi.',
      concept: 'apa-itu-akuntansi',
    },
    {
      id: 't08',
      date: '15 Jan 2026',
      phase: 'transaksi',
      kind: 'pos',
      from: 'Mesin Kasir (POS)',
      subject: 'Rekap penjualan tunai 1–15 Januari',
      body: 'Laporan Z dari mesin kasir. Semua pembayaran tunai dan QRIS sudah masuk ke rekening kedai.',
      doc: {
        title: 'LAPORAN PENJUALAN · 01–15 JAN 2026',
        style: 'pos',
        lines: [
          ['Transaksi', '412'],
          ['Minuman', '4.930.000'],
          ['Makanan ringan', '870.000'],
          ['Pembayaran: Tunai', '2.150.000'],
          ['Pembayaran: QRIS', '3.650.000'],
        ],
        total: ['TOTAL PENJUALAN', '5.800.000'],
      },
      answer: [{ acc: '1-101', d: 5_800_000 }, { acc: '4-101', k: 5_800_000 }],
      hint: 'Uang sudah diterima dan kopi sudah diserahkan. Pendapatan bertambah di sisi kredit.',
      explain:
        'Kas bertambah (debit), Pendapatan Penjualan bertambah (kredit). Pendapatan menambah ekuitas, karena itu saldo normalnya di kredit, sama seperti modal. Dalam praktik, penjualan direkap dari laporan POS (harian atau berkala), bukan dicatat per cangkir.',
      concept: 'debit-dan-kredit',
    },
    {
      id: 't09',
      date: '15 Jan 2026',
      phase: 'transaksi',
      kind: 'faktur',
      from: 'Kedai Kopi Senja → PT Lintas Digital',
      subject: 'Tagihan katering rapat kantor',
      body: 'Kita sudah mengantar 120 kopi + snack untuk acara rapat tahunan PT Lintas Digital. Mereka akan membayar dalam 14 hari.',
      doc: {
        title: 'INVOICE No. KS-001 (dari kita)',
        style: 'invoice',
        meta: [['Kepada', 'PT Lintas Digital'], ['Jatuh tempo', '29-01-2026']],
        lines: [
          ['120 × Kopi susu gula aren', '2.400.000'],
          ['Paket snack', '600.000'],
        ],
        total: ['TOTAL', '3.000.000'],
      },
      answer: [{ acc: '1-102', d: 3_000_000 }, { acc: '4-102', k: 3_000_000 }],
      hint: 'Uang belum diterima, tapi pesanan sudah diantar. Dalam basis akrual, kapan pendapatan diakui?',
      explain:
        'Piutang Usaha bertambah (debit), Pendapatan Katering bertambah (kredit). Pendapatan diakui saat **kewajiban pelaksanaan dipenuhi**, yaitu saat barang diserahkan, bukan saat uang diterima. Inilah inti basis akrual.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 't10',
      date: '20 Jan 2026',
      phase: 'transaksi',
      kind: 'bank',
      from: 'Bank Nusantara · Mutasi Rekening',
      subject: 'Bayar sebagian utang ke CV Gayo Lestari',
      body: 'Bu Ratna mentransfer separuh tagihan biji kopi.',
      doc: {
        title: 'MUTASI REKENING · 20/01/2026',
        style: 'bank',
        lines: [['20/01  TRF KE CV GAYO LESTARI · INV GL-0391', '-3.000.000']],
      },
      answer: [{ acc: '2-101', d: 3_000_000 }, { acc: '1-101', k: 3_000_000 }],
      hint: 'Kewajiban berkurang, kas berkurang. Liabilitas berkurang di sisi mana?',
      explain:
        'Utang Usaha berkurang (debit), Kas berkurang (kredit). Pembayaran utang **bukan beban**. Bebannya sudah (atau akan) diakui saat bahan dipakai. Membayar utang hanya menukar aset dengan pelunasan kewajiban.',
      concept: 'debit-dan-kredit',
    },
    {
      id: 't11',
      date: '22 Jan 2026',
      phase: 'transaksi',
      kind: 'bank',
      from: 'Bank Nusantara · Mutasi Rekening',
      subject: 'Terima pembayaran sebagian dari PT Lintas Digital',
      body: 'PT Lintas Digital membayar sebagian tagihan katering. Sisanya dijanjikan awal Februari.',
      doc: {
        title: 'MUTASI REKENING · 22/01/2026',
        style: 'bank',
        lines: [['22/01  TRF DARI PT LINTAS DIGITAL · KS-001', '+2.000.000']],
      },
      answer: [{ acc: '1-101', d: 2_000_000 }, { acc: '1-102', k: 2_000_000 }],
      hint: 'Pendapatannya sudah dicatat tanggal 15. Jangan dicatat dua kali! Yang terjadi sekarang: piutang berubah menjadi kas.',
      explain:
        'Kas bertambah (debit), Piutang Usaha berkurang (kredit). Mencatat pendapatan lagi di sini adalah kesalahan klasik: pendapatan akan **tercatat ganda**. Sisa piutang kini Rp1 juta.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 't12',
      date: '25 Jan 2026',
      phase: 'transaksi',
      kind: 'chat',
      from: 'Ratna Wulandari',
      subject: 'Pakai kas kedai untuk bayar SPP anak',
      body: `Maaf ya, tadi aku ambil Rp1.500.000 dari rekening kedai untuk bayar SPP anakku. Kepepet 🙏

Dicatat sebagai beban kedai saja, bisa?`,
      answer: [{ acc: '3-102', d: 1_500_000 }, { acc: '1-101', k: 1_500_000 }],
      hint: 'SPP anak tidak ada hubungannya dengan menjual kopi. Ingat prinsip entitas: uang kedai yang dipakai untuk urusan pribadi pemilik bukan beban usaha.',
      explain:
        'Prive Ratna (debit), Kas (kredit). Ini **bukan beban** karena tidak dikeluarkan untuk menghasilkan pendapatan. Mencatatnya sebagai beban akan membuat laba terlihat lebih kecil dari sebenarnya. Kalau dipakai untuk menghitung pajak, itu juga salah. Jawaban yang profesional: "Bisa, Bu, tapi dicatat sebagai prive, bukan beban."',
      concept: 'persamaan-akuntansi',
    },
    {
      id: 't13',
      date: '25 Jan 2026',
      phase: 'transaksi',
      kind: 'bank',
      from: 'Bank Nusantara · Mutasi Rekening',
      subject: 'Bayar gaji 2 barista',
      body: 'Gaji bulan Januari untuk dua barista tetap (Andi dan Rara), dibayar tanggal 25.',
      doc: {
        title: 'MUTASI REKENING · 25/01/2026',
        style: 'bank',
        lines: [
          ['25/01  TRF GAJI · ANDI P.', '-2.000.000'],
          ['25/01  TRF GAJI · RARA S.', '-2.000.000'],
        ],
      },
      answer: [{ acc: '5-102', d: 4_000_000 }, { acc: '1-101', k: 4_000_000 }],
      hint: 'Jasa karyawan sudah dinikmati bulan ini untuk menghasilkan pendapatan. Itu beban. Beban bertambah di debit.',
      explain:
        'Beban Gaji (debit), Kas (kredit). Beban mengurangi ekuitas, karena itu bertambah di sisi **debit**, kebalikan dari pendapatan. (Pajak penghasilan karyawan, PPh 21, kita bahas di babak perpajakan. Gaji keduanya masih di bawah PTKP.)',
      concept: 'debit-dan-kredit',
    },
    {
      id: 't14',
      date: '28 Jan 2026',
      phase: 'transaksi',
      kind: 'bank',
      from: 'Bank Nusantara · Mutasi Rekening',
      subject: 'Bayar tagihan listrik, air, internet',
      body: 'Tagihan bulan Januari dibayar lewat autodebet.',
      doc: {
        title: 'MUTASI REKENING · 28/01/2026',
        style: 'bank',
        lines: [
          ['28/01  AUTODEBET PLN', '-520.000'],
          ['28/01  AUTODEBET PDAM', '-95.000'],
          ['28/01  AUTODEBET INTERNET', '-235.000'],
        ],
      },
      answer: [{ acc: '5-104', d: 850_000 }, { acc: '1-101', k: 850_000 }],
      hint: 'Tiga baris di mutasi bank masuk ke satu akun beban yang sama.',
      explain:
        'Beban Utilitas Rp850.000 (debit), Kas (kredit). Beberapa item sejenis boleh digabung dalam satu akun. Bagan akun yang baik cukup rinci untuk keputusan, tapi tidak terlalu rinci sampai merepotkan.',
      concept: 'bagan-akun',
    },
    {
      id: 't15',
      date: '29 Jan 2026',
      phase: 'transaksi',
      kind: 'chat',
      from: 'Ratna Wulandari',
      subject: 'DP acara komunitas tanggal 7 Februari',
      body: `Komunitas fotografi mau sewa tempat + paket kopi untuk acara 7 Februari. Mereka sudah transfer DP Rp1.000.000 hari ini. Asyik, pendapatan nambah! 🎉`,
      doc: {
        title: 'MUTASI REKENING · 29/01/2026',
        style: 'bank',
        lines: [['29/01  TRF DARI KOMUNITAS LENSA KOTA · DP ACARA 7/2', '+1.000.000']],
      },
      answer: [{ acc: '1-101', d: 1_000_000 }, { acc: '2-103', k: 1_000_000 }],
      hint: 'Uang sudah diterima, tapi acaranya belum terjadi. Kalau acara batal, uangnya harus dikembalikan. Jadi ini pendapatan, atau kewajiban?',
      explain:
        'Kas (debit), Pendapatan Diterima di Muka (kredit, liabilitas). Bu Ratna keliru menyebutnya pendapatan. Kedai masih **berutang jasa** kepada komunitas. Pendapatan baru diakui pada 7 Februari saat acara terselenggara. Memisahkan kas masuk dari pendapatan adalah salah satu keterampilan terpenting akuntan.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 't16',
      date: '31 Jan 2026',
      phase: 'transaksi',
      kind: 'pos',
      from: 'Mesin Kasir (POS)',
      subject: 'Rekap penjualan tunai 16–31 Januari',
      body: 'Laporan Z paruh kedua Januari.',
      doc: {
        title: 'LAPORAN PENJUALAN · 16–31 JAN 2026',
        style: 'pos',
        lines: [
          ['Transaksi', '488'],
          ['Minuman', '5.710.000'],
          ['Makanan ringan', '990.000'],
          ['Pembayaran: Tunai', '2.300.000'],
          ['Pembayaran: QRIS', '4.400.000'],
        ],
        total: ['TOTAL PENJUALAN', '6.700.000'],
      },
      answer: [{ acc: '1-101', d: 6_700_000 }, { acc: '4-101', k: 6_700_000 }],
      hint: 'Sama seperti rekap tanggal 15.',
      explain: 'Kas (debit), Pendapatan Penjualan (kredit). Total penjualan kedai bulan Januari Rp12,5 juta.',
      concept: 'jurnal-umum',
    },
    // ───────── Penyesuaian akhir bulan ─────────
    {
      id: 'a01',
      date: '31 Jan 2026',
      phase: 'penyesuaian',
      kind: 'memo',
      from: 'Dimas Pratama · Akuntan Senior',
      subject: 'Penyesuaian 1/5: Sewa yang sudah terpakai',
      body: `Kerja bagus untuk transaksi Januari! Sekarang masuk tahap penyesuaian. Ingat, tujuannya supaya pendapatan dan beban tercatat di periode yang tepat.

Tanggal 3 Januari kita bayar sewa Rp9.000.000 untuk 3 bulan. Sekarang Januari sudah lewat. Berapa yang sudah menjadi beban?`,
      answer: [{ acc: '5-103', d: 3_000_000 }, { acc: '1-105', k: 3_000_000 }],
      hint: 'Rp9.000.000 ÷ 3 bulan. Bagian yang sudah dinikmati pindah dari aset ke beban.',
      explain:
        'Beban Sewa Rp3.000.000 (debit), Sewa Dibayar di Muka Rp3.000.000 (kredit). Sisa aset sewa Rp6.000.000 untuk Februari–Maret. Jenis penyesuaian ini disebut **beban dibayar di muka (prepaid expense)**.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 'a02',
      date: '31 Jan 2026',
      phase: 'penyesuaian',
      kind: 'memo',
      from: 'Dimas Pratama · Akuntan Senior',
      subject: 'Penyesuaian 2/5: Hasil stock opname bahan baku',
      body: `Tadi malam Andi dan aku menghitung fisik sisa bahan di gudang.

Hasil stock opname 31 Januari: sisa biji kopi, susu, dan sirup senilai **Rp2.200.000** (harga beli).

Kita beli Rp6.000.000 bulan ini, dan saldo awal nol.`,
      doc: {
        title: 'BERITA ACARA STOCK OPNAME · 31/01/2026',
        style: 'invoice',
        lines: [
          ['Persediaan awal', '0'],
          ['Pembelian Januari', '6.000.000'],
          ['Tersedia untuk dipakai', '6.000.000'],
          ['Sisa fisik (hasil hitung)', '2.200.000'],
        ],
        total: ['TERPAKAI', '?'],
      },
      answer: [{ acc: '5-101', d: 3_800_000 }, { acc: '1-103', k: 3_800_000 }],
      hint: 'Yang terpakai = tersedia − sisa. Bahan yang terpakai menjadi Beban Bahan Baku.',
      explain:
        'Beban Bahan Baku Rp3.800.000 (debit), Persediaan Bahan Baku (kredit). Rumus klasiknya: **persediaan awal + pembelian − persediaan akhir = bahan terpakai**. Ini sistem persediaan **periodik**. Sistem perpetual mencatat pemakaian setiap kali ada penjualan; kita pelajari di Level 2.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 'a03',
      date: '31 Jan 2026',
      phase: 'penyesuaian',
      kind: 'memo',
      from: 'Dimas Pratama · Akuntan Senior',
      subject: 'Penyesuaian 3/5: Perlengkapan terpakai',
      body: 'Sisa cup, sedotan, dan tisu di gudang setelah dihitung: **Rp700.000**. Bulan ini kita beli Rp1.200.000.',
      answer: [{ acc: '5-105', d: 500_000 }, { acc: '1-104', k: 500_000 }],
      hint: 'Logikanya sama dengan bahan baku.',
      explain: 'Beban Perlengkapan Rp500.000 (debit), Perlengkapan Rp500.000 (kredit). Saldo Perlengkapan kini Rp700.000, sesuai dengan fisik di gudang.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 'a04',
      date: '31 Jan 2026',
      phase: 'penyesuaian',
      kind: 'memo',
      from: 'Dimas Pratama · Akuntan Senior',
      subject: 'Penyesuaian 4/5: Penyusutan peralatan',
      body: `Kita pakai metode garis lurus, tanpa nilai sisa:
• Mesin espresso + grinder: Rp18.000.000, umur 5 tahun
• Meja-kursi: Rp4.800.000, umur 4 tahun

Untuk penyederhanaan, keduanya disusutkan penuh untuk bulan Januari.`,
      answer: [{ acc: '5-106', d: 400_000 }, { acc: '1-202', k: 400_000 }],
      hint: 'Mesin: 18 juta ÷ 60 bulan. Meja-kursi: 4,8 juta ÷ 48 bulan. Jumlahkan. Ingat: yang dikredit bukan akun Peralatan langsung, tapi akun kontranya.',
      explain:
        'Beban Penyusutan Rp400.000 (Rp300.000 + Rp100.000) didebit, Akumulasi Penyusutan Peralatan dikredit. Kenapa tidak langsung mengkredit Peralatan? Supaya **harga perolehan asli tetap terlihat** di neraca, dan pembaca bisa memperkirakan umur aset dari besar akumulasinya.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
    {
      id: 'a05',
      date: '31 Jan 2026',
      phase: 'penyesuaian',
      kind: 'memo',
      from: 'Dimas Pratama · Akuntan Senior',
      subject: 'Penyesuaian 5/5: Upah part-timer yang belum dibayar',
      body: 'Bima, part-timer akhir pekan, bekerja 4 hari di minggu terakhir Januari dengan upah Rp150.000/hari. Upahnya baru dibayar tanggal 5 Februari.',
      answer: [{ acc: '5-102', d: 600_000 }, { acc: '2-102', k: 600_000 }],
      hint: 'Jasanya sudah dinikmati di Januari, jadi bebannya milik Januari, meskipun uangnya keluar di Februari.',
      explain:
        'Beban Gaji Rp600.000 (debit), Utang Gaji Rp600.000 (kredit). Ini **beban akrual (accrued expense)**. Tanpa penyesuaian ini, laba Januari akan terlalu besar dan laba Februari terlalu kecil. Itulah **prinsip pengaitan (matching)**.',
      concept: 'basis-akrual-dan-penyesuaian',
    },
  ],
  exam: [
    { id: 'e1', kind: 'number', q: 'Berapa laba bersih Kedai Kopi Senja bulan Januari 2026?', answer: 2_350_000, explain: 'Pendapatan Rp15.500.000 (12,5 jt + 3 jt) − beban Rp13.150.000 (gaji 4,6 jt + bahan 3,8 jt + sewa 3 jt + utilitas 850 rb + perlengkapan 500 rb + penyusutan 400 rb) = Rp2.350.000.' },
    { id: 'e2', kind: 'number', q: 'Berapa saldo Kas per 31 Januari 2026?', answer: 26_150_000, explain: 'Rp50 jt − 18 jt − 9 jt − 1,8 jt − 1,2 jt + 5,8 jt − 3 jt + 2 jt − 1,5 jt − 4 jt − 0,85 jt + 1 jt + 6,7 jt = Rp26.150.000.' },
    { id: 'e3', kind: 'number', q: 'Berapa total aset di Laporan Posisi Keuangan per 31 Januari 2026?', answer: 58_450_000, explain: 'Kas 26,15 jt + Piutang 1 jt + Persediaan 2,2 jt + Perlengkapan 0,7 jt + Sewa dibayar di muka 6 jt + Peralatan 22,8 jt − Akumulasi penyusutan 0,4 jt = Rp58.450.000.' },
    { id: 'e4', kind: 'number', q: 'Berapa modal Ratna per 31 Januari 2026 (modal akhir)?', answer: 50_850_000, explain: 'Modal awal 0 + setoran 50 jt + laba 2,35 jt − prive 1,5 jt = Rp50.850.000.' },
    { id: 'e5', kind: 'choice', q: 'Bu Ratna kaget: "Kas kita Rp26 juta, tapi laba cuma Rp2,35 juta? Kok bisa beda jauh?" Penjelasan paling tepat adalah…', options: ['Ada kesalahan pencatatan, seharusnya kas = laba', 'Kas berasal dari banyak sumber selain laba (misalnya setoran modal dan utang), dan laba dihitung dengan basis akrual, bukan arus kas', 'Laba belum dikurangi pajak', 'Kas harus dikurangi prive dulu supaya sama dengan laba'], answer: 1, explain: 'Kas dipengaruhi setoran modal, pembelian aset, utang, dan prive. Laba mengukur kinerja (pendapatan − beban) dengan basis akrual. Keduanya menjawab pertanyaan berbeda, dan karena itu kita butuh laporan arus kas terpisah.' },
    { id: 'e6', kind: 'choice', q: 'Seandainya penyesuaian sewa (a01) lupa dibuat, apa dampaknya pada laporan Januari?', options: ['Laba terlalu kecil Rp3 juta, aset terlalu kecil Rp3 juta', 'Laba terlalu besar Rp3 juta, aset terlalu besar Rp3 juta', 'Laba benar, hanya neraca yang salah', 'Tidak berdampak karena kas tidak berubah'], answer: 1, explain: 'Beban kurang dicatat Rp3 juta, sehingga laba lebih saji Rp3 juta. Sewa dibayar di muka juga masih Rp9 juta (seharusnya Rp6 juta), sehingga aset lebih saji Rp3 juta.' },
    { id: 'e7', kind: 'choice', q: 'Di laporan mana Prive Ratna Rp1.500.000 muncul?', options: ['Laporan Laba Rugi, sebagai beban', 'Laporan Perubahan Modal, sebagai pengurang ekuitas', 'Laporan Posisi Keuangan, sebagai liabilitas', 'Tidak dilaporkan'], answer: 1, explain: 'Prive adalah distribusi kepada pemilik, bukan beban usaha, sehingga tidak mengurangi laba. Ia mengurangi ekuitas di Laporan Perubahan Modal.' },
    { id: 'e8', kind: 'choice', q: 'Kontrak barista baru tanggal 10 Januari (Rp3,5 juta/bulan mulai Februari) seharusnya…', options: ['Dijurnal sebagai Beban Gaji dan Utang Gaji Rp3,5 juta', 'Dijurnal sebagai Beban Gaji dibayar di muka', 'Tidak dijurnal karena belum ada pertukaran nilai ekonomi', 'Dijurnal setahun penuh Rp42 juta'], answer: 2, explain: 'Kontrak yang belum dilaksanakan kedua pihak (executory contract) tidak dicatat. Jika material, cukup diungkapkan.' },
  ],
};
