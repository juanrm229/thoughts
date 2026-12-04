import React, { useMemo, useState } from 'react';
import { inlineMd, today, update, useStore, type SoalState } from '../lib/store';
import type { Soal } from '../data/soal/types';

type Part = { id: string; title: string };
type Result = 0 | 1 | 2;

const KIND_LABEL: Record<Soal['kind'], string> = { pg: 'Pilihan ganda', hitung: 'Hitungan', kasus: 'Kasus' };
const LEVEL_LABEL: Record<number, string> = { 1: 'Tingkat 1 · paham', 2: 'Tingkat 2 · terapkan', 3: 'Tingkat 3 · analisis' };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** Membaca angka gaya Indonesia (1.234,5) maupun internasional (1234.5); tanda kurung = negatif. */
export function parseNum(raw: string): number | null {
  let t = raw.trim().replace(/rp|%|\s/gi, '');
  if (!t) return null;
  let neg = false;
  if (/^\(.*\)$/.test(t)) { neg = true; t = t.slice(1, -1); }
  if (t.startsWith('-') || t.startsWith('−')) { neg = true; t = t.slice(1); }
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return neg ? -n : n;
}

const fmt = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });

function checkHitung(q: Extract<Soal, { kind: 'hitung' }>, raw: string): boolean {
  const v = parseNum(raw);
  if (v == null) return false;
  const tol = q.tolerance ?? Math.max(Math.abs(q.answer) * 0.01, 0.01);
  return Math.abs(v - q.answer) <= tol + 1e-9;
}

