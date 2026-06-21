import React from 'react';
import { StatNumber } from '../atoms/StatNumber';
import { TrendIndicator } from '../atoms/TrendIndicator';
import { Sparkline } from '../atoms/Sparkline';

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  trendInverted?: boolean;
  sparkData?: number[];
  sparkColor?: string;
  sparkLabels?: (string | number)[];
  sparkUnit?: string;
  accentClass?: string;
  valueColor?: string;
  valueSize?: 'sm' | 'md' | 'lg' | 'xl';
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  trend,
  trendLabel,
  trendInverted,
  sparkData,
  sparkColor,
  sparkLabels,
  sparkUnit,
  accentClass = 'accent-orange',
  valueColor,
  valueSize = 'lg',
  style,
  children,
}) => (
  <div className={`widget ${accentClass} fade-in`} style={{ display: 'flex', flexDirection: 'column', ...style }}>
    <span className="label">{label}</span>
    <StatNumber value={value} size={valueSize} color={valueColor} />
    {trend !== undefined && (
      <div style={{ marginTop: 5 }}>
        <TrendIndicator value={trend} suffix="%" label={trendLabel} inverted={trendInverted} />
      </div>
    )}
    {children}
    {sparkData && (
      <div style={{ marginTop: 'auto', paddingTop: 10 }}>
        <Sparkline
          data={sparkData}
          color={sparkColor ?? 'var(--nda)'}
          height={36}
          labels={sparkLabels}
          unit={sparkUnit}
        />
      </div>
    )}
  </div>
);
