import React, { useMemo, useState } from 'react';
import Flashcard, { type CardData } from './Flashcard';
import { load, save, schedule, today, update, useStore, type Grade, type Store } from '../lib/store';

type C = CardData & { subject: string };
const NEW_PER_SESSION = 15;

function streak(log: Record<string, number>) {
  let n = 0;
  const d = new Date();
  if (!log[d.toISOString().slice(0, 10)]) d.setDate(d.getDate() - 1);
  while (log[d.toISOString().slice(0, 10)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function Heatmap({ log }: { log: Record<string, number> }) {
  const days: { k: string; v: number }[] = [];
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 7 * 26 - end.getDay());
  for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const k = d.toISOString().slice(0, 10);
    days.push({ k, v: log[k] || 0 });
  }
  return (
    <div className="heat" aria-label="Aktivitas review 6 bulan terakhir">
      {days.map((d) => (
        <i key={d.k} title={`${d.k}: ${d.v} review`} className={d.v === 0 ? '' : d.v < 10 ? 'l1' : d.v < 30 ? 'l2' : 'l3'} />
      ))}
    </div>
  );
}

export default function Review({ cards }: { cards: C[] }) {
  const store = useStore((s) => s, React);
  const [subject, setSubject] = useState('semua');
  const [queue, setQueue] = useState<C[] | null>(null);
  const [pos, setPos] = useState(0);
  const [done, setDone] = useState(0);

  const subjects = useMemo(() => ['semua', ...new Set(cards.map((c) => c.subject))], [cards]);

  if (!store) return <p className="muted">Memuat progres…</p>;

  const now = Date.now();
  const pool = cards.filter((c) => subject === 'semua' || c.subject === subject);
  const due = pool.filter((c) => store.cards[c.id] && store.cards[c.id].due <= now).sort((a, b) => store.cards[a.id].due - store.cards[b.id].due);
  const fresh = pool.filter((c) => !store.cards[c.id]);
  const learned = pool.filter((c) => store.cards[c.id]?.reps).length;
  const mature = pool.filter((c) => (store.cards[c.id]?.interval ?? 0) >= 21).length;

  const start = () => {
    setQueue([...due, ...fresh.slice(0, NEW_PER_SESSION)]);
    setPos(0);
    setDone(0);
  };

  const grade = (g: Grade) => {
    if (!queue) return;
    const card = queue[pos];
    update((s) => {
      s.cards[card.id] = schedule(s.cards[card.id], g);
      s.log[today()] = (s.log[today()] || 0) + 1;
    });
    const q = [...queue];
    if (g === 1) q.push(card); // kartu yang lupa diulang di akhir sesi
    setQueue(q);
    setPos(pos + 1);
    setDone(done + 1);
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `thoughts-progres-${today()}.json`;
    a.click();
  };
  const importData = (f: File) => {
    f.text().then((t) => {
      try {
        const data = JSON.parse(t) as Store;
        if (!data.cards) throw new Error();
        save({ ...load(), ...data });
        alert('Progres berhasil dipulihkan.');
      } catch {
        alert('File tidak valid.');
      }
    });
  };

  const inSession = queue && pos < queue.length;

  return (
    <div>
      <div className="stat-row">
        <div className="stat"><div className="stat-num" style={{ color: due.length ? 'var(--accent)' : undefined }}>{due.length}</div><div className="stat-label">jatuh tempo</div></div>
        <div className="stat"><div className="stat-num">{fresh.length}</div><div className="stat-label">kartu baru</div></div>
        <div className="stat"><div className="stat-num">{learned}</div><div className="stat-label">pernah diingat</div></div>
        <div className="stat"><div className="stat-num">{mature}</div><div className="stat-label">matang (≥ 21 hr)</div></div>
        <div className="stat"><div className="stat-num">{streak(store.log)}🔥</div><div className="stat-label">hari berturut-turut</div></div>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0 20px' }}>
        {subjects.map((s) => (
          <button key={s} className={`btn sm ${s === subject ? 'dark' : ''}`} onClick={() => { setSubject(s); setQueue(null); }}>
            {s === 'semua' ? 'Semua ilmu' : s[0].toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {!inSession && (
        <div className="callout blue" style={{ alignItems: 'center' }}>
          <div className="callout-icon">{queue ? '🎉' : '🔁'}</div>
          <div className="callout-body">
            {queue ? (
              <><div className="callout-title">Sesi selesai: {done} review.</div>Otakmu baru saja memperkuat {new Set(queue.map((c) => c.id)).size} jejak ingatan. Sampai jumpa besok.</>
            ) : due.length + fresh.length === 0 ? (
              <><div className="callout-title">Semua beres untuk hari ini.</div>Tidak ada kartu jatuh tempo. Istirahat juga bagian dari belajar: memori dikonsolidasikan saat tidur.</>
            ) : (
              <><div className="callout-title">{due.length} kartu menunggu{fresh.length ? `, ditambah ${Math.min(fresh.length, NEW_PER_SESSION)} kartu baru` : ''}.</div>Sesi singkat setiap hari jauh lebih efektif daripada maraton sebulan sekali.</>
            )}
          </div>
          {due.length + fresh.length > 0 && <button className="btn primary" onClick={start}>{queue ? 'Lanjut lagi' : 'Mulai review'}</button>}
        </div>
      )}

      {inSession && (
        <div style={{ margin: '8px 0 24px' }}>
          <div style={{ height: 3, background: 'var(--border)', borderRadius: 2, marginBottom: 14, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(pos / queue!.length) * 100}%`, background: 'var(--accent)', transition: 'width .3s' }} />
          </div>
          <Flashcard key={`${queue![pos].id}-${pos}`} card={queue![pos]} state={store.cards[queue![pos].id]} onGrade={grade} position={`${pos + 1} / ${queue!.length}`} />
          <p className="faint" style={{ fontSize: 13, textAlign: 'center', marginTop: 10 }}>
            Jujurlah saat menilai. Menandai “Bisa” padahal ragu hanya menunda lupa.
          </p>
        </div>
      )}

      <h2 className="section-title">Aktivitas <small>6 bulan terakhir</small></h2>
      <Heatmap log={store.log} />

      <h2 className="section-title" id="cadangan">Cadangan progres <small>tersimpan di browser ini</small></h2>
      <p className="muted" style={{ fontSize: 15 }}>
        Semua progresmu (kartu, penjelasan Feynman, tangkapan, simulasi) disimpan di perangkat ini. Unduh cadangan secara berkala, atau pindahkan ke perangkat lain.
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn" onClick={exportData}>⤓ Unduh cadangan (.json)</button>
        <label className="btn">
          ⤒ Pulihkan dari file
          <input type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} />
        </label>
      </div>
    </div>
  );
}
