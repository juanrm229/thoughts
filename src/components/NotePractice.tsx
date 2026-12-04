import React, { useState } from 'react';
import Flashcard, { type CardData } from './Flashcard';
import { load, schedule, today, update, useStore, type Grade } from '../lib/store';

export default function NotePractice({
  noteId,
  title,
  cards,
  feynman,
  simHref,
}: {
  noteId: string;
  title: string;
  cards: CardData[];
  feynman?: string;
  simHref?: string;
}) {
  const saved = useStore((s) => s.feynman[noteId] ?? '', React);
  const read = useStore((s) => !!s.read[noteId], React);
  const states = useStore((s) => s.cards, React) ?? {};
  const [text, setText] = useState<string | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);
  const [session, setSession] = useState<number | null>(null);
  const value = text ?? saved ?? '';

  const saveFeynman = () => {
    update((s) => {
      s.feynman[noteId] = value;
      s.read[noteId] = s.read[noteId] || Date.now();
    });
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1600);
  };

  const grade = (g: Grade) => {
    if (session == null) return;
    const card = cards[session];
    update((s) => {
      s.cards[card.id] = schedule(s.cards[card.id], g);
      s.log[today()] = (s.log[today()] || 0) + 1;
      s.read[noteId] = s.read[noteId] || Date.now();
    });
    setSession(session + 1 < cards.length ? session + 1 : -1);
  };

  const learned = cards.filter((c) => states[c.id]?.reps).length;

  return (
    <section className="practice" id="latihan">
      <div className="practice-head">
        <span className="phase">N · NALAR</span>
        <h2>Jelaskan dengan bahasamu sendiri</h2>
      </div>
      <p className="muted" style={{ fontSize: 15.5, marginTop: 6 }}>
        {feynman ?? `Tutup halaman ini dalam pikiranmu, lalu jelaskan “${title}” seolah kepada teman yang belum pernah belajar akuntansi.`}{' '}
        Bagian yang membuatmu tersendat adalah celah pemahaman. Kembali ke catatan untuk bagian itu saja.
      </p>
      <textarea className="field" value={value} onChange={(e) => setText(e.target.value)} placeholder="Menurutku, intinya adalah…" style={{ minHeight: 140 }} />
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 10 }}>
        <button className="btn dark" onClick={saveFeynman} disabled={!value.trim()}>
          Simpan penjelasanku
        </button>
        {!read && (
          <button className="btn ghost" onClick={() => update((s) => void (s.read[noteId] = Date.now()))}>
            Tandai sudah kubaca
          </button>
        )}
        <span className="faint" style={{ fontSize: 13 }}>{savedFlash ? '✓ tersimpan di perangkat ini' : read ? '🌱 catatan ini sudah bertunas' : ''}</span>
      </div>

      {cards.length > 0 && (
        <>
          <div className="practice-head" style={{ marginTop: 44 }}>
            <span className="phase">A · ASAH</span>
            <h2>Uji ingatanmu</h2>
          </div>
          <p className="muted" style={{ fontSize: 15.5, marginTop: 6 }}>
            {cards.length} kartu · {learned} sudah pernah kamu ingat. Kartu yang kamu nilai akan otomatis masuk jadwal{' '}
            <a href="/review">Review harian</a> dengan jeda yang makin panjang.
          </p>
          {session == null && (
            <button className="btn primary" onClick={() => setSession(0)}>
              Mulai latihan ({cards.length} kartu)
            </button>
          )}
          {session != null && session >= 0 && (
            <Flashcard key={cards[session].id} card={cards[session]} state={load().cards[cards[session].id]} onGrade={grade} position={`${session + 1} / ${cards.length}`} />
          )}
          {session === -1 && (
            <div className="callout green">
              <div className="callout-icon">🌿</div>
              <div className="callout-body">
                <div className="callout-title">Latihan selesai.</div>
                Kartu-kartu ini akan muncul lagi di Review tepat sebelum kamu cenderung melupakannya.{' '}
                <button className="btn sm" onClick={() => setSession(0)}>Ulangi</button>
              </div>
            </div>
          )}
        </>
      )}

      {simHref && (
        <>
          <div className="practice-head" style={{ marginTop: 44 }}>
            <span className="phase">M · MAINKAN</span>
            <h2>Pakai di kantor</h2>
          </div>
          <p className="muted" style={{ fontSize: 15.5, marginTop: 6 }}>
            Pengetahuan baru benar-benar menjadi milikmu setelah dipakai menyelesaikan masalah nyata.
          </p>
          <a className="btn" href={simHref}>🏢 Buka Kantor Simulasi PT Kopi Senja →</a>
        </>
      )}
    </section>
  );
}
