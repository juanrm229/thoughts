import React, { useEffect, useMemo, useState } from 'react';
import { load, update, useStore, inlineMd } from '../lib/store';
import { kindIcon, type Account, type Line, type Scenario, type Task, type Doc } from '../data/sim/kopi-senja-1';

type SimState = {
  solved: Record<string, { attempts: number; revealed: boolean; at: number }>;
  attempts: Record<string, number>;
  exam: Record<string, string>;
  examSubmitted: boolean;
  introRead: boolean;
};
const blank = (): SimState => ({ solved: {}, attempts: {}, exam: {}, examSubmitted: false, introRead: false });

const rp = (n: number) => (n < 0 ? `(${Math.abs(n).toLocaleString('id-ID')})` : n.toLocaleString('id-ID'));
const parseNum = (s: string) => {
  const t = s.toLowerCase().replace(/\s/g, '');
  const m = t.match(/^([\d.,]+)(jt|juta|rb|ribu|k)?$/);
  if (!m) return Number(t.replace(/[^\d]/g, '')) || 0;
  const mult = m[2]?.startsWith('j') ? 1e6 : m[2] ? 1e3 : 1;
  const num = mult > 1 ? Number(m[1].replace(',', '.')) : Number(m[1].replace(/[.,]/g, ''));
  return Math.round(num * mult) || 0;
};
const isDebitNormal = (a: Account) => ['aset', 'prive', 'beban'].includes(a.type);

type Row = { acc: string; d: string; k: string };
const emptyRows = (): Row[] => [{ acc: '', d: '', k: '' }, { acc: '', d: '', k: '' }];

function net(lines: Line[]) {
  const m = new Map<string, number>();
  for (const l of lines) m.set(l.acc, (m.get(l.acc) || 0) + (l.d || 0) - (l.k || 0));
  for (const [k, v] of m) if (v === 0) m.delete(k);
  return m;
}

function check(task: Task, rows: Row[], noEntry: boolean, accName: (c: string) => string): { ok: boolean; msg: string } {
  if (task.answer === null) {
    return noEntry
      ? { ok: true, msg: '' }
      : { ok: false, msg: 'Hmm, tunggu dulu. Sebelum menjurnal, tanya: apakah ada aset, liabilitas, atau ekuitas yang benar-benar berubah hari ini?' };
  }
  if (noEntry) return { ok: false, msg: 'Peristiwa ini mengubah posisi keuangan kedai, jadi perlu dijurnal. Akun apa yang bertambah atau berkurang?' };
  const lines: Line[] = rows
    .filter((r) => r.acc && (parseNum(r.d) || parseNum(r.k)))
    .map((r) => ({ acc: r.acc, d: parseNum(r.d) || undefined, k: parseNum(r.k) || undefined }));
  if (rows.some((r) => !r.acc && (parseNum(r.d) || parseNum(r.k)))) return { ok: false, msg: 'Ada baris berisi nominal tapi akunnya belum dipilih.' };
  if (lines.some((l) => l.d && l.k)) return { ok: false, msg: 'Satu baris sebaiknya hanya diisi debit atau kredit, tidak dua-duanya.' };
  if (lines.length < 2) return { ok: false, msg: 'Setiap jurnal minimal melibatkan dua akun. Itulah pembukuan berpasangan (double-entry).' };
  const td = lines.reduce((s, l) => s + (l.d || 0), 0);
  const tk = lines.reduce((s, l) => s + (l.k || 0), 0);
  if (td !== tk) return { ok: false, msg: `Jurnal belum seimbang: debit Rp${rp(td)}, kredit Rp${rp(tk)}. Dalam double-entry, total debit harus selalu sama dengan total kredit.` };

  const user = net(lines);
  const key = net(task.answer);
  const same = user.size === key.size && [...key].every(([a, v]) => user.get(a) === v);
  if (same) return { ok: true, msg: '' };

  const extra = [...user.keys()].filter((a) => !key.has(a));
  const missing = [...key.keys()].filter((a) => !user.has(a));
  if (!extra.length && !missing.length) {
    const flipped = [...key].every(([a, v]) => user.get(a) === -v);
    if (flipped) return { ok: false, msg: 'Akunnya sudah tepat 👍 tapi sisi debit dan kreditnya terbalik. Ingat: aset dan beban bertambah di debit; liabilitas, ekuitas, dan pendapatan bertambah di kredit.' };
    const sideOk = [...key].every(([a, v]) => Math.sign(user.get(a)!) === Math.sign(v));
    if (sideOk) return { ok: false, msg: 'Akun dan sisinya sudah benar. Periksa lagi nominalnya: hitung ulang dari dokumen.' };
    return { ok: false, msg: 'Akunnya sudah tepat, tapi ada yang sisi debit/kreditnya keliru.' };
  }
  const parts: string[] = [];
  if (extra.length) parts.push(`Akun ${extra.map((a) => `“${accName(a)}”`).join(', ')} sepertinya tidak terlibat dalam transaksi ini.`);
  if (missing.length) parts.push(`Masih ada ${missing.length} akun yang belum kamu pakai.`);
  return { ok: false, msg: parts.join(' ') };
}

