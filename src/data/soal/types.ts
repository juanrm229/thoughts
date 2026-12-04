// Bank soal per level. Tiga jenis soal:
// - pg     : pilihan ganda, dinilai otomatis
// - hitung : jawaban angka, dinilai otomatis dengan toleransi
// - kasus  : soal uraian/analisis; pelajar menulis jawaban lalu membandingkan dengan jawaban model

type Base = {
  id: string;
  part?: string; // id bagian modul (a, b, c, d), sama dengan frontmatter catatan
  note?: string; // slug catatan rujukan
  level: 1 | 2 | 3; // 1 = pemahaman, 2 = penerapan, 3 = analisis
  q: string; // teks soal (mendukung **tebal**, *miring*, baris baru)
  explain: string; // pembahasan
};

export type SoalPG = Base & { kind: 'pg'; options: string[]; answer: number };
export type SoalHitung = Base & { kind: 'hitung'; answer: number; tolerance?: number; unit?: string };
export type SoalKasus = Base & { kind: 'kasus'; model: string; rubric?: string[] };
export type Soal = SoalPG | SoalHitung | SoalKasus;

export type Bank = {
  slug: string; // dipakai di URL /akuntansi/soal/[slug]
  moduleId: string; // akt-0 ... akt-5
  intro: string;
  questions: Soal[];
};
