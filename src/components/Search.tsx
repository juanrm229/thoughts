import { useEffect, useMemo, useRef, useState } from 'react';

type Item = { id: string; title: string; icon: string; summary: string; tags: string[]; subject: string; text: string };

const PAGES = [
  { url: '/review', icon: '🔁', title: 'Review hari ini', sub: 'Kartu spaced repetition yang jatuh tempo' },
  { url: '/tangkap', icon: '📥', title: 'Tangkap', sub: 'Kotak masuk ide & pertanyaan' },
  { url: '/akuntansi/simulasi', icon: '🏢', title: 'Kantor Simulasi', sub: 'Akuntansi · praktik di PT Kopi Senja' },
  { url: '/graph', icon: '🕸️', title: 'Graph', sub: 'Peta hubungan antar-catatan' },
  { url: '/timeline', icon: '⏳', title: 'Timeline', sub: 'Sejarah lintas ilmu' },
  { url: '/pustaka', icon: '📚', title: 'Pustaka', sub: 'Buku & sumber rujukan' },
  { url: '/metode', icon: '🧭', title: 'Metode TANAM', sub: 'Cara kebun ini membuatmu benar-benar paham' },
];

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function highlight(text: string, q: string) {
  if (!q) return text;
  const i = norm(text).indexOf(norm(q));
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

function snippet(text: string, q: string) {
  const i = norm(text).indexOf(norm(q));
  if (i < 0) return '';
  const start = Math.max(0, i - 50);
  return (start > 0 ? '…' : '') + text.slice(start, i + q.length + 70) + '…';
}

export default function Search({ index }: { index: Item[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
      if (e.key === '/' && !(e.target as HTMLElement).closest('input,textarea,select')) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('[data-open-search]')) setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ('');
      setSel(0);
      setTimeout(() => input.current?.focus(), 10);
    }
  }, [open]);

  const results = useMemo(() => {
    const nq = norm(q.trim());
    if (!nq) {
      return [
        ...PAGES.map((p) => ({ ...p, snip: '' })),
        ...index.slice(0, 6).map((n) => ({ url: `/catatan/${n.id}`, icon: n.icon, title: n.title, sub: n.subject, snip: '' })),
      ];
    }
    const words = nq.split(/\s+/);
    const scored = index
      .map((n) => {
        const t = norm(n.title), s = norm(n.summary), g = norm(n.tags.join(' ')), x = norm(n.text);
        let score = 0;
        for (const w of words) {
          if (t.includes(w)) score += 10;
          else if (g.includes(w)) score += 6;
          else if (s.includes(w)) score += 4;
          else if (x.includes(w)) score += 1;
          else return null;
        }
        if (t.startsWith(nq)) score += 8;
        return { n, score };
      })
      .filter(Boolean)
      .sort((a, b) => b!.score - a!.score) as { n: Item; score: number }[];
    const pages = PAGES.filter((p) => norm(p.title + ' ' + p.sub).includes(nq)).map((p) => ({ ...p, snip: '' }));
    return [
      ...pages,
      ...scored.map(({ n }) => ({
        url: `/catatan/${n.id}`,
        icon: n.icon,
        title: n.title,
        sub: n.subject,
        snip: norm(n.title).includes(nq) ? n.summary : snippet(n.text, q.trim()) || n.summary,
      })),
    ];
  }, [q, index]);

  if (!open) return null;

  const go = (url: string) => (window.location.href = url);

  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="palette" role="dialog" aria-label="Cari">
        <input autoFocus
          ref={input}
          value={q}
          placeholder="Cari catatan, konsep, halaman…"
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === 'Enter' && results[sel]) go(results[sel].url);
          }}
        />
        <div className="palette-list">
          {results.length === 0 && <div style={{ padding: 18, color: 'var(--text-3)' }}>Belum ada yang cocok. Mungkin ini benih baru untuk ditanam? 🌰</div>}
          {results.map((r, i) => (
            <a key={r.url} href={r.url} className={`palette-item${i === sel ? ' sel' : ''}`} onMouseEnter={() => setSel(i)}>
              <span className="pi-icon">{r.icon}</span>
              <span>
                <div className="pi-title">{highlight(r.title, q.trim())}</div>
                <div className="pi-sub">{r.snip ? highlight(r.snip, q.trim()) : r.sub}</div>
              </span>
            </a>
          ))}
        </div>
        <div className="palette-foot">
          <span><kbd>↑↓</kbd> pilih</span>
          <span><kbd>↵</kbd> buka</span>
          <span><kbd>esc</kbd> tutup</span>
        </div>
      </div>
    </div>
  );
}