function record(id: string, r: Result) {
  update((s) => {
    const prev: SoalState = s.soal[id] ?? { tries: 0, correct: 0, last: 0, ts: 0 };
    s.soal[id] = { tries: prev.tries + 1, correct: prev.correct + (r === 2 ? 1 : 0), last: r, ts: Date.now() };
    s.log[today()] = (s.log[today()] || 0) + 1;
  });
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

const Md = ({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) => (
  <div className={className} style={style} dangerouslySetInnerHTML={{ __html: inlineMd(text) }} />
);

export default function QuestionBank({
  questions,
  parts,
  notes,
}: {
  questions: Soal[];
  parts: Part[];
  notes: Record<string, string>;
}) {
  const states = useStore((s) => s.soal, React) ?? {};
  const [mode, setMode] = useState<'latihan' | 'ujian'>('latihan');
  const [part, setPart] = useState('all');
  const [lvl, setLvl] = useState('all');
  const [kind, setKind] = useState('all');
  const [status, setStatus] = useState('all');
  const [random, setRandom] = useState(false);
  const [examSize, setExamSize] = useState(20);
  const [run, setRun] = useState<{ list: Soal[]; mode: 'latihan' | 'ujian'; start: number } | null>(null);

  const filtered = useMemo(
    () =>
      questions.filter((q) => {
        if (part !== 'all' && q.part !== part) return false;
        if (lvl !== 'all' && String(q.level) !== lvl) return false;
        if (mode === 'ujian' && q.kind === 'kasus') return false;
        if (kind !== 'all' && q.kind !== kind) return false;
        const st = states[q.id];
        if (status === 'new' && st) return false;
        if (status === 'wrong' && !(st && st.last < 2)) return false;
        return true;
      }),
    [questions, part, lvl, kind, status, mode, states],
  );

  const attempted = questions.filter((q) => states[q.id]).length;
  const correct = questions.filter((q) => states[q.id]?.last === 2).length;
  const counts = { pg: 0, hitung: 0, kasus: 0 } as Record<Soal['kind'], number>;
  questions.forEach((q) => (counts[q.kind] += 1));

  const start = () => {
    let list = random || mode === 'ujian' ? shuffle(filtered) : filtered;
    if (mode === 'ujian') list = list.slice(0, examSize);
    if (list.length) setRun({ list, mode, start: Date.now() });
  };

  if (run) {
    return run.mode === 'latihan' ? (
      <Practice list={run.list} parts={parts} notes={notes} states={states} onExit={() => setRun(null)} />
    ) : (
      <Exam list={run.list} notes={notes} startedAt={run.start} onExit={() => setRun(null)} />
    );
  }

  const select = (label: string, value: string, set: (v: string) => void, opts: [string, string][]) => (
    <label className="qb-filter">
      <span>{label}</span>
      <select className="field" value={value} onChange={(e) => set(e.target.value)}>
        {opts.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="qb">
      <div className="stat-row qb-stats">
        <div className="stat"><div className="stat-num">{questions.length}</div><div className="stat-label">soal</div></div>
        <div className="stat"><div className="stat-num">{attempted}</div><div className="stat-label">pernah dicoba</div></div>
        <div className="stat"><div className="stat-num">{correct}</div><div className="stat-label">benar terakhir</div></div>
        <div className="stat"><div className="stat-num">{attempted ? Math.round((correct / attempted) * 100) : 0}%</div><div className="stat-label">ketepatan</div></div>
      </div>
      <div className="qb-bar" style={{ margin: '10px 0 4px' }}><span style={{ width: `${(correct / Math.max(questions.length, 1)) * 100}%` }} /></div>
      <p className="faint" style={{ fontSize: 13 }}>
        {counts.pg} pilihan ganda · {counts.hitung} hitungan · {counts.kasus} kasus. Progres tersimpan di perangkat ini.
      </p>

      <div className="qb-modes">
        <button className={`qb-mode ${mode === 'latihan' ? 'on' : ''}`} onClick={() => setMode('latihan')}>
          <strong>✏️ Latihan</strong>
          <span>Satu per satu, langsung diperiksa, dengan pembahasan dan tautan ke catatan.</span>
        </button>
        <button className={`qb-mode ${mode === 'ujian' ? 'on' : ''}`} onClick={() => setMode('ujian')}>
          <strong>⏱️ Ujian</strong>
          <span>Soal acak pilihan ganda dan hitungan, nilai dan pembahasan di akhir.</span>
        </button>
      </div>

      <div className="qb-filters">
        {parts.length > 0 && select('Bagian', part, setPart, [['all', 'Semua bagian'], ...parts.map((p) => [p.id, p.title] as [string, string])])}
        {select('Tingkat', lvl, setLvl, [['all', 'Semua tingkat'], ['1', LEVEL_LABEL[1]], ['2', LEVEL_LABEL[2]], ['3', LEVEL_LABEL[3]]])}
        {mode === 'latihan' && select('Jenis', kind, setKind, [['all', 'Semua jenis'], ['pg', 'Pilihan ganda'], ['hitung', 'Hitungan'], ['kasus', 'Kasus']])}
        {select('Status', status, setStatus, [['all', 'Semua soal'], ['new', 'Belum pernah dicoba'], ['wrong', 'Salah atau sebagian']])}
        {mode === 'ujian'
          ? select('Jumlah', String(examSize), (v) => setExamSize(Number(v)), [['10', '10 soal'], ['20', '20 soal'], ['40', '40 soal'], ['999', 'Semua yang cocok']])
          : (
            <label className="qb-filter qb-check">
              <input type="checkbox" checked={random} onChange={(e) => setRandom(e.target.checked)} /> <span>Acak urutan</span>
            </label>
          )}
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 14 }}>
        <button className="btn dark" disabled={!filtered.length} onClick={start}>
          Mulai {mode === 'ujian' ? 'ujian' : 'latihan'} · {mode === 'ujian' ? Math.min(examSize, filtered.length) : filtered.length} soal
        </button>
        {!filtered.length && <span className="faint" style={{ fontSize: 13 }}>Tidak ada soal yang cocok dengan filter.</span>}
      </div>

      <h3 className="qb-list-title">Daftar soal</h3>
      <div className="db">
        {filtered.map((q, i) => {
          const st = states[q.id];
          return (
            <div className="db-row qb-row" key={q.id}>
              <span className="db-title">
                <span className="mono faint" style={{ fontSize: 12, minWidth: 26 }}>{i + 1}</span>
                <span className="qb-row-q">{q.q.replace(/\*\*|\*|`/g, '').split('\n')[0]}</span>
              </span>
              <span className="qb-row-meta">
                <span className="chip">{KIND_LABEL[q.kind]}</span>
                <span className="chip mono">T{q.level}</span>
              </span>
              <span className="num">{st ? (st.last === 2 ? '✅' : st.last === 1 ? '🟡' : '❌') : '·'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Meta({ q, notes, position }: { q: Soal; notes: Record<string, string>; position: string }) {
  return (
    <div className="flash-top">
      <span>{position} · {KIND_LABEL[q.kind]} · T{q.level}</span>
      {q.note && notes[q.note] && <a href={`/catatan/${q.note}`}>↗ {notes[q.note]}</a>}
    </div>
  );
}

function Practice({
  list,
  notes,
  states,
  onExit,
}: {
  list: Soal[];
  parts: Part[];
  notes: Record<string, string>;
  states: Record<string, SoalState>;
  onExit: () => void;
}) {
  const [i, setI] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [tally, setTally] = useState({ ok: 0, done: 0 });
  const q = list[i];

  const finish = (r: Result) => {
    setResult(r);
    record(q.id, r);
    setTally((t) => ({ ok: t.ok + (r === 2 ? 1 : 0), done: t.done + 1 }));
  };

  const check = () => {
    if (q.kind === 'pg') finish(choice === q.answer ? 2 : 0);
    else if (q.kind === 'hitung') finish(checkHitung(q, text) ? 2 : 0);
  };

  const next = () => {
    setChoice(null); setText(''); setResult(null); setRevealed(false);
    if (i + 1 < list.length) setI(i + 1);
    else setI(list.length);
  };

  if (i >= list.length) {
    return (
      <div className="flash qb-done">
        <div className="flash-q">Sesi selesai 🎉</div>
        <p className="muted" style={{ padding: '0 28px' }}>
          {tally.done} soal dikerjakan, {tally.ok} benar. Soal yang salah atau sebagian bisa diulang dengan filter <em>Salah atau sebagian</em>.
        </p>
        <div className="flash-actions"><button className="btn dark" onClick={onExit}>Kembali ke bank soal</button></div>
      </div>
    );
  }

  const st = states[q.id];
  return (
    <div className="qb-run">
      <div className="qb-run-head">
        <button className="btn ghost sm" onClick={onExit}>← Keluar</button>
        <div className="qb-bar" style={{ flex: 1 }}><span style={{ width: `${(i / list.length) * 100}%` }} /></div>
        <span className="mono faint" style={{ fontSize: 12 }}>{tally.ok}/{tally.done} benar</span>
      </div>
      <div className="flash">
        <Meta q={q} notes={notes} position={`${i + 1} / ${list.length}${st ? ` · pernah ${st.tries}×` : ''}`} />
        <Md className="flash-q qb-q" text={q.q} />

        {q.kind === 'pg' && (
          <div className="qb-options">
            {q.options.map((o, k) => {
              const cls = result == null ? (choice === k ? 'sel' : '') : k === q.answer ? 'right' : choice === k ? 'wrong' : 'dim';
              return (
                <button key={k} className={`qb-opt ${cls}`} disabled={result != null} onClick={() => setChoice(k)}>
                  <span className="qb-letter">{LETTERS[k]}</span>
                  <Md text={o} />
                </button>
              );
            })}
          </div>
        )}

        {q.kind === 'hitung' && (
          <div className="qb-num">
            <input
              className="field"
              inputMode="decimal"
              placeholder="Jawaban angka, misalnya 1.250 atau 12,5"
              value={text}
              disabled={result != null}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && text.trim() && result == null && check()}
            />
            {q.unit && <span className="muted">{q.unit}</span>}
          </div>
        )}

        {q.kind === 'kasus' && (
          <div className="qb-num" style={{ display: 'block' }}>
            <textarea
              className="field"
              style={{ minHeight: 130 }}
              placeholder="Tulis analisismu dulu. Setelah itu bandingkan dengan jawaban model dan nilai dirimu sendiri dengan jujur."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={revealed}
            />
          </div>
        )}

        {result == null && !(q.kind === 'kasus' && revealed) && (
          <div className="qb-actions">
            {q.kind === 'kasus' ? (
              <button className="btn dark" onClick={() => setRevealed(true)}>Tampilkan jawaban model</button>
            ) : (
              <button className="btn dark" disabled={q.kind === 'pg' ? choice == null : !text.trim()} onClick={check}>Periksa</button>
            )}
            <button className="btn ghost" onClick={next}>Lewati</button>
          </div>
        )}

        {q.kind === 'kasus' && revealed && (
          <>
            <div className="qb-feedback">
              <div className="mono faint" style={{ fontSize: 11, marginBottom: 6 }}>JAWABAN MODEL</div>
              <Md text={q.model} />
              {q.rubric && (
                <>
                  <div className="mono faint" style={{ fontSize: 11, margin: '12px 0 6px' }}>POIN YANG DINILAI</div>
                  <ul className="qb-rubric">{q.rubric.map((r, k) => <li key={k} dangerouslySetInnerHTML={{ __html: inlineMd(r) }} />)}</ul>
                </>
              )}
              {q.explain && <Md text={q.explain} style={{ marginTop: 10 }} className="muted" />}
            </div>
            {result == null ? (
              <div className="flash-actions">
                <span className="muted" style={{ fontSize: 14, alignSelf: 'center' }}>Jawabanmu:</span>
                <button className="grade g1" onClick={() => finish(0)}>Belum tepat</button>
                <button className="grade g2" onClick={() => finish(1)}>Sebagian</button>
                <button className="grade g3" onClick={() => finish(2)}>Lengkap</button>
              </div>
            ) : (
              <div className="qb-actions"><button className="btn dark" onClick={next}>{i + 1 < list.length ? 'Soal berikutnya →' : 'Selesai'}</button></div>
            )}
          </>
        )}

        {q.kind !== 'kasus' && result != null && (
          <>
            <div className={`qb-feedback ${result === 2 ? 'ok' : 'no'}`}>
              <div className="qb-verdict">
                {result === 2 ? '✅ Benar' : '❌ Belum tepat'}
                {q.kind === 'hitung' && <span className="muted"> · jawaban: <strong>{fmt(q.answer)}</strong>{q.unit ? ` ${q.unit}` : ''}</span>}
                {q.kind === 'pg' && result !== 2 && <span className="muted"> · jawaban: <strong>{LETTERS[q.answer]}</strong></span>}
              </div>
              <Md text={q.explain} />
            </div>
            <div className="qb-actions"><button className="btn dark" onClick={next}>{i + 1 < list.length ? 'Soal berikutnya →' : 'Selesai'}</button></div>
          </>
        )}
      </div>
    </div>
  );
}

function Exam({ list, notes, startedAt, onExit }: { list: Soal[]; notes: Record<string, string>; startedAt: number; onExit: () => void }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<null | { score: number; secs: number; res: Record<string, Result> }>(null);

  const submit = () => {
    const res: Record<string, Result> = {};
    list.forEach((q) => {
      const a = answers[q.id] ?? '';
      if (q.kind === 'pg') res[q.id] = a !== '' && Number(a) === q.answer ? 2 : 0;
      else if (q.kind === 'hitung') res[q.id] = checkHitung(q, a) ? 2 : 0;
      record(q.id, res[q.id]);
    });
    const score = Object.values(res).filter((r) => r === 2).length;
    setSubmitted({ score, secs: Math.round((Date.now() - startedAt) / 1000), res });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answered = list.filter((q) => (answers[q.id] ?? '') !== '').length;

  return (
    <div className="qb-run">
      <div className="qb-run-head">
        <button className="btn ghost sm" onClick={onExit}>← Keluar</button>
        <div className="qb-bar" style={{ flex: 1 }}><span style={{ width: `${(answered / list.length) * 100}%` }} /></div>
        <span className="mono faint" style={{ fontSize: 12 }}>{answered}/{list.length} dijawab</span>
      </div>

      {submitted && (
        <div className="callout green" style={{ marginBottom: 18 }}>
          <div className="callout-icon">📊</div>
          <div className="callout-body">
            <div className="callout-title">
              Nilai: {Math.round((submitted.score / list.length) * 100)} ({submitted.score} dari {list.length} benar)
            </div>
            Waktu {Math.floor(submitted.secs / 60)} menit {submitted.secs % 60} detik. Pelajari pembahasan di bawah, lalu ulangi soal yang salah lewat mode latihan dengan filter <em>Salah atau sebagian</em>.
            <div style={{ marginTop: 10 }}><button className="btn dark sm" onClick={onExit}>Kembali ke bank soal</button></div>
          </div>
        </div>
      )}

      {list.map((q, n) => {
        const a = answers[q.id] ?? '';
        const r = submitted?.res[q.id];
        return (
          <div className="flash qb-exam-item" key={q.id}>
            <Meta q={q} notes={notes} position={`Soal ${n + 1}`} />
            <Md className="flash-q qb-q" text={q.q} />
            {q.kind === 'pg' && (
              <div className="qb-options">
                {q.options.map((o, k) => {
                  const cls = !submitted ? (a === String(k) ? 'sel' : '') : k === q.answer ? 'right' : a === String(k) ? 'wrong' : 'dim';
                  return (
                    <button key={k} className={`qb-opt ${cls}`} disabled={!!submitted} onClick={() => setAnswers({ ...answers, [q.id]: String(k) })}>
                      <span className="qb-letter">{LETTERS[k]}</span>
                      <Md text={o} />
                    </button>
                  );
                })}
              </div>
            )}
            {q.kind === 'hitung' && (
              <div className="qb-num">
                <input className="field" inputMode="decimal" placeholder="Jawaban angka" value={a} disabled={!!submitted} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} />
                {q.unit && <span className="muted">{q.unit}</span>}
              </div>
            )}
            {submitted && q.kind !== 'kasus' && (
              <div className={`qb-feedback ${r === 2 ? 'ok' : 'no'}`}>
                <div className="qb-verdict">
                  {r === 2 ? '✅ Benar' : '❌ Belum tepat'}
                  {q.kind === 'hitung' && <span className="muted"> · jawaban: <strong>{fmt(q.answer)}</strong>{q.unit ? ` ${q.unit}` : ''}</span>}
                  {q.kind === 'pg' && r !== 2 && <span className="muted"> · jawaban: <strong>{LETTERS[q.answer]}</strong></span>}
                </div>
                <Md text={q.explain} />
              </div>
            )}
          </div>
        );
      })}

      {!submitted && (
        <div className="qb-actions" style={{ justifyContent: 'center', padding: '10px 0 30px' }}>
          <button className="btn dark" onClick={submit}>Kumpulkan jawaban ({answered}/{list.length})</button>
        </div>
      )}
    </div>
  );
}
