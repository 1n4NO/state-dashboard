import React from 'react';
import { NATIONAL_SUMMARIES } from '../data/electionData';
import type { StateData } from '../data/types';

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

  return (
    <div>
      <span className="label">NDA vs INDIA — Historical Seat Comparison</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 80, marginTop: 8 }}>
        {rows.map(r => (
          <div key={r.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            {/* Stacked bar */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 2 }}>{r.nda}</div>
              <div style={{ width: '80%', display: 'flex', flexDirection: 'column', height: `${(r.nda / maxSeats) * 70}px` }}>
                <div style={{ flex: 1, background: 'var(--nda)', borderRadius: '2px 2px 0 0', opacity: r.year === 2024 ? 1 : 0.65 }} />
              </div>
            </div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>{r.year}</div>
            <div style={{ fontSize: 8, color: 'var(--india)', marginTop: 1 }}>I:{r.india}</div>
          </div>
        ))}
      </div>
      {/* Majority line annotation for national */}
      {!stateData && (
        <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4, textAlign: 'center' }}>
          Majority threshold: 272 seats
        </div>
      )}
    </div>
  );
};