function DocView({ doc }: { doc: Doc }) {
  return (
    <div className={`sim-doc sim-doc-${doc.style ?? 'invoice'}`}>
      <div className="sim-doc-title">{doc.title}</div>
      {doc.meta && (
        <div className="sim-doc-meta">
          {doc.meta.map(([k, v]) => (
            <div key={k}><span>{k}</span><span>{v}</span></div>
          ))}
        </div>
      )}
      {doc.lines && (
        <div className="sim-doc-lines">
          {doc.lines.map(([k, v], i) => (
            <div key={i}>
              <span>{k}</span>
              <span className={v.startsWith('+') ? 'pos' : v.startsWith('-') ? 'neg' : ''}>{v}</span>
            </div>
          ))}
        </div>
      )}
      {doc.total && <div className="sim-doc-total"><span>{doc.total[0]}</span><span>{doc.total[1]}</span></div>}
      {doc.footer && <div className="sim-doc-footer">{doc.footer}</div>}
    </div>
  );
}

function AnswerTable({ lines, accName }: { lines: Line[]; accName: (c: string) => string }) {
  return (
    <table className="sim-table">
      <tbody>
        {lines.map((l, i) => (
          <tr key={i}>
            <td style={{ paddingLeft: l.k ? 28 : undefined }}>{l.acc} · {accName(l.acc)}</td>
            <td className="n">{l.d ? rp(l.d) : ''}</td>
            <td className="n">{l.k ? rp(l.k) : ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function OfficeSim({ scenario }: { scenario: Scenario }) {
  const S = scenario;
  const raw = useStore((s) => s.sim[S.id] as SimState | undefined, React);
  const st: SimState = { ...blank(), ...(raw ?? {}) };
  const setSt = (fn: (s: SimState) => void) =>
    update((root) => {
      const cur = { ...blank(), ...((root.sim[S.id] as SimState) ?? {}) };
      fn(cur);
      root.sim[S.id] = cur;
    });

  const accMap = useMemo(() => new Map(S.accounts.map((a) => [a.code, a])), [S]);
  const accName = (c: string) => accMap.get(c)?.name ?? c;

  const txTasks = S.tasks.filter((t) => t.phase === 'transaksi');
  const adjTasks = S.tasks.filter((t) => t.phase === 'penyesuaian');
  const txDone = txTasks.every((t) => st.solved[t.id]);
  const allDone = S.tasks.every((t) => st.solved[t.id]);
  const available = S.tasks.filter((t) => t.phase === 'transaksi' || txDone);
  const solvedCount = S.tasks.filter((t) => st.solved[t.id]).length;

  const [tab, setTab] = useState<'inbox' | 'jurnal' | 'buku' | 'neraca' | 'laporan' | 'akun' | 'ujian'>('inbox');
  const [sel, setSel] = useState<string>('intro');
  const [rows, setRows] = useState<Row[]>(emptyRows());
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [hint, setHint] = useState(false);
  const [showKey, setShowKey] = useState(false);

  // Pilih tugas pertama yang belum selesai saat dimuat.
  useEffect(() => {
    if (raw === null) return;
    if (st.introRead && sel === 'intro') {
      const next = available.find((t) => !st.solved[t.id]);
      if (next) setSel(next.id);
    }
  }, [raw === null]);

  const task = S.tasks.find((t) => t.id === sel);
  const selectTask = (id: string) => {
    setSel(id);
    setRows(emptyRows());
    setFeedback(null);
    setHint(false);
    setShowKey(false);
    setTab('inbox');
  };

  const submit = (noEntry = false) => {
    if (!task) return;
    const res = check(task, rows, noEntry, accName);
    setFeedback(res);
    const attempts = (st.attempts[task.id] || 0) + 1;
    setSt((s) => {
      s.attempts[task.id] = attempts;
      if (res.ok && !s.solved[task.id]) s.solved[task.id] = { attempts, revealed: showKey, at: Date.now() };
    });
  };

  const nextTask = () => {
    const fresh = load().sim[S.id] as SimState;
    const avail = S.tasks.filter((t) => t.phase === 'transaksi' || txTasks.every((x) => fresh.solved[x.id]));
    const next = avail.find((t) => !fresh.solved[t.id]);
    if (next) selectTask(next.id);
    else setTab('laporan');
  };

  // ───── Buku besar & laporan ─────
  const posted = S.tasks.filter((t) => st.solved[t.id] && t.answer) as (Task & { answer: Line[] })[];
  const ledger = useMemo(() => {
    const m = new Map<string, { date: string; desc: string; d: number; k: number }[]>();
    for (const t of posted) for (const l of t.answer) {
      if (!m.has(l.acc)) m.set(l.acc, []);
      m.get(l.acc)!.push({ date: t.date, desc: t.subject, d: l.d || 0, k: l.k || 0 });
    }
    return m;
  }, [posted.length]);
  const bal = (code: string) => {
    const a = accMap.get(code)!;
    const e = ledger.get(code) ?? [];
    const d = e.reduce((s, x) => s + x.d, 0), k = e.reduce((s, x) => s + x.k, 0);
    return isDebitNormal(a) ? d - k : k - d;
  };
  const used = S.accounts.filter((a) => ledger.has(a.code));
  const of = (type: string) => S.accounts.filter((a) => a.type === type && ledger.has(a.code));
  const revenue = of('pendapatan').reduce((s, a) => s + bal(a.code), 0);
  const expense = of('beban').reduce((s, a) => s + bal(a.code), 0);
  const income = revenue - expense;
  const capitalIn = of('ekuitas').reduce((s, a) => s + bal(a.code), 0);
  const drawings = of('prive').reduce((s, a) => s + bal(a.code), 0);
  const equityEnd = capitalIn + income - drawings;
  const curAssets = S.accounts.filter((a) => a.type === 'aset' && a.group === 'lancar' && ledger.has(a.code));
  const fixAssets = S.accounts.filter((a) => (a.type === 'aset' || a.type === 'kontra-aset') && a.group === 'tetap' && ledger.has(a.code));
  const totalCur = curAssets.reduce((s, a) => s + bal(a.code), 0);
  const totalFix = fixAssets.reduce((s, a) => s + (a.type === 'kontra-aset' ? -bal(a.code) : bal(a.code)), 0);
  const liab = of('liabilitas');
  const totalLiab = liab.reduce((s, a) => s + bal(a.code), 0);

  const tbD = used.reduce((s, a) => s + (isDebitNormal(a) ? bal(a.code) : 0), 0);
  const tbK = used.reduce((s, a) => s + (!isDebitNormal(a) ? bal(a.code) : 0), 0);

  const examScore = S.exam.filter((q) => {
    const v = st.exam[q.id];
    if (v == null) return false;
    return q.kind === 'number' ? parseNum(v) === q.answer : Number(v) === q.answer;
  }).length;
  const passed = st.examSubmitted && examScore >= Math.ceil(S.exam.length * 0.75);
  const firstTry = S.tasks.filter((t) => st.solved[t.id]?.attempts === 1 && !st.solved[t.id]?.revealed).length;

  const TABS = [
    ['inbox', '📥 Inbox', `${solvedCount}/${S.tasks.length}`],
    ['jurnal', '📒 Jurnal Umum', ''],
    ['buku', '📚 Buku Besar', ''],
    ['neraca', '⚖️ Neraca Saldo', ''],
    ['laporan', '📊 Laporan Keuangan', allDone ? '' : 'draf'],
    ['akun', '🗂 Bagan Akun', ''],
    ['ujian', '🎓 Penilaian Kinerja', allDone ? (st.examSubmitted ? `${examScore}/${S.exam.length}` : 'buka') : '🔒'],
  ] as const;

  if (raw === null) return <div className="muted">Membuka kantor…</div>;

  return (
    <div className="sim">
      <div className="sim-head">
        <div>
          <div className="mono faint" style={{ fontSize: 12 }}>RUANG KERJA AKUNTANSI · {S.period.toUpperCase()}</div>
          <div className="sim-company">☕ {S.company}</div>
        </div>
        <div className="sim-badges">
          <span className="chip c-blue">👤 {passed ? S.nextRole : S.role}</span>
          <span className="chip">✓ {solvedCount}/{S.tasks.length} dokumen</span>
          <span className="chip c-green">🎯 {firstTry} benar di percobaan pertama</span>
        </div>
      </div>
      <div className="sim-progress"><div style={{ width: `${(solvedCount / S.tasks.length) * 100}%` }} /></div>

      <div className="sim-tabs" role="tablist">
        {TABS.map(([id, label, badge]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
            {label} {badge && <span className="mono faint" style={{ fontSize: 11 }}>{badge}</span>}
          </button>
        ))}
      </div>

      {tab === 'inbox' && (
        <div className="sim-inbox">
          <div className="sim-list">
            <button className={`sim-item ${sel === 'intro' ? 'sel' : ''}`} onClick={() => selectTask('intro')}>
              <span className="sim-item-ico">📌</span>
              <span className="sim-item-body"><strong>{S.intro.subject}</strong><small>Ratna · disematkan</small></span>
            </button>
            <div className="sim-list-label">Transaksi Januari</div>
            {txTasks.map((t) => (
              <button key={t.id} className={`sim-item ${sel === t.id ? 'sel' : ''} ${st.solved[t.id] ? 'done' : ''}`} onClick={() => selectTask(t.id)}>
                <span className="sim-item-ico">{st.solved[t.id] ? '✅' : kindIcon(t.kind)}</span>
                <span className="sim-item-body"><strong>{t.subject}</strong><small>{t.date} · {t.from.split(' · ')[0]}</small></span>
              </button>
            ))}
            <div className="sim-list-label">Penyesuaian akhir bulan {txDone ? '' : '🔒'}</div>
            {adjTasks.map((t) => (
              <button key={t.id} disabled={!txDone} className={`sim-item ${sel === t.id ? 'sel' : ''} ${st.solved[t.id] ? 'done' : ''}`} onClick={() => selectTask(t.id)}>
                <span className="sim-item-ico">{st.solved[t.id] ? '✅' : txDone ? kindIcon(t.kind) : '🔒'}</span>
                <span className="sim-item-body"><strong>{t.subject.replace(/^Penyesuaian \d\/\d: /, '')}</strong><small>{t.date} · memo Mas Dimas</small></span>
              </button>
            ))}
          </div>

          <div className="sim-work">
            {sel === 'intro' && (
              <div className="sim-mail">
                <div className="sim-mail-head">
                  <div className="sim-avatar">R</div>
                  <div><strong>{S.intro.from}</strong><div className="faint" style={{ fontSize: 13 }}>kepada: kamu · 2 Jan 2026, 08.02</div></div>
                </div>
                <h3 className="sim-mail-subject">{S.intro.subject}</h3>
                <div className="sim-mail-body">{S.intro.body}</div>
                <button
                  className="btn primary"
                  onClick={() => {
                    setSt((s) => void (s.introRead = true));
                    selectTask(available.find((t) => !st.solved[t.id])?.id ?? txTasks[0].id);
                  }}
                >
                  Mulai bekerja →
                </button>
              </div>
            )}

            {task && (
              <>
                <div className="sim-mail">
                  <div className="sim-mail-head">
                    <div className="sim-avatar">{kindIcon(task.kind)}</div>
                    <div>
                      <strong>{task.from}</strong>
                      <div className="faint" style={{ fontSize: 13 }}>{task.date} · {task.phase === 'penyesuaian' ? 'jurnal penyesuaian' : 'dokumen sumber'}</div>
                    </div>
                  </div>
                  <h3 className="sim-mail-subject">{task.subject}</h3>
                  <div className="sim-mail-body" dangerouslySetInnerHTML={{ __html: inlineMd(task.body) }} />
                  {task.doc && <DocView doc={task.doc} />}
                </div>

                {st.solved[task.id] ? (
                  <div className="sim-result ok">
                    <div className="sim-result-title">✅ Tercatat di Jurnal Umum{st.solved[task.id].revealed ? ' (dengan melihat kunci)' : st.solved[task.id].attempts === 1 ? ' · tepat di percobaan pertama!' : ''}</div>
                    {task.answer ? <AnswerTable lines={task.answer} accName={accName} /> : <p style={{ margin: '4px 0' }}><em>Tidak ada jurnal: bukan transaksi akuntansi.</em></p>}
                    <p dangerouslySetInnerHTML={{ __html: inlineMd(task.explain) }} />
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button className="btn primary" onClick={nextTask}>{allDone ? 'Lihat laporan keuangan →' : 'Dokumen berikutnya →'}</button>
                      {task.concept && <a className="btn" href={`/catatan/${task.concept}`} target="_blank">↗ Pelajari konsepnya</a>}
                    </div>
                  </div>
                ) : (
                  <div className="sim-entry">
                    <div className="sim-entry-head">
                      <strong>Jurnal Umum</strong>
                      <span className="mono faint" style={{ fontSize: 12 }}>{task.date}</span>
                    </div>
                    <div className="sim-entry-grid sim-entry-labels">
                      <span>Akun</span><span>Debit (Rp)</span><span>Kredit (Rp)</span><span />
                    </div>
                    {rows.map((r, i) => (
                      <div className="sim-entry-grid" key={i}>
                        <select className="field" value={r.acc} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, acc: e.target.value } : x)))}>
                          <option value="">— pilih akun —</option>
                          {(['aset', 'kontra-aset', 'liabilitas', 'ekuitas', 'prive', 'pendapatan', 'beban'] as const).map((type) => (
                            <optgroup key={type} label={type[0].toUpperCase() + type.slice(1)}>
                              {S.accounts.filter((a) => a.type === type).map((a) => (
                                <option key={a.code} value={a.code}>{a.code} · {a.name}</option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        {(['d', 'k'] as const).map((side) => (
                          <input
                            key={side}
                            className="field mono"
                            inputMode="numeric"
                            placeholder="0"
                            value={r[side]}
                            onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, [side]: e.target.value } : x)))}
                            onBlur={(e) => {
                              const n = parseNum(e.target.value);
                              setRows(rows.map((x, j) => (j === i ? { ...x, [side]: n ? n.toLocaleString('id-ID') : '' } : x)));
                            }}
                          />
                        ))}
                        <button className="icon-btn" title="Hapus baris" onClick={() => setRows(rows.length > 2 ? rows.filter((_, j) => j !== i) : rows)}>✕</button>
                      </div>
                    ))}
                    <div className="sim-entry-foot">
                      <button className="btn ghost sm" onClick={() => setRows([...rows, { acc: '', d: '', k: '' }])}>+ Tambah baris</button>
                      <span className="mono faint" style={{ fontSize: 12, marginLeft: 'auto' }}>
                        Σ D {rp(rows.reduce((s, r) => s + parseNum(r.d), 0))} · Σ K {rp(rows.reduce((s, r) => s + parseNum(r.k), 0))}
                      </span>
                    </div>
                    <div className="sim-actions">
                      <button className="btn primary" onClick={() => submit(false)}>Periksa & posting</button>
                      <button className="btn" onClick={() => submit(true)}>Tidak perlu dijurnal</button>
                      <button className="btn ghost" onClick={() => setHint(true)}>💡 Petunjuk</button>
                      {(st.attempts[task.id] || 0) >= 2 && (
                        <button className="btn ghost" onClick={() => setShowKey(true)}>🔑 Lihat kunci</button>
                      )}
                    </div>
                    {feedback && !feedback.ok && <div className="sim-result bad">✗ {feedback.msg}</div>}
                    {hint && <div className="sim-result hint"><strong>Mas Dimas:</strong> {task.hint}</div>}
                    {showKey && (
                      <div className="sim-result hint">
                        <strong>Kunci jawaban:</strong>
                        {task.answer ? <AnswerTable lines={task.answer} accName={accName} /> : <p>Tidak perlu dijurnal.</p>}
                        <span className="faint" style={{ fontSize: 13 }}>Salin jurnal ini ke formulir di atas, pahami alasannya, lalu periksa. Menyalin dengan sadar tetap lebih baik daripada menyerah.</span>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {tab === 'jurnal' && (
        <div className="sim-panel">
          <h3>Jurnal Umum · Kedai Kopi Senja · {S.period}</h3>
          {posted.length === 0 && <p className="muted">Belum ada jurnal yang diposting. Mulai dari Inbox.</p>}
          <table className="sim-table">
            <thead><tr><th>Tanggal</th><th>Akun & keterangan</th><th>Ref</th><th className="n">Debit</th><th className="n">Kredit</th></tr></thead>
            <tbody>
              {posted.map((t) => (
                <React.Fragment key={t.id}>
                  {t.answer.map((l, i) => (
                    <tr key={i} className={i === 0 ? 'first' : ''}>
                      <td className="mono" style={{ fontSize: 12.5 }}>{i === 0 ? t.date : ''}</td>
                      <td style={{ paddingLeft: l.k ? 32 : undefined }}>{accName(l.acc)}</td>
                      <td className="mono faint" style={{ fontSize: 12 }}>{l.acc}</td>
                      <td className="n">{l.d ? rp(l.d) : ''}</td>
                      <td className="n">{l.k ? rp(l.k) : ''}</td>
                    </tr>
                  ))}
                  <tr className="desc"><td /><td colSpan={4}><em>{t.phase === 'penyesuaian' ? '(Penyesuaian) ' : ''}{t.subject}</em></td></tr>
                </React.Fragment>
              ))}
              {posted.length > 0 && (
                <tr className="total">
                  <td colSpan={3}>Total</td>
                  <td className="n">{rp(posted.flatMap((t) => t.answer).reduce((s, l) => s + (l.d || 0), 0))}</td>
                  <td className="n">{rp(posted.flatMap((t) => t.answer).reduce((s, l) => s + (l.k || 0), 0))}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'buku' && (
        <div className="sim-panel">
          <h3>Buku Besar</h3>
          <p className="muted" style={{ fontSize: 14.5 }}>Setiap baris jurnal “dipindahkan” (diposting) ke akunnya masing-masing. Saldo berjalan dihitung sesuai saldo normal akun.</p>
          {used.length === 0 && <p className="muted">Belum ada posting.</p>}
          <div className="sim-ledger-grid">
            {used.map((a) => {
              let run = 0;
              return (
                <div className="sim-ledger" key={a.code}>
                  <div className="sim-ledger-head"><strong>{a.name}</strong><span className="mono faint">{a.code} · normal {isDebitNormal(a) ? 'D' : 'K'}</span></div>
                  <table className="sim-table compact">
                    <thead><tr><th>Tgl</th><th className="n">D</th><th className="n">K</th><th className="n">Saldo</th></tr></thead>
                    <tbody>
                      {ledger.get(a.code)!.map((e, i) => {
                        run += isDebitNormal(a) ? e.d - e.k : e.k - e.d;
                        return (
                          <tr key={i} title={e.desc}>
                            <td className="mono" style={{ fontSize: 12 }}>{e.date.replace(' 2026', '')}</td>
                            <td className="n">{e.d ? rp(e.d) : ''}</td>
                            <td className="n">{e.k ? rp(e.k) : ''}</td>
                            <td className="n"><strong>{rp(run)}</strong></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'neraca' && (
        <div className="sim-panel">
          <h3>Neraca Saldo {allDone ? 'Setelah Penyesuaian' : txDone ? '(penyesuaian sedang berjalan)' : 'Sebelum Penyesuaian (sementara)'} · 31 Januari 2026</h3>
          <table className="sim-table">
            <thead><tr><th>Kode</th><th>Akun</th><th className="n">Debit</th><th className="n">Kredit</th></tr></thead>
            <tbody>
              {used.map((a) => (
                <tr key={a.code}>
                  <td className="mono faint" style={{ fontSize: 12.5 }}>{a.code}</td>
                  <td>{a.name}</td>
                  <td className="n">{isDebitNormal(a) ? rp(bal(a.code)) : ''}</td>
                  <td className="n">{!isDebitNormal(a) ? rp(bal(a.code)) : ''}</td>
                </tr>
              ))}
              <tr className="total"><td colSpan={2}>Total</td><td className="n">{rp(tbD)}</td><td className="n">{rp(tbK)}</td></tr>
            </tbody>
          </table>
          <p className={tbD === tbK ? 'pos-text' : 'neg-text'} style={{ fontSize: 14.5 }}>
            {tbD === tbK ? '✓ Seimbang.' : '✗ Tidak seimbang.'} Ingat: neraca saldo yang seimbang <em>tidak menjamin</em> pencatatan benar. Salah akun atau jurnal yang terlewat tidak akan terdeteksi di sini.
          </p>
        </div>
      )}

      {tab === 'laporan' && (
        <div className="sim-panel">
          {!allDone && <div className="sim-result hint">📝 Ini masih <strong>draf</strong>: {S.tasks.length - solvedCount} dokumen belum dicatat. Angka akan berubah setelah semua transaksi dan penyesuaian selesai.</div>}
          <div className={`sim-statements ${allDone ? '' : 'draft'}`}>
            <div className="sim-statement">
              <div className="sim-st-head"><strong>{S.company}</strong><span>Laporan Laba Rugi</span><span>Untuk periode yang berakhir 31 Januari 2026</span></div>
              <div className="sim-st-sec">Pendapatan</div>
              {of('pendapatan').map((a) => <div className="sim-st-row" key={a.code}><span>{a.name}</span><span>{rp(bal(a.code))}</span></div>)}
              <div className="sim-st-row sub"><span>Total pendapatan</span><span>{rp(revenue)}</span></div>
              <div className="sim-st-sec">Beban</div>
              {of('beban').map((a) => <div className="sim-st-row" key={a.code}><span>{a.name}</span><span>{rp(bal(a.code))}</span></div>)}
              <div className="sim-st-row sub"><span>Total beban</span><span>({rp(expense)})</span></div>
              <div className="sim-st-row grand"><span>{income >= 0 ? 'Laba bersih' : 'Rugi bersih'}</span><span>{rp(income)}</span></div>
            </div>

            <div className="sim-statement">
              <div className="sim-st-head"><strong>{S.company}</strong><span>Laporan Perubahan Modal</span><span>Untuk periode yang berakhir 31 Januari 2026</span></div>
              <div className="sim-st-row"><span>Modal Ratna, 1 Januari 2026</span><span>0</span></div>
              <div className="sim-st-row"><span>Setoran modal</span><span>{rp(capitalIn)}</span></div>
              <div className="sim-st-row"><span>{income >= 0 ? 'Laba' : 'Rugi'} bersih periode berjalan</span><span>{rp(income)}</span></div>
              <div className="sim-st-row"><span>Prive</span><span>({rp(drawings)})</span></div>
              <div className="sim-st-row grand"><span>Modal Ratna, 31 Januari 2026</span><span>{rp(equityEnd)}</span></div>
            </div>

            <div className="sim-statement wide">
              <div className="sim-st-head"><strong>{S.company}</strong><span>Laporan Posisi Keuangan (Neraca)</span><span>Per 31 Januari 2026</span></div>
              <div className="sim-st-cols">
                <div>
                  <div className="sim-st-sec">Aset lancar</div>
                  {curAssets.map((a) => <div className="sim-st-row" key={a.code}><span>{a.name}</span><span>{rp(bal(a.code))}</span></div>)}
                  <div className="sim-st-row sub"><span>Total aset lancar</span><span>{rp(totalCur)}</span></div>
                  <div className="sim-st-sec">Aset tetap</div>
                  {fixAssets.map((a) => <div className="sim-st-row" key={a.code}><span>{a.name}</span><span>{a.type === 'kontra-aset' ? `(${rp(bal(a.code))})` : rp(bal(a.code))}</span></div>)}
                  <div className="sim-st-row sub"><span>Total aset tetap (neto)</span><span>{rp(totalFix)}</span></div>
                  <div className="sim-st-row grand"><span>TOTAL ASET</span><span>{rp(totalCur + totalFix)}</span></div>
                </div>
                <div>
                  <div className="sim-st-sec">Liabilitas</div>
                  {liab.map((a) => <div className="sim-st-row" key={a.code}><span>{a.name}</span><span>{rp(bal(a.code))}</span></div>)}
                  <div className="sim-st-row sub"><span>Total liabilitas</span><span>{rp(totalLiab)}</span></div>
                  <div className="sim-st-sec">Ekuitas</div>
                  <div className="sim-st-row"><span>Modal Ratna</span><span>{rp(equityEnd)}</span></div>
                  <div className="sim-st-row sub"><span>Total ekuitas</span><span>{rp(equityEnd)}</span></div>
                  <div className="sim-st-row grand"><span>TOTAL LIABILITAS + EKUITAS</span><span>{rp(totalLiab + equityEnd)}</span></div>
                </div>
              </div>
              <p className={totalCur + totalFix === totalLiab + equityEnd ? 'pos-text' : 'neg-text'} style={{ fontSize: 14, margin: '12px 0 0' }}>
                {totalCur + totalFix === totalLiab + equityEnd ? '✓ Aset = Liabilitas + Ekuitas. Persamaan akuntansi terpenuhi.' : '✗ Belum seimbang.'}
              </p>
            </div>
          </div>
          {allDone && (
            <div style={{ marginTop: 20 }}>
              <button className="btn primary" onClick={() => setTab('ujian')}>Lanjut ke Penilaian Kinerja →</button>
            </div>
          )}
        </div>
      )}

      {tab === 'akun' && (
        <div className="sim-panel">
          <h3>Bagan Akun (Chart of Accounts)</h3>
          <p className="muted" style={{ fontSize: 14.5 }}>Digit pertama kode menunjukkan kelompok: 1 aset, 2 liabilitas, 3 ekuitas, 4 pendapatan, 5 beban.</p>
          <table className="sim-table">
            <thead><tr><th>Kode</th><th>Akun</th><th>Kelompok</th><th>Normal</th><th>Keterangan</th></tr></thead>
            <tbody>
              {S.accounts.map((a) => (
                <tr key={a.code}>
                  <td className="mono" style={{ fontSize: 12.5 }}>{a.code}</td>
                  <td><strong>{a.name}</strong></td>
                  <td>{a.type}{a.group ? ` · ${a.group}` : ''}</td>
                  <td className="mono">{isDebitNormal(a) ? 'Debit' : 'Kredit'}</td>
                  <td className="muted" style={{ fontSize: 14 }}>{a.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'ujian' && (
        <div className="sim-panel">
          {!allDone ? (
            <div className="sim-result hint">🔒 Penilaian kinerja terbuka setelah semua {S.tasks.length} dokumen (termasuk penyesuaian) selesai dicatat. Progres: {solvedCount}/{S.tasks.length}.</div>
          ) : (
            <>
              <h3>Penilaian Kinerja Bulan Pertama</h3>
              <p className="muted" style={{ fontSize: 15 }}>
                Bu Ratna dan Mas Dimas ingin memastikan kamu benar-benar memahami angka-angka yang kamu susun. Jawab tanpa melihat tab laporan dulu, karena itulah latihan mengingat yang sebenarnya. Nilai minimal untuk naik jabatan: {Math.ceil(S.exam.length * 0.75)}/{S.exam.length}.
              </p>
              {S.exam.map((q, i) => {
                const v = st.exam[q.id];
                const correct = v != null && (q.kind === 'number' ? parseNum(v) === q.answer : Number(v) === q.answer);
                return (
                  <div key={q.id} className={`sim-q ${st.examSubmitted ? (correct ? 'right' : 'wrong') : ''}`}>
                    <div className="sim-q-text"><span className="mono faint">{i + 1}.</span> {q.q}</div>
                    {q.kind === 'number' ? (
                      <input className="field mono" style={{ maxWidth: 260 }} placeholder="Rp" disabled={st.examSubmitted} value={v ?? ''} onChange={(e) => setSt((s) => void (s.exam[q.id] = e.target.value))} />
                    ) : (
                      <div className="sim-options">
                        {q.options.map((o, j) => (
                          <label key={j} className={`sim-option ${String(j) === v ? 'on' : ''}`}>
                            <input type="radio" name={q.id} disabled={st.examSubmitted} checked={String(j) === v} onChange={() => setSt((s) => void (s.exam[q.id] = String(j)))} />
                            {o}
                          </label>
                        ))}
                      </div>
                    )}
                    {st.examSubmitted && <div className="sim-q-explain">{correct ? '✓ ' : `✗ Jawaban: ${q.kind === 'number' ? 'Rp' + rp(q.answer) : q.options[q.answer]}. `}{q.explain}</div>}
                  </div>
                );
              })}
              {!st.examSubmitted ? (
                <button className="btn primary" onClick={() => setSt((s) => void (s.examSubmitted = true))}>Serahkan jawaban</button>
              ) : (
                <div className={`sim-cert ${passed ? 'pass' : ''}`}>
                  {passed ? (
                    <>
                      <div style={{ fontSize: 40 }}>🎉</div>
                      <div className="mono faint" style={{ fontSize: 12 }}>SURAT KENAIKAN JABATAN</div>
                      <h3 style={{ margin: '6px 0' }}>Selamat! Kamu kini {S.nextRole}.</h3>
                      <p>Nilai {examScore}/{S.exam.length} · {firstTry}/{S.tasks.length} jurnal benar di percobaan pertama.</p>
                      <p className="muted" style={{ fontSize: 14.5 }}>
                        <em>“Laporan pertama kita! Sekarang aku tahu kedai ini untung Rp2,35 juta, dan kenapa kas tidak sama dengan laba. Bulan depan kita buka cabang kedua…”</em> — Ratna
                      </p>
                      <p className="faint" style={{ fontSize: 13 }}>Babak 2 (PT, cabang, payroll & PPh 21) sedang disiapkan.</p>
                    </>
                  ) : (
                    <>
                      <h3 style={{ margin: '0 0 6px' }}>Nilai {examScore}/{S.exam.length}: belum lulus, tapi itu justru bagus untuk belajar.</h3>
                      <p className="muted">Kesalahan saat menguji diri adalah momen belajar paling kuat. Baca penjelasan di atas, buka catatan terkait, lalu coba lagi besok.</p>
                    </>
                  )}
                  <button className="btn sm" onClick={() => setSt((s) => { s.examSubmitted = false; s.exam = {}; })}>Ulangi penilaian</button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      <div style={{ marginTop: 18, textAlign: 'right' }}>
        <button
          className="btn ghost sm"
          onClick={() => confirm('Mulai ulang Babak 1 dari awal? Semua jurnal di simulasi ini akan dihapus.') && update((r) => void delete r.sim[S.id])}
        >
          ↺ Mulai ulang babak
        </button>
      </div>
    </div>
  );
}
