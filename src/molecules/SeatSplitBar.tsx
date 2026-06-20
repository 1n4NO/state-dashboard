import React from 'react';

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
  const ndaPct  = (nda / total) * 100;
  const indiaPct = (india / total) * 100;
  const majorityLine = (272 / total) * 100;

  return (
    <div style={{ width: '100%' }}>
      <div style={{ position: 'relative', borderRadius: height, overflow: 'hidden', height, display: 'flex' }}>
        <div style={{ width: `${ndaPct}%`, background: 'var(--nda)', transition: 'width 0.6s ease' }} />
        <div style={{ width: `${indiaPct}%`, background: 'var(--india)', transition: 'width 0.6s ease' }} />
        <div style={{ flex: 1, background: 'var(--others)', opacity: 0.7, transition: 'width 0.6s ease' }} />
        {/* Majority line */}
        {total === 543 && (
          <div style={{
            position: 'absolute',
            left: `${majorityLine}%`,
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
  );
};
