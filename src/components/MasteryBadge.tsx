import React from 'react';
import { STAGES, stageOf, useStore } from '../lib/store';

export default function MasteryBadge({ noteId, cardIds, withHint = false }: { noteId: string; cardIds: string[]; withHint?: boolean }) {
  const stage = useStore((s) => stageOf(s, noteId, cardIds), React) ?? 'benih';
  const st = STAGES[stage];
  return (
    <span className={`stage ${stage}`} title={st.hint}>
      {st.icon} {st.label}
      {withHint && <span className="faint" style={{ fontSize: 12, marginLeft: 4 }}>· {st.hint}</span>}
    </span>
  );
}
