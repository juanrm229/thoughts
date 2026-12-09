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
    description:
      'Dari Thales sampai filsafat hari ini, mengikuti alur A History of Western Philosophy karya Bertrand Russell, lalu melampauinya: filsafat Islam, India, Tiongkok, Jepang, Afrika, Amerika, dan Nusantara, termasuk aliran dan tokoh yang jarang dibahas. Setiap tokoh dibaca dalam konteks zamannya, argumennya direkonstruksi, lalu diuji dengan kritik.',
    status: 'active',
    color: 'purple',
    modules: [
      {
        id: 'fil-0',
        level: 'Level 0',
        title: 'Pintu Masuk',
        description: 'Apa itu filsafat, cabang-cabangnya, peta sejarahnya di seluruh dunia, dan alat kerjanya: logika, kesesatan berpikir, serta cara membaca teks filsafat yang sulit.',
        parts: [
          { id: 'a', title: 'A · Apa dan mengapa' },
          { id: 'b', title: 'B · Alat berpikir' },
        ],
        planned: ['Apa Itu Filsafat?', 'Cabang-Cabang Filsafat dan Pertanyaan Besarnya', 'Peta Sejarah Filsafat Dunia', 'Logika: Anatomi Sebuah Argumen', 'Kesesatan Berpikir', 'Cara Membaca Teks Filsafat'],
      },
      {
        id: 'fil-1',
        level: 'Level 1',
        title: 'Yunani & Romawi Kuno',
        description: 'Seribu tahun yang melahirkan hampir semua pertanyaan filsafat Barat: dari para filsuf alam Miletos, Sokrates, Plato, dan Aristoteles, sampai mazhab-mazhab Helenistik dan Neoplatonisme. Mengikuti Buku Satu Russell, ditambah mazhab kecil yang biasanya dilewati.',
        parts: [
          { id: 'a', title: 'A · Para filsuf pra-Sokratik' },
          { id: 'b', title: 'B · Sokrates, Plato, Aristoteles' },
          { id: 'c', title: 'C · Helenistik & Romawi' },
        ],
        planned: ['Dari Mitos ke Logos', 'Mazhab Miletos: Thales, Anaximandros, Anaximenes', 'Pythagoras dan Kaum Pythagorean', 'Herakleitos: Segala Sesuatu Mengalir', 'Parmenides, Zeno, dan Mazhab Elea', 'Empedokles dan Anaxagoras', 'Atomisme: Leukippos dan Demokritos', 'Kaum Sofis', 'Sokrates', 'Plato I: Teori Ide dan Pengetahuan', 'Plato II: Jiwa, Negara, dan Cinta', 'Aristoteles I: Logika dan Metafisika', 'Aristoteles II: Alam, Jiwa, dan Seni', 'Aristoteles III: Etika dan Politik', 'Mazhab Sokratik Kecil: Sinis, Kirene, dan Megara', 'Skeptisisme Kuno: Pyrrho sampai Sextus Empiricus', 'Epikuros dan Lucretius', 'Stoikisme', 'Plotinos dan Neoplatonisme'],
      },
      {
        id: 'fil-2',
        level: 'Level 2',
        title: 'Abad Pertengahan: Kristen, Islam, Yahudi',
        description: 'Seribu tahun ketika filsafat hidup berdampingan dengan wahyu. Para Bapa Gereja, zaman keemasan falsafah Islam yang hanya diberi satu bab oleh Russell, filsafat Yahudi, dan skolastik sampai para mistikus spekulatif.',
        parts: [
          { id: 'a', title: 'A · Patristik & awal Abad Pertengahan' },
          { id: 'b', title: 'B · Falsafah & kalam di dunia Islam' },
          { id: 'c', title: 'C · Filsafat Yahudi & skolastik Latin' },
        ],
        planned: ['Athena dan Yerusalem: Filsafat Bertemu Iman', 'Agustinus', 'Boethius, Pseudo-Dionysius, dan Eriugena', "Kalam dan Falsafah Awal: Mu'tazilah, Asy'ariyah, al-Kindi, ar-Razi", 'Al-Farabi dan Ibnu Sina', 'Al-Ghazali dan Ibnu Rusyd', 'Ibnu Tufail, Suhrawardi, dan Ibnu Arabi', 'Ibnu Khaldun dan Mulla Sadra', 'Filsafat Yahudi: Saadia sampai Maimonides', 'Anselmus, Abelardus, dan Masalah Universalia', 'Thomas Aquinas', 'Bonaventura, Duns Scotus, dan Ockham', 'Mistisisme Spekulatif: Eckhart dan Cusanus'],
      },
      {
        id: 'fil-3',
        level: 'Level 3',
        title: 'Renaisans sampai Kant',
        description: 'Kelahiran filsafat modern: humanisme, Machiavelli, Reformasi, revolusi ilmiah, perdebatan besar rasionalisme dan empirisme, Pencerahan, sampai Kant yang mencoba mendamaikan keduanya.',
        parts: [
          { id: 'a', title: 'A · Renaisans, Reformasi & sains baru' },
          { id: 'b', title: 'B · Rasionalisme' },
          { id: 'c', title: 'C · Empirisme & Pencerahan' },
          { id: 'd', title: 'D · Kant' },
        ],
        planned: ['Humanisme Renaisans', 'Machiavelli', 'Erasmus, More, dan Reformasi', 'Montaigne, Bruno, Bacon, dan Revolusi Ilmiah', 'Hobbes', 'Descartes', 'Spinoza', 'Leibniz', 'Pascal, Malebranche, dan Para Perempuan Kartesian', 'Locke', 'Berkeley', 'Hume', 'Pencerahan: Voltaire, Diderot, Smith, Reid, dan Vico', 'Rousseau', 'Wollstonecraft dan Akar Feminisme', 'Kant I: Kritik atas Akal Budi Murni', 'Kant II: Moral, Keindahan, dan Perdamaian'],
      },
      {
        id: 'fil-4',
        level: 'Level 4',
        title: 'Abad ke-19',
        description: 'Idealisme Jerman dan para pemberontaknya: Hegel, Schopenhauer, Kierkegaard, Marx, dan Nietzsche; utilitarianisme dan positivisme di Inggris dan Prancis; pragmatisme Amerika, filsafat hidup, dan filsafat Rusia.',
        parts: [
          { id: 'a', title: 'A · Idealisme & reaksinya' },
          { id: 'b', title: 'B · Masyarakat, ilmu & nilai' },
          { id: 'c', title: 'C · Dunia baru di pinggiran Eropa' },
        ],
        planned: ['Romantisisme, Fichte, dan Schelling', 'Hegel', 'Schopenhauer', 'Kierkegaard', 'Kaum Hegelian Muda: Feuerbach dan Stirner', 'Marx dan Engels', 'Utilitarianisme: Bentham, Mill, Sidgwick', 'Positivisme dan Darwinisme: Comte, Spencer, Darwin', 'Nietzsche', 'Transendentalisme dan Pragmatisme: Emerson, Peirce, James, Dewey', 'Filsafat Hidup: Dilthey dan Bergson', 'Filsafat Rusia: Dostoyevsky, Tolstoy, Solovyov, dan Kosmisme'],
      },
      {
        id: 'fil-5',
        level: 'Level 5',
        title: 'Abad ke-20: Tradisi Analitik',
        description: 'Revolusi logika yang ikut dikobarkan Russell sendiri, lalu filsafat bahasa, ilmu, pikiran, pengetahuan, etika, dan politik di dunia berbahasa Inggris.',
        parts: [
          { id: 'a', title: 'A · Revolusi logika & bahasa' },
          { id: 'b', title: 'B · Ilmu, pikiran & pengetahuan' },
          { id: 'c', title: 'C · Etika, politik & metafisika' },
        ],
        planned: ['Frege dan Revolusi Logika', 'Russell dan Moore: Pemberontakan terhadap Idealisme', 'Wittgenstein Awal: Tractatus', 'Lingkaran Wina dan Positivisme Logis', 'Wittgenstein Akhir dan Filsafat Bahasa Sehari-hari', 'Quine, Davidson, Kripke, dan Lewis', 'Filsafat Ilmu: Popper, Kuhn, Lakatos, Feyerabend', 'Filsafat Pikiran: dari Behaviorisme ke Masalah Sulit Kesadaran', 'Epistemologi Kontemporer', 'Etika Abad ke-20: Metaetika dan Kebangkitan Etika Keutamaan', 'Filsafat Politik Kontemporer: Rawls, Nozick, dan Para Pengkritiknya', 'Whitehead dan Filsafat Proses'],
      },
      {
        id: 'fil-6',
        level: 'Level 6',
        title: 'Abad ke-20: Tradisi Kontinental',
        description: 'Fenomenologi, eksistensialisme, teori kritis, hermeneutika, strukturalisme, pascastrukturalisme, filsafat feminis, sampai perdebatan filsafat yang paling baru.',
        parts: [
          { id: 'a', title: 'A · Fenomenologi & eksistensialisme' },
          { id: 'b', title: 'B · Teori kritis, hermeneutika & struktur' },
          { id: 'c', title: 'C · Pascastrukturalisme & kontemporer' },
        ],
        planned: ['Brentano, Meinong, dan Husserl', 'Heidegger', 'Eksistensialisme: Sartre, Beauvoir, Jaspers, Marcel', 'Camus dan Absurdisme', 'Merleau-Ponty, Levinas, Weil, dan Stein', 'Mazhab Frankfurt', 'Hannah Arendt', 'Hermeneutika: Schleiermacher sampai Ricoeur', 'Strukturalisme', 'Foucault', 'Derrida dan Dekonstruksi', 'Deleuze, Lyotard, Baudrillard, dan Pascastrukturalisme', 'Filsafat Feminis', 'Filsafat Mutakhir: Realisme Spekulatif sampai Pascahumanisme'],
      },
      {
        id: 'fil-7',
        level: 'Level 7',
        title: 'Asia, Afrika, Amerika & Nusantara',
        description: 'Tradisi-tradisi yang tidak ada di buku Russell: darsana India dan Buddhisme, filsafat Tiongkok dan Jepang, filsafat Afrika dan Amerika, serta pemikiran Nusantara dari serat Jawa, tasawuf Melayu, sampai Tan Malaka dan Driyarkara.',
        parts: [
          { id: 'a', title: 'A · India' },
          { id: 'b', title: 'B · Tiongkok & Jepang' },
          { id: 'c', title: 'C · Afrika & Amerika' },
          { id: 'd', title: 'D · Nusantara' },
        ],
        planned: ['Veda dan Upanisad', 'Enam Darsana Astika', 'Buddhisme Awal dan Abhidharma', 'Madhyamaka, Yogacara, dan Logika Buddhis', 'Jainisme, Carvaka, dan Ajivika', 'Konfusius, Mencius, dan Xunzi', 'Laozi dan Zhuangzi', 'Mozi, Mazhab Nama, dan Legalisme', 'Neo-Konfusianisme: Zhu Xi dan Wang Yangming', 'Zen, Dogen, dan Mazhab Kyoto', 'Filsafat Afrika: Zera Yacob, Amo, Ubuntu, Wiredu', 'Filsafat Amerika: Nahua, Pembebasan, dan Freire', 'Filsafat Jawa: Wedhatama, Wulangreh, Ranggawarsita', 'Tasawuf Nusantara: Hamzah Fansuri dan Polemik Wujudiyah', 'Ki Ageng Suryomentaram dan Kawruh Jiwa', 'Pemikiran Indonesia Modern: Tan Malaka sampai Driyarkara'],
      },
      {
        id: 'fil-8',
        level: 'Level 8',
        title: 'Masalah-Masalah Filsafat',
        description: 'Setelah menelusuri sejarahnya, pertanyaan-pertanyaan besar dibahas secara tematik seperti di The Problems of Philosophy karya Russell: pengetahuan, realitas, waktu, kebebasan, diri, Tuhan, makna hidup, keindahan, paradoks, dan kecerdasan buatan.',
        parts: [
          { id: 'a', title: 'A · Pengetahuan & realitas' },
          { id: 'b', title: 'B · Pikiran, diri & kebebasan' },
          { id: 'c', title: 'C · Nilai & makna' },
          { id: 'd', title: 'D · Logika, matematika & batas' },
        ],
        planned: ['Penampakan dan Kenyataan', 'Masalah Induksi', 'Universalia dan Benda Abstrak', 'Kausalitas', 'Waktu', 'Kehendak Bebas', 'Identitas Diri', 'Keberadaan Tuhan dan Masalah Kejahatan', 'Makna Hidup dan Kematian', 'Estetika: Keindahan dan Seni', 'Etika Terapan', 'Filsafat Matematika', 'Paradoks-Paradoks Besar', 'Filsafat Teknologi dan Kecerdasan Buatan', 'Nilai Filsafat'],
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
