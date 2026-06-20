import React from 'react';

type Alliance = 'NDA' | 'INDIA' | 'Others' | 'HIGH' | 'MED' | 'LOW';

const STYLES: Record<Alliance, { bg: string; color: string }> = {
  NDA:    { bg: 'rgba(249,115,22,0.18)', color: '#fb923c' },
  INDIA:  { bg: 'rgba(59,130,246,0.18)', color: '#60a5fa' },
  Others: { bg: 'rgba(139,92,246,0.18)', color: '#a78bfa' },
  HIGH:   { bg: 'rgba(239,68,68,0.18)',  color: '#f87171' },
  MED:    { bg: 'rgba(245,158,11,0.18)', color: '#fbbf24' },
  LOW:    { bg: 'rgba(16,185,129,0.18)', color: '#34d399' },
};

interface BadgeProps {
  label: Alliance | string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ label, size = 'sm' }) => {
  const style = STYLES[label as Alliance] ?? { bg: 'rgba(148,163,184,0.18)', color: '#94a3b8' };
  return (
    <span
      style={{
        background: style.bg,
        color: style.color,
        borderRadius: '20px',
        padding: size === 'sm' ? '2px 8px' : '4px 12px',
        fontSize: size === 'sm' ? '9px' : '11px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase' as const,
        whiteSpace: 'nowrap' as const,
      }}
    >
      {label}
    </span>
  );
};
