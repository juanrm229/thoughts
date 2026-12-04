import { useState } from 'react';
import { inlineMd, preview, type CardState, type Grade } from '../lib/store';

export type CardData = { id: string; q: string; a: string; noteId?: string; noteTitle?: string };

const GRADES: { g: Grade; label: string; key: string }[] = [
  { g: 1, label: 'Lupa', key: '1' },
  { g: 2, label: 'Sulit', key: '2' },
  { g: 3, label: 'Bisa', key: '3' },
  { g: 4, label: 'Mudah', key: '4' },
];

export default function Flashcard({
  card,
  state,
  onGrade,
  position,
}: {
  card: CardData;
  state?: CardState;
  onGrade: (g: Grade) => void;
  position?: string;
}) {
  const [shown, setShown] = useState(false);
  const [attempt, setAttempt] = useState('');

  return (
    <div
      className="flash"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === 'TEXTAREA') return;
        if (!shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); setShown(true); }
        if (shown && ['1', '2', '3', '4'].includes(e.key)) onGrade(Number(e.key) as Grade);
      }}
    >
      <div className="flash-top">
        <span>{position}</span>
        {card.noteTitle && <a href={`/catatan/${card.noteId}`}>↗ {card.noteTitle}</a>}
        <span>{state ? (state.lapses ? `lupa ${state.lapses}×` : `jeda ${state.interval} hr`) : 'kartu baru'}</span>
      </div>
      <div className="flash-q" dangerouslySetInnerHTML={{ __html: inlineMd(card.q) }} />
      {!shown ? (
        <div className="flash-try">
          <textarea
            className="field"
            style={{ minHeight: 70 }}
            placeholder="Opsional: tulis jawabanmu dulu. Usaha mengingat itulah yang menguatkan memori."
            value={attempt}
            onChange={(e) => setAttempt(e.target.value)}
          />
          <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
            <button className="btn dark" onClick={() => setShown(true)}>Tampilkan jawaban</button>
            <span className="faint mono" style={{ fontSize: 12 }}>spasi</span>
          </div>
        </div>
      ) : (
        <>
          {attempt && (
            <div style={{ padding: '0 28px 16px', fontSize: 15 }} className="muted">
              <span className="mono faint" style={{ fontSize: 11 }}>JAWABANMU</span>
              <div>{attempt}</div>
            </div>
          )}
          <div className="flash-a" dangerouslySetInnerHTML={{ __html: inlineMd(card.a) }} />
          <div className="flash-actions">
            {GRADES.map(({ g, label, key }) => (
              <button key={g} className={`grade g${g}`} onClick={() => onGrade(g)}>
                {label}
                <small>{preview(state, g)} · {key}</small>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
