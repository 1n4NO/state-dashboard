import React from 'react';
import { ProgressBar } from '../atoms/ProgressBar';

interface PartyRow {
  name: string;
  seats: number;
  color: string;
  voteShare?: number;
}

interface PartyBreakdownProps {
  parties: PartyRow[];
  total: number;
}

export const PartyBreakdown: React.FC<PartyBreakdownProps> = ({ parties, total }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    {parties.map((p) => (
      <div key={p.name}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{p.name}</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {p.voteShare !== undefined && (
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{p.voteShare.toFixed(1)}%</span>
            )}
            <span style={{ fontSize: 11, fontWeight: 700, color: p.color }}>{p.seats}</span>
          </div>
        </div>
        <ProgressBar
          value={(p.seats / total) * 100}
          color={p.color}
          height={4}
          tooltipContent={`${p.name}: ${p.seats} seats (${((p.seats / total) * 100).toFixed(1)}%)`}
        />
      </div>
    ))}
  </div>
);
