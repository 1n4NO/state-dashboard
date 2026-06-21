import React, { useState } from 'react';
import { ChartTooltip } from '../atoms/ChartTooltip';

interface SeatSplitBarProps {
  nda: number;
  india: number;
  others?: number;
  total: number;
  height?: number;
  showLabels?: boolean;
}

export const SeatSplitBar: React.FC<SeatSplitBarProps> = ({
  nda, india, total, height = 8, showLabels = true,
}) => {
  const others = total - nda - india;
  const ndaPct   = (nda    / total) * 100;
  const indiaPct = (india  / total) * 100;
  const othersPct = (others / total) * 100;
  const majorityLine = (272 / total) * 100;

  const [tip, setTip] = useState<{
    x: number; y: number; label: string; seats: number; pct: number; color: string;
  } | null>(null);

  const enter = (
    e: React.MouseEvent, label: string, seats: number, pct: number, color: string,
  ) => setTip({ x: e.clientX, y: e.clientY, label, seats, pct, color });

  const move = (e: React.MouseEvent) =>
    setTip(t => t ? { ...t, x: e.clientX, y: e.clientY } : null);

  const leave = () => setTip(null);

  return (
    <>
      <div style={{ width: '100%' }}>
        <div style={{
          position: 'relative', borderRadius: height, overflow: 'hidden',
          height, display: 'flex', cursor: 'pointer',
        }}>
          <div
            style={{ width: `${ndaPct}%`, background: 'var(--nda)', transition: 'width 0.6s ease' }}
            onMouseEnter={e => enter(e, 'NDA', nda, ndaPct, 'var(--nda)')}
            onMouseMove={move}
            onMouseLeave={leave}
          />
          <div
            style={{ width: `${indiaPct}%`, background: 'var(--india)', transition: 'width 0.6s ease' }}
            onMouseEnter={e => enter(e, 'INDIA', india, indiaPct, 'var(--india)')}
            onMouseMove={move}
            onMouseLeave={leave}
          />
          <div
            style={{ flex: 1, background: 'var(--others)', opacity: 0.7, transition: 'width 0.6s ease' }}
            onMouseEnter={e => enter(e, 'Others', others, othersPct, 'var(--others)')}
            onMouseMove={move}
            onMouseLeave={leave}
          />
          {total === 543 && (
            <div style={{
              position: 'absolute', left: `${majorityLine}%`,
              top: 0, bottom: 0, width: 2,
              background: 'rgba(255,255,255,0.4)',
            }} />
          )}
        </div>
        {showLabels && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5, fontSize: 10 }}>
            <span style={{ color: 'var(--nda)' }}>NDA {nda}</span>
            <span style={{ color: 'var(--text-muted)' }}>|272|</span>
            <span style={{ color: 'var(--india)' }}>{india} INDIA</span>
          </div>
        )}
      </div>
      {tip && (
        <ChartTooltip x={tip.x} y={tip.y} visible>
          <div style={{ fontWeight: 700, color: tip.color, marginBottom: 3 }}>{tip.label}</div>
          <div style={{ color: 'var(--text-secondary)' }}>
            {tip.seats} seats &nbsp;·&nbsp; {tip.pct.toFixed(1)}%
          </div>
          {total === 543 && tip.label === 'NDA' && (
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
              {nda >= 272 ? '✓ Majority' : `${272 - nda} short of majority`}
            </div>
          )}
        </ChartTooltip>
      )}
    </>
  );
};
