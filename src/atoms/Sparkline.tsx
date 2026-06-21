import React, { useMemo, useRef, useState } from 'react';
import { ChartTooltip } from './ChartTooltip';

interface SparklineProps {
  data: number[];
  labels?: (string | number)[];
  unit?: string;
  width?: number;
  height?: number;
  color?: string;
  filled?: boolean;
}

export const Sparkline: React.FC<SparklineProps> = ({
  data, labels, unit = '', width = 120, height = 28, color = 'var(--nda)', filled = true,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number; idx: number } | null>(null);

  const { coords, line, area } = useMemo(() => {
    if (data.length < 2) return { coords: [], line: '', area: '' };
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const pad = 2;
    const coords = data.map((v, i) => ({
      x: pad + (i / (data.length - 1)) * (width - pad * 2),
      y: pad + (1 - (v - min) / range) * (height - pad * 2),
    }));
    const pts = coords.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const ar = `${pts} L${coords[coords.length - 1].x},${height} L${coords[0].x},${height} Z`;
    return { coords, line: pts, area: ar };
  }, [data, width, height]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || coords.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * width;
    let closest = 0;
    let minDist = Infinity;
    coords.forEach((c, i) => {
      const d = Math.abs(c.x - mx);
      if (d < minDist) { minDist = d; closest = i; }
    });
    setTip({ x: e.clientX, y: e.clientY, idx: closest });
  };

  return (
    <>
      <svg
        ref={svgRef}
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        style={{ overflow: 'visible', cursor: 'crosshair', display: 'block' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTip(null)}
      >
        {filled && <path d={area} fill={color} opacity={0.15} />}
        <path d={line} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
        {coords.map((c, i) => (
          <circle
            key={i}
            cx={c.x}
            cy={c.y}
            r={tip?.idx === i ? 3.5 : 2}
            fill={color}
            opacity={tip?.idx === i ? 1 : 0.4}
            style={{ transition: 'r 0.1s, opacity 0.1s' }}
          />
        ))}
      </svg>
      {tip && (
        <ChartTooltip x={tip.x} y={tip.y} visible>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>
            {labels ? labels[tip.idx] : `Point ${tip.idx + 1}`}
          </div>
          <div style={{ fontWeight: 700, color }}>
            {data[tip.idx].toFixed(1)}{unit}
          </div>
        </ChartTooltip>
      )}
    </>
  );
};
