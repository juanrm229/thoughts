import type { Bank } from './types';
import { level0 } from './level-0';
import { level1 } from './level-1';
import { level2 } from './level-2';
import { level3 } from './level-3';
import { level4 } from './level-4';
import { level5 } from './level-5';

export const banks: Bank[] = [level0, level1, level2, level3, level4, level5];

// Pemeriksaan sederhana saat build: id unik dan jawaban pilihan ganda valid.
const seen = new Set<string>();
for (const b of banks) {
  for (const q of b.questions) {
    if (seen.has(q.id)) throw new Error(`ID soal ganda: ${q.id}`);
    seen.add(q.id);
    if (q.kind === 'pg' && (q.answer < 0 || q.answer >= q.options.length)) throw new Error(`Jawaban di luar opsi: ${q.id}`);
  }
}
