import React, { useState } from 'react';
import { NATIONAL_SUMMARIES } from '../data/electionData';
import type { StateData } from '../data/types';
import { ChartTooltip } from '../atoms/ChartTooltip';

interface HistoricalBarsProps {
  stateData?: StateData | null;
}

export const HistoricalBars: React.FC<HistoricalBarsProps> = ({ stateData }) => {
  const rows = stateData
    ? stateData.results.map(r => ({
        year: r.year,
        nda: r.nda,
        india: r.india,
        others: r.others,
        total: r.totalSeats,
      }))
    : NATIONAL_SUMMARIES.map(s => ({
        year: s.year,
        nda: s.ndaTotal,
        india: s.indiaTotal,
        others: s.othersTotal,
        total: 543,
      }));

  const maxSeats = Math.max(...rows.map(r => r.total));

  const [tip, setTip] = useState<{
    x: number; y: number;
    year: number; nda: number; india: number; others: number; total: number;
  } | null>(null);

  const enter = (e: React.MouseEvent, r: typeof rows[0]) =>
    setTip({ x: e.clientX, y: e.clientY, ...r });
  const move  = (e: React.MouseEvent) =>
    setTip(t => t ? { ...t, x: e.clientX, y: e.clientY } : null);
  const leave = () => setTip(null);

  return (
    <>
      <div>
        <span className="label">NDA vs INDIA — Historical Seat Comparison</span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 80, marginTop: 8 }}>
          {rows.map(r => (
            <div
              key={r.year}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, cursor: 'pointer' }}
              onMouseEnter={e => enter(e, r)}
              onMouseMove={move}
              onMouseLeave={leave}
            >
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 2 }}>{r.nda}</div>
                <div style={{ width: '80%', display: 'flex', flexDirection: 'column', height: `${(r.nda / maxSeats) * 70}px` }}>
                  <div style={{
                    flex: 1, background: 'var(--nda)',
                    borderRadius: '2px 2px 0 0',
                    opacity: r.year === 2024 ? 1 : 0.65,
                    transition: 'opacity 0.15s',
                  }} />
                </div>
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>{r.year}</div>
              <div style={{ fontSize: 8, color: 'var(--india)', marginTop: 1 }}>I:{r.india}</div>
            </div>
          ))}
        </div>
        {!stateData && (
          <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4, textAlign: 'center' }}>
            Majority threshold: 272 seats
          </div>
        )}
      </div>
      {tip && (
        <ChartTooltip x={tip.x} y={tip.y} visible>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{tip.year}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div>
              <span style={{ color: 'var(--nda)', fontWeight: 700 }}>NDA</span>
              <span style={{ color: 'var(--text-secondary)', marginLeft: 6 }}>
                {tip.nda} seats
                {tip.total === 543 && tip.nda >= 272 && (
                  <span style={{ color: 'var(--success)', marginLeft: 4 }}>✓ Majority</span>
                )}
              </span>
            </div>
            <div>
              <span style={{ color: 'var(--india)', fontWeight: 700 }}>INDIA</span>
              <span style={{ color: 'var(--text-secondary)', marginLeft: 6 }}>{tip.india} seats</span>
            </div>
            <div>
              <span style={{ color: 'var(--others)', fontWeight: 700 }}>Others</span>
              <span style={{ color: 'var(--text-secondary)', marginLeft: 6 }}>{tip.others} seats</span>
            </div>
            {tip.total === 543 && (
              <div style={{ borderTop: '1px solid var(--border)', marginTop: 3, paddingTop: 3, fontSize: 10, color: 'var(--text-muted)' }}>
                Majority: 272 · NDA {tip.nda >= 272 ? 'secured' : `needs ${272 - tip.nda} more`}
              </div>
            )}
          </div>
        </ChartTooltip>
      )}
    </>
  );
};
