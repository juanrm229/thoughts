import React, { useEffect, useMemo, useRef, useState } from 'react';
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, forceX, forceY, type SimulationNodeDatum } from 'd3-force';
import { load, stageOf, type Stage } from '../lib/store';

type N = { id: string; title: string; icon: string; subject: string; module: string; cards: number };
type L = { source: string; target: string };
type SimN = N & SimulationNodeDatum & { deg: number };

const STAGE_COLOR: Record<Stage, string> = {
  benih: 'var(--text-3)',
  tunas: '#8cc59f',
  tumbuh: '#4f9a6c',
  pohon: '#2c6e49',
};

function hashCards(noteId: string, count: number, allIds: string[]) {
  return allIds.filter((id) => id.startsWith(noteId + ':')).slice(0, count);
}

export default function Graph({
  data,
  focus,
  height = 560,
  compact = false,
}: {
  data: { nodes: N[]; links: L[] };
  focus?: string;
  height?: number;
  compact?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [, setTick] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const [stages, setStages] = useState<Record<string, Stage>>({});
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const width = compact ? 240 : 1000;

  // Subgraf: untuk graph lokal, ambil tetangga 2 langkah.
  const sub = useMemo(() => {
    if (!focus) return data;
    const near = new Set([focus]);
    for (let step = 0; step < 2; step++) {
      for (const l of data.links) {
        if (near.has(l.source)) near.add(l.target);
        if (near.has(l.target)) near.add(l.source);
      }
      if (compact && step === 0 && near.size > 8) break;
    }
    return { nodes: data.nodes.filter((n) => near.has(n.id)), links: data.links.filter((l) => near.has(l.source) && near.has(l.target)) };
  }, [data, focus, compact]);

  const sim = useMemo(() => {
    const deg = new Map<string, number>();
    sub.links.forEach((l) => {
      deg.set(l.source, (deg.get(l.source) || 0) + 1);
      deg.set(l.target, (deg.get(l.target) || 0) + 1);
    });
    const nodes: SimN[] = sub.nodes.map((n) => ({ ...n, deg: deg.get(n.id) || 0 }));
    const links = sub.links.map((l) => ({ ...l }));
    const s = forceSimulation(nodes)
      .force('link', forceLink(links).id((d: any) => d.id).distance(compact ? 55 : 110).strength(0.35))
      .force('charge', forceManyBody().strength(compact ? -140 : -700))
      .force('center', forceCenter(width / 2, height / 2))
      .force('collide', forceCollide(compact ? 16 : 44))
      .force('x', forceX(width / 2).strength(compact ? 0.05 : 0.035))
      .force('y', forceY(height / 2).strength(compact ? 0.05 : 0.09));
    return { s, nodes, links: links as unknown as { source: SimN; target: SimN }[] };
  }, [sub, width, height, compact]);

  useEffect(() => {
    sim.s.on('tick', () => setTick((t) => t + 1));
    return () => void sim.s.stop();
  }, [sim]);

  useEffect(() => {
    const paint = () => {
      const s = load();
      const ids: string[] = JSON.parse(document.getElementById('card-ids')?.textContent || '[]');
      const out: Record<string, Stage> = {};
      for (const n of data.nodes) out[n.id] = stageOf(s, n.id, hashCards(n.id, n.cards, ids));
      setStages(out);
    };
    paint();
    window.addEventListener('tanam:change', paint);
    return () => window.removeEventListener('tanam:change', paint);
  }, [data]);

  // Interaksi: seret node, geser kanvas, zoom dengan scroll.
  const drag = useRef<{ node?: SimN; pan?: { x: number; y: number; vx: number; vy: number }; moved: boolean } | null>(null);
  const toLocal = (e: React.PointerEvent | PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    const sx = ((e.clientX - r.left) / r.width) * width;
    const sy = ((e.clientY - r.top) / r.height) * height;
    return { x: (sx - view.x) / view.k, y: (sy - view.y) / view.k, sx, sy };
  };

  const onDown = (e: React.PointerEvent, node?: SimN) => {
    e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const p = toLocal(e);
    drag.current = node ? { node, moved: false } : { pan: { x: p.sx, y: p.sy, vx: view.x, vy: view.y }, moved: false };
    if (node) {
      node.fx = node.x;
      node.fy = node.y;
      sim.s.alphaTarget(0.3).restart();
    }
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    d.moved = true;
    const p = toLocal(e);
    if (d.node) {
      d.node.fx = p.x;
      d.node.fy = p.y;
    } else if (d.pan) {
      setView((v) => ({ ...v, x: d.pan!.vx + (p.sx - d.pan!.x), y: d.pan!.vy + (p.sy - d.pan!.y) }));
    }
  };
  const onUp = () => {
    const d = drag.current;
    if (d?.node) {
      if (!d.moved) window.location.href = `/catatan/${d.node.id}`;
      d.node.fx = null;
      d.node.fy = null;
      sim.s.alphaTarget(0);
    }
    drag.current = null;
  };
  const onWheel = (e: React.WheelEvent) => {
    if (compact) return;
    const p = toLocal(e as unknown as PointerEvent);
    const k = Math.min(3, Math.max(0.4, view.k * (e.deltaY < 0 ? 1.1 : 0.9)));
    setView({ k, x: p.sx - p.x * k, y: p.sy - p.y * k });
  };

  const neighbors = useMemo(() => {
    const key = hover ?? focus;
    if (!key) return null;
    const set = new Set([key]);
    sim.links.forEach((l) => {
      if (l.source.id === key) set.add(l.target.id);
      if (l.target.id === key) set.add(l.source.id);
    });
    return set;
  }, [hover, focus, sim]);

  return (
    <div className="graph-wrap" style={compact ? { borderRadius: 8 } : undefined}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        style={{ height: compact ? height : undefined, aspectRatio: compact ? undefined : `${width}/${height}` }}
        onPointerDown={(e) => onDown(e)}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onWheel={onWheel}
      >
        <g transform={`translate(${view.x},${view.y}) scale(${view.k})`}>
          {sim.links.map((l, i) => {
            const on = neighbors && neighbors.has(l.source.id) && neighbors.has(l.target.id) && (l.source.id === (hover ?? focus) || l.target.id === (hover ?? focus));
            return (
              <line
                key={i}
                x1={l.source.x}
                y1={l.source.y}
                x2={l.target.x}
                y2={l.target.y}
                stroke={on ? 'var(--accent)' : 'var(--border-2)'}
                strokeWidth={on ? 1.6 : 1}
                opacity={neighbors && !on ? 0.5 : 1}
              />
            );
          })}
          {sim.nodes.map((n) => {
            const r = (compact ? 4 : 6) + Math.sqrt(n.deg) * (compact ? 1.5 : 2.2);
            const dim = neighbors && !neighbors.has(n.id);
            const isFocus = n.id === focus;
            return (
              <g
                key={n.id}
                transform={`translate(${n.x ?? 0},${n.y ?? 0})`}
                style={{ cursor: 'pointer', opacity: dim ? 0.3 : 1, transition: 'opacity .2s' }}
                onPointerDown={(e) => onDown(e, n)}
                onPointerEnter={() => setHover(n.id)}
                onPointerLeave={() => setHover(null)}
              >
                <circle r={r} fill={STAGE_COLOR[stages[n.id] ?? 'benih']} stroke={isFocus ? 'var(--accent)' : 'var(--bg-elev)'} strokeWidth={isFocus ? 3 : 1.5} />
                {(!compact || isFocus || hover === n.id || sim.nodes.length < 9) && (
                  <text className="g-label" y={r + 13} textAnchor="middle" style={{ fontSize: compact ? 9.5 : 11.5, fontWeight: isFocus || hover === n.id ? 700 : 400 }}>
                    {n.title.length > 30 ? n.title.slice(0, 28) + '…' : n.title}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      {!compact && (
        <div className="graph-legend">
          {(['benih', 'tunas', 'tumbuh', 'pohon'] as Stage[]).map((s) => (
            <span key={s}><i style={{ background: STAGE_COLOR[s] }} />{s}</span>
          ))}
          <span>· seret node · scroll untuk zoom · klik untuk membuka</span>
        </div>
      )}
    </div>
  );
}
