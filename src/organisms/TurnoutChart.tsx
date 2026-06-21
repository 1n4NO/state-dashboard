import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { STATE_DATA } from '../data/electionData';
import type { StateData } from '../data/types';
import { ChartTooltip } from '../atoms/ChartTooltip';

interface TurnoutChartProps {
  stateData?: StateData | null;
}

interface TipState {
  x: number; y: number; label: string; value: number;
}

export const TurnoutChart: React.FC<TurnoutChartProps> = ({ stateData }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<TipState | null>(null);
  const [chartH, setChartH] = useState(120);

  const data = stateData
    ? stateData.results.map(r => ({ label: String(r.year), value: r.turnout }))
    : [
        { label: '2014', value: 66.4 },
        { label: '2019', value: 67.4 },
        { label: '2024', value: 65.8 },
      ];

  const stateRows = !stateData
    ? STATE_DATA
        .filter(s => s.results.find(r => r.year === 2024))
        .map(s => ({
          label: s.name.split(' ')[0].slice(0, 6),
          value: s.results.find(r => r.year === 2024)?.turnout ?? 0,
        }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 10)
    : [];

  const chartData = stateData ? data : stateRows;

  // Keep a stable ref to setTip so D3 closures always have the latest setter
  const setTipRef = useRef(setTip);
  setTipRef.current = setTip;

  // Measure container height so bars can fill it
  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(entries => {
      const h = entries[0].contentRect.height;
      if (h > 0) setChartH(h);
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const w = 400;
    const h = chartH;
    const padLeft = 4, padRight = 4, padBottom = 16, padTop = 6;
    const innerW = w - padLeft - padRight;
    const innerH = h - padBottom - padTop;

    const svg = d3.select(svgRef.current).attr('viewBox', `0 0 ${w} ${h}`);
    svg.selectAll('*').remove();

    if (chartData.length === 0) return;

    const xScale = d3.scaleBand()
      .domain(chartData.map(d => d.label))
      .range([padLeft, padLeft + innerW])
      .padding(0.2);

    const yMin = Math.max(0, Math.min(...chartData.map(d => d.value)) - 5);
    const yMax = Math.min(100, Math.max(...chartData.map(d => d.value)) + 5);
    const yScale = d3.scaleLinear().domain([yMin, yMax]).range([padTop + innerH, padTop]);

    const barFill = (_d: (typeof chartData)[0], i: number) =>
      i === chartData.length - 1 ? 'var(--india)' : 'rgba(59,130,246,0.45)';

    svg.selectAll<SVGRectElement, (typeof chartData)[0]>('rect')
      .data(chartData)
      .join('rect')
      .attr('x', d => xScale(d.label) ?? 0)
      .attr('y', d => yScale(d.value))
      .attr('width', xScale.bandwidth())
      .attr('height', d => Math.max(0, padTop + innerH - yScale(d.value)))
      .attr('fill', barFill)
      .attr('rx', 2)
      .style('cursor', 'pointer')
      .on('mouseover', (event: MouseEvent, d) => {
        setTipRef.current({ x: event.clientX, y: event.clientY, label: d.label, value: d.value });
      })
      .on('mousemove', (event: MouseEvent, d) => {
        setTipRef.current({ x: event.clientX, y: event.clientY, label: d.label, value: d.value });
      })
      .on('mouseout', () => {
        setTipRef.current(null);
      });

    // X labels
    svg.selectAll('text.xl')
      .data(chartData)
      .join('text')
      .attr('class', 'xl')
      .attr('x', d => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
      .attr('y', h - 3)
      .attr('text-anchor', 'middle')
      .attr('fill', '#475569')
      .attr('font-size', 8)
      .attr('pointer-events', 'none')
      .text(d => d.label);

    // Value labels above bars
    svg.selectAll('text.vl')
      .data(chartData)
      .join('text')
      .attr('class', 'vl')
      .attr('x', d => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
      .attr('y', d => yScale(d.value) - 3)
      .attr('text-anchor', 'middle')
      .attr('fill', '#94a3b8')
      .attr('font-size', 8)
      .attr('pointer-events', 'none')
      .text(d => `${d.value.toFixed(0)}%`);
  }, [chartData, chartH]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <span className="label">{stateData ? 'Turnout by Election Year' : 'Turnout by State — 2024'}</span>
      <div ref={containerRef} style={{ flex: 1, minHeight: 0, marginTop: 4 }}>
        <svg ref={svgRef} preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>
      {tip && (
        <ChartTooltip x={tip.x} y={tip.y} visible>
          <div style={{ fontWeight: 700, color: 'var(--india)', marginBottom: 3 }}>{tip.label}</div>
          <div style={{ color: 'var(--text-secondary)' }}>
            Turnout: <strong>{tip.value.toFixed(1)}%</strong>
          </div>
        </ChartTooltip>
      )}
    </div>
  );
};
