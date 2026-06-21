import React from 'react';
import { createPortal } from 'react-dom';

interface ChartTooltipProps {
  x: number;
  y: number;
  visible: boolean;
  children: React.ReactNode;
}

export const ChartTooltip: React.FC<ChartTooltipProps> = ({ x, y, visible, children }) => {
  if (!visible) return null;
  return createPortal(
    <div style={{
      position: 'fixed',
      left: x + 14,
      top: y - 12,
      background: 'var(--bg-widget)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      padding: '7px 10px',
      fontSize: 11,
      color: 'var(--text-primary)',
      pointerEvents: 'none',
      zIndex: 10000,
      boxShadow: '0 4px 20px var(--shadow)',
      whiteSpace: 'nowrap',
      lineHeight: 1.5,
    }}>
      {children}
    </div>,
    document.body
  );
};
