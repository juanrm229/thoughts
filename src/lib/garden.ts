// Helper saat build: urutan catatan, backlink, data graph, indeks pencarian & kartu.
import { getCollection, type CollectionEntry } from 'astro:content';
import { subjects } from '../data/subjects';

export type Note = CollectionEntry<'notes'>;

const LINK_RE = /\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g;

export function outgoing(note: Note): string[] {
  const body = note.body ?? '';
  return [...new Set([...body.matchAll(LINK_RE)].map((m) => m[1].trim()))];
}

const moduleOrder = new Map(subjects.flatMap((s) => s.modules.map((m, i) => [m.id, i] as const)));

export async function allNotes(): Promise<Note[]> {
  const notes = await getCollection('notes');
  return notes.sort(
    (a, b) =>
      (moduleOrder.get(a.data.module) ?? 99) - (moduleOrder.get(b.data.module) ?? 99) ||
      a.data.order - b.data.order,
  );
}

export async function backlinksMap() {
  const notes = await allNotes();
  const map = new Map<string, Note[]>();
  for (const n of notes) {
    for (const target of outgoing(n)) {
      if (!map.has(target)) map.set(target, []);
      map.get(target)!.push(n);
    }
  }
  return map;
}

export async function graphData() {
  const notes = await allNotes();
  const ids = new Set(notes.map((n) => n.id));
  const nodes = notes.map((n) => ({
    id: n.id,
    title: n.data.title,
    icon: n.data.icon,
    subject: n.data.subject,
    module: n.data.module,
    cards: n.data.cards.length,
  }));
  const links = notes.flatMap((n) =>
    outgoing(n)
      .filter((t) => ids.has(t) && t !== n.id)
      .map((t) => ({ source: n.id, target: t })),
  );
  return { nodes, links };
}

export function cardId(noteId: string, q: string) {
  let h = 5381;
  for (let i = 0; i < q.length; i++) h = ((h << 5) + h + q.charCodeAt(i)) | 0;
  return `${noteId}:${(h >>> 0).toString(36)}`;
}

export async function allCards() {
  const notes = await allNotes();
  return notes.flatMap((n) =>
    n.data.cards.map((c) => ({
      id: cardId(n.id, c.q),
      q: c.q,
      a: c.a,
      noteId: n.id,
      noteTitle: n.data.title,
      subject: n.data.subject,
    })),
  );
}

export async function searchIndex() {
  const notes = await allNotes();
  const subj = new Map(subjects.map((s) => [s.id, s.name]));
  return notes.map((n) => ({
    id: n.id,
    title: n.data.title,
    icon: n.data.icon,
    summary: n.data.summary,
    tags: n.data.tags,
    subject: subj.get(n.data.subject) ?? n.data.subject,
    text: (n.body ?? '')
      .replace(/^import .*$/gm, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[#*_>`\[\]|]/g, ' ')
      .replace(/\s+/g, ' ')
      .slice(0, 6000),
  }));
}

export function readingMinutes(note: Note) {
  const words = (note.body ?? '').split(/\s+/).length;
  return note.data.readingMinutes ?? Math.max(1, Math.round(words / 200));
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
