import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { STATE_DATA } from '../data/electionData';
import type { StateData } from '../data/types';

interface TurnoutChartProps {
  stateData?: StateData | null;
}

export const TurnoutChart: React.FC<TurnoutChartProps> = ({ stateData }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const data = stateData
    ? stateData.results.map(r => ({ label: String(r.year), value: r.turnout, year: r.year }))
    : [
        { label: '2014', value: 66.4, year: 2014 as const },
        { label: '2019', value: 67.4, year: 2019 as const },
        { label: '2024', value: 65.8, year: 2024 as const },
        // Also show top-5 states average for context
      ];

  // Add per-state turnout comparison if not stateData
  const stateRows = !stateData
    ? STATE_DATA
        .filter(s => s.results.find(r => r.year === 2024))
        .map(s => ({
            label: s.name.split(' ')[0].slice(0, 6),
            value: s.results.find(r => r.year === 2024)?.turnout ?? 0,
            year: 2024 as const,
          }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 10)
    : [];

  const chartData = stateData ? data : stateRows;

  useEffect(() => {
    if (!svgRef.current) return;
    const w = 360, h = 80;
    const padLeft = 24, padRight = 4, padBottom = 16, padTop = 4;
    const innerW = w - padLeft - padRight;
    const innerH = h - padBottom - padTop;

    const svg = d3.select(svgRef.current).attr('viewBox', `0 0 ${w} ${h}`);
    svg.selectAll('*').remove();

    if (chartData.length === 0) return;

    const xScale = d3.scaleBand()
      .domain(chartData.map(d => d.label))
      .range([padLeft, padLeft + innerW])
      .padding(0.25);

    const yMin = Math.max(0, Math.min(...chartData.map(d => d.value)) - 5);
    const yMax = Math.min(100, Math.max(...chartData.map(d => d.value)) + 5);
    const yScale = d3.scaleLinear().domain([yMin, yMax]).range([padTop + innerH, padTop]);

    // Bars
    svg.selectAll('rect')
      .data(chartData)
      .join('rect')
      .attr('x', d => xScale(d.label) ?? 0)
      .attr('y', d => yScale(d.value))
      .attr('width', xScale.bandwidth())
      .attr('height', d => padTop + innerH - yScale(d.value))
      .attr('fill', (_d, i) => i === 2 ? 'var(--india)' : 'rgba(59,130,246,0.5)')
      .attr('rx', 2);

    // X labels
    svg.selectAll('text.xl')
      .data(chartData)
      .join('text')
      .attr('class', 'xl')
      .attr('x', d => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
      .attr('y', h - 2)
      .attr('text-anchor', 'middle')
      .attr('fill', '#475569')
      .attr('font-size', 7)
      .text(d => d.label);

    // Value labels
    svg.selectAll('text.vl')
      .data(chartData)
      .join('text')
      .attr('class', 'vl')
      .attr('x', d => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
      .attr('y', d => yScale(d.value) - 2)
      .attr('text-anchor', 'middle')
      .attr('fill', '#94a3b8')
      .attr('font-size', 7)
      .text(d => `${d.value.toFixed(0)}%`);
  }, [chartData]);

  return (
    <div>
      <span className="label">{stateData ? 'Turnout by Election Year' : 'Turnout by State — 2024'}</span>
      <svg ref={svgRef} style={{ width: '100%', marginTop: 4 }} />
    </div>
  );
};
