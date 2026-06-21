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

  const BAR_AREA = 150; // px available for bars (excluding labels below)
  const LABEL_H = 28;  // year + india label height below each bar

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span className="label">NDA vs INDIA — Historical Seat Comparison</span>
        {/* Outer row: each column is exactly (BAR_AREA + LABEL_H) tall */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10, height: BAR_AREA + LABEL_H }}>
          {rows.map(r => {
            const barH = Math.max(4, Math.round((r.nda / maxSeats) * BAR_AREA));
            return (
              <div
                key={r.year}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}
                onMouseEnter={e => enter(e, r)}
                onMouseMove={move}
                onMouseLeave={leave}
              >
                {/* spacer pushes bar to bottom of bar area */}
                <div style={{ flex: 1 }} />
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 2 }}>{r.nda}</div>
                <div style={{
                  width: '85%',
                  height: barH,
                  background: 'var(--nda)',
                  borderRadius: '3px 3px 0 0',
                  opacity: r.year === 2024 ? 1 : 0.65,
                  transition: 'opacity 0.15s',
                }} />
                {/* fixed-height label area below bar */}
                <div style={{ height: LABEL_H, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{r.year}</div>
                  <div style={{ fontSize: 8, color: 'var(--india)', marginTop: 1 }}>I:{r.india}</div>
                </div>
              </div>
            );
          })}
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
