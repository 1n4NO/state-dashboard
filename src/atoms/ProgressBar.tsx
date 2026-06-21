import React, { useState } from 'react';
import { ChartTooltip } from './ChartTooltip';

interface ProgressBarProps {
  value: number;      // 0-100
  color?: string;
  height?: number;
  label?: string;
  sublabel?: string;
  showValue?: boolean;
  tooltipContent?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value, color = 'var(--nda)', height = 5, label, sublabel, showValue = false, tooltipContent,
}) => {
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);

  const tipText = tooltipContent ?? `${label ? label + ': ' : ''}${value.toFixed(1)}%`;

  return (
    <>
      <div style={{ width: '100%' }}>
        {(label || showValue) && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            {label && <span style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{label}</span>}
            {sublabel && <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{sublabel}</span>}
            {showValue && !sublabel && (
              <span style={{ fontSize: 10, color, fontWeight: 600 }}>{value.toFixed(1)}%</span>
            )}
          </div>
        )}
        <div style={{ background: 'var(--bg-surface)', borderRadius: height, height, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${Math.min(100, Math.max(0, value))}%`,
              background: color,
              borderRadius: height,
              transition: 'width 0.6s ease',
              cursor: 'default',
            }}
            onMouseEnter={e => setTip({ x: e.clientX, y: e.clientY })}
            onMouseMove={e => setTip({ x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setTip(null)}
          />
        </div>
      </div>
      {tip && (
        <ChartTooltip x={tip.x} y={tip.y} visible>
          <span style={{ color }}>{tipText}</span>
        </ChartTooltip>
      )}
    </>
  );
};
