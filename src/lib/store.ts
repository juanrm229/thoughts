// Penyimpanan progres belajar di browser (localStorage) + penjadwal spaced repetition.
// Semua data milikmu sendiri; bisa diekspor/impor sebagai JSON.

export type CardState = {
  reps: number; // berapa kali berhasil diingat berturut-turut
  interval: number; // hari
  ease: number; // faktor kemudahan
  due: number; // timestamp ms
  lapses: number; // berapa kali lupa
  last: number;
};

export type Capture = { id: string; text: string; ts: number; done?: boolean };

export type Store = {
  cards: Record<string, CardState>;
  read: Record<string, number>;
  feynman: Record<string, string>;
  captures: Capture[];
  sim: Record<string, unknown>;
  log: Record<string, number>; // tanggal (YYYY-MM-DD) -> jumlah review
  soal: Record<string, SoalState>; // id soal -> hasil latihan bank soal
};

/** Hasil terakhir sebuah soal: 0 = salah, 1 = sebagian, 2 = benar. */
export type SoalState = { tries: number; correct: number; last: 0 | 1 | 2; ts: number };

const KEY = 'tanam:v1';
const empty = (): Store => ({ cards: {}, read: {}, feynman: {}, captures: [], sim: {}, log: {}, soal: {} });

export function load(): Store {
  if (typeof localStorage === 'undefined') return empty();
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return empty();
  }
}

export function save(s: Store) {
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent('tanam:change'));
}

export function update(fn: (s: Store) => void) {
  const s = load();
  fn(s);
  save(s);
  return s;
}

const DAY = 86_400_000;
export const today = () => new Date().toISOString().slice(0, 10);

export type Grade = 1 | 2 | 3 | 4; // Lupa, Sulit, Bisa, Mudah

/** Varian sederhana SM-2: jeda bertambah setiap kali berhasil diingat. */
export function schedule(prev: CardState | undefined, grade: Grade, now = Date.now()): CardState {
  const s: CardState = prev ? { ...prev } : { reps: 0, interval: 0, ease: 2.5, due: now, lapses: 0, last: now };
  if (grade === 1) {
    s.reps = 0;
    s.lapses += 1;
    s.ease = Math.max(1.3, s.ease - 0.2);
    s.interval = 0;
    s.due = now + 10 * 60_000; // muncul lagi 10 menit kemudian
  } else {
    if (grade === 2) {
      s.interval = s.reps === 0 ? 1 : Math.max(1, Math.round(s.interval * 1.2));
      s.ease = Math.max(1.3, s.ease - 0.15);
    } else if (grade === 3) {
      s.interval = s.reps === 0 ? 1 : s.reps === 1 ? 3 : Math.round(s.interval * s.ease);
    } else {
      s.interval = s.reps === 0 ? 4 : Math.round(Math.max(s.interval, 1) * s.ease * 1.3);
      s.ease += 0.15;
    }
    s.reps += 1;
    s.due = now + s.interval * DAY;
  }
  s.last = now;
  return s;
}

/** Perkiraan jeda berikutnya, untuk label tombol. */
export function preview(prev: CardState | undefined, grade: Grade) {
  const next = schedule(prev, grade, 0);
  if (grade === 1) return '10 mnt';
  return next.interval >= 30 ? `${Math.round(next.interval / 30)} bln` : `${next.interval} hr`;
}

export type Stage = 'benih' | 'tunas' | 'tumbuh' | 'pohon';

export const STAGES: Record<Stage, { icon: string; label: string; hint: string }> = {
  benih: { icon: '🌰', label: 'Benih', hint: 'Belum disentuh' },
  tunas: { icon: '🌱', label: 'Tunas', hint: 'Sudah dibaca & dijelaskan ulang' },
  tumbuh: { icon: '🌿', label: 'Tumbuh', hint: 'Semua kartu pernah berhasil diingat' },
  pohon: { icon: '🌳', label: 'Pohon', hint: 'Semua kartu bertahan ≥ 21 hari' },
};

/** Tahap penguasaan sebuah catatan, dihitung dari progres belajarmu (bukan dari tulisan). */
export function stageOf(s: Store, noteId: string, cardIds: string[]): Stage {
  const states = cardIds.map((id) => s.cards[id]);
  const touched = !!s.read[noteId] || states.some(Boolean);
  if (!touched) return 'benih';
  if (cardIds.length && states.every((c) => c && c.interval >= 21)) return 'pohon';
  if (cardIds.length && states.every((c) => c && c.reps >= 1)) return 'tumbuh';
  return 'tunas';
}

export function useStore<T>(select: (s: Store) => T, React: typeof import('react')): T | null {
  const [val, setVal] = React.useState<T | null>(null);
  React.useEffect(() => {
    const on = () => setVal(select(load()));
    on();
    window.addEventListener('tanam:change', on);
    window.addEventListener('storage', on);
    return () => {
      window.removeEventListener('tanam:change', on);
      window.removeEventListener('storage', on);
    };
  }, []);
  return val;
}

/** Format teks kartu: **tebal**, *miring*, `kode`, baris baru. */
export function inlineMd(t: string) {
  return t
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br/>');
}
