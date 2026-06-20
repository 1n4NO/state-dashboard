import React from 'react';

export type IntelSeverity = 'alert' | 'positive' | 'neutral' | 'info';

interface IntelItemProps {
  time: string;
  text: string;
  severity?: IntelSeverity;
  state?: string;
}

const DOT_COLOR: Record<IntelSeverity, string> = {
  alert:    'var(--danger)',
  positive: 'var(--success)',
  neutral:  'var(--india)',
  info:     'var(--text-muted)',
};

export const IntelItem: React.FC<IntelItemProps> = ({ time, text, severity = 'neutral', state }) => (
  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
    <div style={{
      width: 7, height: 7, borderRadius: '50%',
      background: DOT_COLOR[severity],
      flexShrink: 0, marginTop: 4,
      boxShadow: `0 0 6px ${DOT_COLOR[severity]}`,
    }} />
    <div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 2 }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>{time}</span>
        {state && (
          <span style={{
            fontSize: 9, padding: '1px 5px', borderRadius: 10,
            background: 'var(--bg-surface)', color: 'var(--text-secondary)',
          }}>
            {state}
          </span>
        )}
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{text}</p>
    </div>
  </div>
);
