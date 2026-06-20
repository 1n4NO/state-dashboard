import React from 'react';
import { IntelItem } from '../molecules/IntelItem';
import type { IntelSeverity } from '../molecules/IntelItem';

interface IntelEntry {
  time: string;
  text: string;
  severity: IntelSeverity;
  state?: string;
}

// Static feed — in production, replace with live API
const INTEL: IntelEntry[] = [
  { time: '2h ago', severity: 'alert',    state: 'Uttar Pradesh', text: 'SP posts highest single-election gain in UP since 1993 — 32 seat swing vs 2019.' },
  { time: '4h ago', severity: 'positive', state: 'Madhya Pradesh', text: 'BJP retains all 29 seats in MP for second consecutive election. Clean sweep.' },
  { time: '6h ago', severity: 'alert',    state: 'Maharashtra',    text: 'NDA suffers biggest loss in Maharashtra — down 24 seats from 2019 to 2024.' },
  { time: '1d ago', severity: 'neutral',  state: 'West Bengal',    text: 'TMC recovers 17 seats from BJP in 2024, reversing 2019 swing partially.' },
  { time: '1d ago', severity: 'positive', state: 'Odisha',         text: 'BJP sweeps Odisha 20/21 — BJD shut out for first time since 2004.' },
  { time: '2d ago', severity: 'alert',    state: 'Rajasthan',      text: 'NDA drops 10 seats in Rajasthan despite holding state assembly government.' },
  { time: '2d ago', severity: 'info',     state: 'Tamil Nadu',     text: 'DMK-led INDIA sweeps all 39 seats — NDA\'s lowest-ever TN vote share at 2.7%.' },
  { time: '3d ago', severity: 'neutral',  state: 'Andhra Pradesh', text: 'TDP-led NDA comeback: 0 → 21 seats after YSRCP collapse in AP 2024.' },
];

export const IntelFeed: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto', maxHeight: 280 }}>
    {INTEL.map((item, i) => (
      <IntelItem key={i} time={item.time} text={item.text} severity={item.severity} state={item.state} />
    ))}
  </div>
);
