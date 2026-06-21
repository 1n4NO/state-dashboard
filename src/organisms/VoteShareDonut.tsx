import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ChartTooltip } from '../atoms/ChartTooltip';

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

interface TipState {
  x: number; y: number; label: string; value: number; pct: string; color: string;
}

export const VoteShareDonut: React.FC<VoteShareDonutProps> = ({
  slices, centerLabel, centerSub, size = 100,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tip, setTip] = useState<TipState | null>(null);
  const total = slices.reduce((a, s) => a + s.value, 0);

  const setTipRef = useRef(setTip);
  setTipRef.current = setTip;

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const r = size / 2;
    const outerR = r - 4;
    const innerR = outerR * 0.62;

    const pie = d3.pie<Slice>().value(d => d.value).sort(null);
    const arc = d3.arc<d3.PieArcDatum<Slice>>().innerRadius(innerR).outerRadius(outerR);
    const arcHover = d3.arc<d3.PieArcDatum<Slice>>().innerRadius(innerR).outerRadius(outerR + 4);

    const g = svg.append('g').attr('transform', `translate(${r},${r})`);

    g.selectAll('path')
      .data(pie(slices))
      .join('path')
      .attr('d', arc)
      .attr('fill', d => d.data.color)
      .attr('stroke', 'var(--bg-widget)')
      .attr('stroke-width', 1.5)
      .style('cursor', 'pointer')
      .on('mouseover', (event: MouseEvent, d) => {
        d3.select(event.currentTarget as Element).attr('d', arcHover(d) ?? '');
        setTipRef.current({
          x: event.clientX,
          y: event.clientY,
          label: d.data.label,
          value: d.data.value,
          pct: ((d.data.value / total) * 100).toFixed(1),
          color: d.data.color,
        });
      })
      .on('mousemove', (event: MouseEvent, d) => {
        setTipRef.current(t => t ? { ...t, x: event.clientX, y: event.clientY } : {
          x: event.clientX,
          y: event.clientY,
          label: d.data.label,
          value: d.data.value,
          pct: ((d.data.value / total) * 100).toFixed(1),
          color: d.data.color,
        });
      })
      .on('mouseout', (event: MouseEvent, d) => {
        d3.select(event.currentTarget as Element).attr('d', arc(d) ?? '');
        setTipRef.current(null);
      });

    if (centerLabel) {
      g.append('text')
        .attr('text-anchor', 'middle').attr('dy', '-0.1em')
        .attr('fill', 'var(--text-primary)').attr('font-size', size * 0.16).attr('font-weight', '700')
        .text(centerLabel);
    }
    if (centerSub) {
      g.append('text')
        .attr('text-anchor', 'middle').attr('dy', '1.1em')
        .attr('fill', 'var(--text-muted)').attr('font-size', size * 0.10)
        .text(centerSub);
    }
  }, [slices, centerLabel, centerSub, size, total]);

  return (
    <>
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
      {tip && (
        <ChartTooltip x={tip.x} y={tip.y} visible>
          <div style={{ fontWeight: 700, color: tip.color, marginBottom: 3 }}>{tip.label}</div>
          <div style={{ color: 'var(--text-secondary)' }}>
            {tip.value} seats &nbsp;·&nbsp; {tip.pct}%
          </div>
        </ChartTooltip>
      )}
    </>
  );
};
