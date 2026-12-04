// Peta seluruh ilmu di kebun. Setiap subjek punya modul berjenjang (kurikulum spiral).
// `planned` = topik yang sudah direncanakan tapi belum ditulis (tampil sebagai 🌰 "akan ditanam").

export type Module = {
  id: string;
  level: string;
  title: string;
  description: string;
  planned?: string[];
  // Bagian di dalam modul (opsional). Catatan memilih bagian lewat frontmatter `part`.
  parts?: { id: string; title: string }[];
};

// Ruang praktik milik satu ilmu (misalnya Kantor Simulasi untuk Akuntansi).
export type Space = { href: string; icon: string; label: string; description: string };

export type Subject = {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  status: 'active' | 'planned';
  color: string; // nama warna callout ala Notion
  spaces?: Space[];
  modules: Module[];
};

export const subjects: Subject[] = [
  {
    id: 'akuntansi',
    name: 'Akuntansi',
    icon: '📒',
    tagline: 'Bahasa bisnis: dari token tanah liat sampai laporan konsolidasi.',
    description:
      'Belajar akuntansi dari akar sejarahnya sampai tingkat mahir, mengacu ke PSAK (Indonesia) dan IFRS (internasional) sekaligus. Setiap konsep langsung dipraktikkan di simulasi kantor PT Kopi Senja.',
    status: 'active',
    color: 'yellow',
    spaces: [
      {
        href: '/akuntansi/simulasi',
        icon: '🏢',
        label: 'Kantor Simulasi',
        description: 'Bekerja di perusahaan fiktif PT Kopi Senja: menjurnal dokumen sumber, menyusun laporan, dan naik jabatan setiap lulus penilaian kinerja.',
      },
      {
        href: '/akuntansi/soal',
        icon: '📝',
        label: 'Bank Soal',
        description: 'Ratusan soal per level: pilihan ganda, hitungan, dan kasus, dengan pembahasan, mode ujian, dan pengulangan soal yang salah.',
      },
    ],
    modules: [
      {
        id: 'akt-0',
        level: 'Level 0',
        title: 'Akar Sejarah',
        description:
          'Kenapa manusia mencatat? Perjalanan 10.000 tahun dari token Mesopotamia, pembukuan berpasangan Venesia, sampai standar global hari ini.',
      },
      {
        id: 'akt-1',
        level: 'Level 1',
        title: 'Fondasi',
        description:
          'Setara Pengantar Akuntansi 1 & 2 di perguruan tinggi: bahasa dan kerangka akuntansi, siklus akuntansi perusahaan jasa dari dokumen sampai jurnal pembalik, lalu sistem pencatatan, pengendalian kas, dan siklus perusahaan dagang. Ditutup dua studi kasus siklus penuh.',
        parts: [
          { id: 'a', title: 'A · Bahasa & kerangka' },
          { id: 'b', title: 'B · Siklus perusahaan jasa' },
          { id: 'c', title: 'C · Sistem, kas & perusahaan dagang' },
        ],
      },
      {
        id: 'akt-2',
        level: 'Level 2',
        title: 'Akuntansi Keuangan Menengah',
        description:
          'Setara Akuntansi Keuangan Menengah 1 & 2 (Intermediate Accounting). Pos demi pos laporan keuangan dibahas dengan PSAK dan IFRS: pengakuan, pengukuran, penyajian, pengungkapan, dan pertimbangan di baliknya. Setiap catatan memakai kasus PT Kopi Senja Nusantara yang terus bertumbuh.',
        parts: [
          { id: 'a', title: 'A · Kerangka & aset lancar' },
          { id: 'b', title: 'B · Aset tidak lancar & aset khusus' },
          { id: 'c', title: 'C · Liabilitas, ekuitas & instrumen keuangan' },
          { id: 'd', title: 'D · Pendapatan, pajak, arus kas & pelaporan' },
        ],
        planned: [
        ],
      },
      {
        id: 'akt-3',
        level: 'Level 3',
        title: 'Spesialisasi',
        description: 'Akuntansi biaya & manajerial, perpajakan Indonesia, pengendalian, audit, fraud & etika, sistem informasi akuntansi, Excel, dan studi kasus terpadu.',
        parts: [
          { id: 'a', title: 'A · Akuntansi biaya & manajerial' },
          { id: 'b', title: 'B · Perpajakan Indonesia' },
          { id: 'c', title: 'C · Pengendalian, audit, fraud & etika' },
          { id: 'd', title: 'D · Sistem, alat kerja & studi kasus' },
        ],
        planned: [],
      },
      {
        id: 'akt-4',
        level: 'Level 4',
        title: 'Mahir',
        description: 'Akuntansi grup, valuta asing, derivatif & lindung nilai, analisis laporan keuangan, manajemen keuangan & valuasi, serta pelaporan mutakhir (PSAK 118, keberlanjutan).',
        parts: [
          { id: 'a', title: 'A · Akuntansi grup' },
          { id: 'b', title: 'B · Valuta asing & instrumen keuangan lanjutan' },
          { id: 'c', title: 'C · Analisis, manajemen keuangan & valuasi' },
          { id: 'd', title: 'D · Pelaporan mutakhir & studi kasus' },
        ],
        planned: [],
      },
      {
        id: 'akt-5',
        level: 'Level 5',
        title: 'Sektor Khusus & Profesi',
        description: 'Akuntansi pemerintahan, nirlaba, koperasi, dan syariah; kekhasan akuntansi di industri ritel, perbankan, konstruksi, startup, dan tambang; teori akuntansi; serta peta karier dan sertifikasi.',
        parts: [
          { id: 'a', title: 'A · Sektor publik, nirlaba & koperasi' },
          { id: 'b', title: 'B · Akuntansi syariah' },
          { id: 'c', title: 'C · Akuntansi di industri' },
          { id: 'd', title: 'D · Teori akuntansi & profesi' },
        ],
        planned: [],
      },
    ],
  },
  {
    id: 'sejarah',
    name: 'Sejarah',
    icon: '🏛️',
    tagline: 'Lensa yang menghubungkan semua ilmu.',
    description:
      'Sejarah peradaban, ekonomi dan gagasan. Sementara ini sejarah sudah hadir di setiap subjek (bagian “Asal-usul” dan halaman Timeline).',
    status: 'planned',
    color: 'brown',
    modules: [
      {
        id: 'sej-0',
        level: 'Rencana',
        title: 'Peta Besar',
        description: 'Kerangka kronologis peradaban.',
        planned: ['Revolusi Neolitikum', 'Peradaban sungai besar', 'Jalur Sutra & Nusantara', 'Revolusi ilmiah & industri'],
      },
    ],
  },
  {
    id: 'filsafat',
    name: 'Filsafat',
    icon: '🦉',
    tagline: 'Cara berpikir tentang cara berpikir.',
    description: 'Dari pra-Sokratik sampai filsafat kontemporer, ditelusuri secara historis.',
    status: 'planned',
    color: 'purple',
    modules: [
      {
        id: 'fil-0',
        level: 'Rencana',
        title: 'Pengantar',
        description: 'Cabang-cabang filsafat dan pertanyaan besarnya.',
        planned: ['Epistemologi', 'Etika', 'Logika', 'Metafisika', 'Stoikisme'],
      },
    ],
  },
  {
    id: 'psikologi',
    name: 'Psikologi',
    icon: '🧠',
    tagline: 'Memahami pikiran, termasuk cara kita belajar.',
    description: 'Psikologi kognitif, perilaku, sosial, dan sains belajar yang menjadi dasar kebun ini.',
    status: 'planned',
    color: 'pink',
    modules: [
      {
        id: 'psi-0',
        level: 'Rencana',
        title: 'Pengantar',
        description: 'Sejarah dan aliran psikologi.',
        planned: ['Memori & lupa', 'Bias kognitif', 'Motivasi', 'Psikologi perkembangan'],
      },
    ],
  },
  {
    id: 'matematika',
    name: 'Matematika',
    icon: '∑',
    tagline: 'Bahasa alam semesta.',
    description: 'Dari aritmetika sampai kalkulus dan statistik, dengan sejarah setiap penemuannya.',
    status: 'planned',
    color: 'blue',
    modules: [
      {
        id: 'mat-0',
        level: 'Rencana',
        title: 'Pengantar',
        description: 'Fondasi matematika.',
        planned: ['Sejarah bilangan', 'Aljabar', 'Kalkulus', 'Probabilitas & statistik'],
      },
    ],
  },
];

export const subjectById = (id: string) => subjects.find((s) => s.id === id);
export const moduleById = (id: string) =>
  subjects.flatMap((s) => s.modules.map((m) => ({ ...m, subject: s }))).find((m) => m.id === id);
