import React from 'react';

interface StatNumberProps {
  value: string | number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  mono?: boolean;
}

const SIZE_MAP = { sm: 18, md: 24, lg: 30, xl: 40 };

export const StatNumber: React.FC<StatNumberProps> = ({
  value,
  size = 'lg',
  color = 'var(--text-primary)',
  mono = false,
}) => (
  <div style={{
    fontSize: SIZE_MAP[size],
    fontWeight: 700,
    color,
    lineHeight: 1,
    fontFamily: mono ? 'var(--font-mono)' : 'inherit',
    letterSpacing: '-0.02em',
  }}>
    {value}
  </div>
);
