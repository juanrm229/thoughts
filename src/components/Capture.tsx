import React, { useState } from 'react';
import { update, useStore } from '../lib/store';

const KINDS = [
  { k: '❓', label: 'Pertanyaan' },
  { k: '💡', label: 'Ide' },
  { k: '📖', label: 'Kutipan' },
  { k: '🔗', label: 'Koneksi' },
];

export default function Capture({ compact = false }: { compact?: boolean }) {
  const items = useStore((s) => s.captures, React) ?? [];
  const [text, setText] = useState('');
  const [kind, setKind] = useState('❓');
  const [showDone, setShowDone] = useState(false);

  const add = () => {
    if (!text.trim()) return;
    update((s) => void s.captures.unshift({ id: crypto.randomUUID(), text: `${kind} ${text.trim()}`, ts: Date.now() }));
    setText('');
  };

  const visible = items.filter((i) => showDone || !i.done).slice(0, compact ? 4 : undefined);
  const open = items.filter((i) => !i.done).length;

  return (
    <div>
      <div style={{ border: '1px solid var(--border-2)', borderRadius: 10, background: 'var(--bg-elev)', overflow: 'hidden' }}>
        <textarea
          className="field"
          style={{ border: 'none', boxShadow: 'none', minHeight: compact ? 70 : 100, borderRadius: 0 }}
          placeholder="Apa yang baru saja terlintas? Pertanyaan, ide, kutipan, koneksi antar-ilmu…  (⌘↵ untuk simpan)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => (e.metaKey || e.ctrlKey) && e.key === 'Enter' && add()}
        />
        <div style={{ display: 'flex', gap: 4, padding: '6px 8px', borderTop: '1px solid var(--border)', background: 'var(--bg-side)', alignItems: 'center', flexWrap: 'wrap' }}>
          {KINDS.map((k) => (
            <button key={k.k} className={`btn sm ${kind === k.k ? '' : 'ghost'}`} onClick={() => setKind(k.k)}>
              {k.k} {k.label}
            </button>
          ))}
          <button className="btn sm dark" style={{ marginLeft: 'auto' }} onClick={add} disabled={!text.trim()}>
            Tangkap
          </button>
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        {visible.map((i) => (
          <div key={i.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '9px 2px', borderBottom: '1px solid var(--border)' }}>
            <input
              type="checkbox"
              checked={!!i.done}
              title="Sudah diolah menjadi catatan atau terjawab"
              style={{ marginTop: 6 }}
              onChange={() => update((s) => { const c = s.captures.find((x) => x.id === i.id); if (c) c.done = !c.done; })}
            />
            <div style={{ flex: 1, textDecoration: i.done ? 'line-through' : undefined, color: i.done ? 'var(--text-3)' : undefined, whiteSpace: 'pre-wrap', fontSize: 15.5 }}>
              {i.text}
              <div className="mono faint" style={{ fontSize: 11 }}>{new Date(i.ts).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</div>
            </div>
            {!compact && (
              <button className="icon-btn" title="Hapus" onClick={() => update((s) => void (s.captures = s.captures.filter((x) => x.id !== i.id)))}>
                ✕
              </button>
            )}
          </div>
        ))}
        {items.length === 0 && <p className="faint" style={{ fontSize: 14 }}>Kotak masuk kosong. Pikiran yang tertangkap tidak akan hilang.</p>}
      </div>
      {!compact && items.some((i) => i.done) && (
        <button className="btn ghost sm" style={{ marginTop: 10 }} onClick={() => setShowDone(!showDone)}>
          {showDone ? 'Sembunyikan yang selesai' : 'Tampilkan yang selesai'}
        </button>
      )}
      {compact && open > 4 && <a href="/tangkap" className="muted" style={{ fontSize: 13 }}>Lihat semua ({open}) →</a>}
    </div>
  );
}
