import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Slice {
  label: string;
  value: number;
  color: string;
}

interface VoteShareDonutProps {
  slices: Slice[];
  centerLabel?: string;
  centerSub?: string;
  size?: number;
}

export const VoteShareDonut: React.FC<VoteShareDonutProps> = ({
  slices, centerLabel, centerSub, size = 100,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const total = slices.reduce((a, s) => a + s.value, 0);

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const r = size / 2;
    const outerR = r - 4;
    const innerR = outerR * 0.62;

    const pie = d3.pie<Slice>().value(d => d.value).sort(null);
    const arc = d3.arc<d3.PieArcDatum<Slice>>().innerRadius(innerR).outerRadius(outerR);

    const g = svg.append('g').attr('transform', `translate(${r},${r})`);

    g.selectAll('path')
      .data(pie(slices))
      .join('path')
      .attr('d', arc)
      .attr('fill', d => d.data.color)
      .attr('stroke', '#141924')
      .attr('stroke-width', 1.5);

    if (centerLabel) {
      g.append('text')
        .attr('text-anchor', 'middle').attr('dy', '-0.1em')
        .attr('fill', '#f1f5f9').attr('font-size', size * 0.16).attr('font-weight', '700')
        .text(centerLabel);
    }
    if (centerSub) {
      g.append('text')
        .attr('text-anchor', 'middle').attr('dy', '1.1em')
        .attr('fill', '#475569').attr('font-size', size * 0.10)
        .text(centerSub);
    }
  }, [slices, centerLabel, centerSub, size]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg ref={svgRef} width={size} height={size} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        {slices.map(s => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color, flexShrink: 0 }} />
              <span style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{s.label}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                {((s.value / total) * 100).toFixed(1)}%
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: s.color }}>{s.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
