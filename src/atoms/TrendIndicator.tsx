import React from 'react';

interface TrendIndicatorProps {
  value: number;
  suffix?: string;
  label?: string;
  inverted?: boolean; // if true, positive = bad (e.g. anti-incumbency)
}

export const TrendIndicator: React.FC<TrendIndicatorProps> = ({
  value,
  suffix = '',
  label,
  inverted = false,
}) => {
  const isPositive = inverted ? value < 0 : value > 0;
  const isNeutral = value === 0;
  const color = isNeutral ? 'var(--text-muted)' : isPositive ? 'var(--success)' : 'var(--danger)';
  const arrow = isNeutral ? '—' : value > 0 ? '▲' : '▼';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color, fontSize: 11 }}>
      <span>{arrow}</span>
      <span style={{ fontWeight: 600 }}>
        {Math.abs(value).toFixed(1)}{suffix}
      </span>
      {label && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{label}</span>}
    </div>
  );
};
