import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as d3 from 'd3';
import { useDashboardStore } from '../store/dashboardStore';
import { getStateByGeoName } from '../data/electionData';

interface TooltipState {
  x: number; y: number; name: string;
  nda: number; india: number; others: number; total: number; visible: boolean;
}

const ndaColor = (pct: number) => {
  if (pct >= 80) return '#c2410c';
  if (pct >= 60) return '#ea580c';
  if (pct >= 40) return '#f97316';
  if (pct >= 25) return '#fb923c';
  return '#fdba74';
};

const indiaColor = (pct: number) => {
  if (pct >= 80) return '#1d4ed8';
  if (pct >= 60) return '#2563eb';
  if (pct >= 40) return '#3b82f6';
  if (pct >= 25) return '#60a5fa';
  return '#93c5fd';
};

function getStateColor(stNm: string, year: 2014 | 2019 | 2024): string {
  const state = getStateByGeoName(stNm);
  if (!state) return '#1e2739';
  const result = state.results.find(r => r.year === year);
  if (!result) return '#1e2739';
  const ndaPct = (result.nda / result.totalSeats) * 100;
  const indiaPct = (result.india / result.totalSeats) * 100;
  if (result.leadingAlliance === 'NDA') return ndaColor(ndaPct);
  if (result.leadingAlliance === 'INDIA') return indiaColor(indiaPct);
  return '#7c3aed';
}

export const IndiaMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectedYear, setSelectedRegion, setLevel, setStateDetail, setHoveredState } = useDashboardStore();

  // Keep a ref to selectedYear so drawMap can read latest value without being recreated
  const yearRef = useRef(selectedYear);
  yearRef.current = selectedYear;

  const [tooltip, setTooltip] = useState<TooltipState>({
    x: 0, y: 0, name: '', nda: 0, india: 0, others: 0, total: 0, visible: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const geoDataRef = useRef<any>(null);

  // Full map draw (only runs on load + resize)
  const drawMap = useCallback(() => {
    if (!svgRef.current || !geoDataRef.current) return;
    const container = containerRef.current;
    const w = container?.clientWidth || 560;
    const h = Math.round(w * 0.85);

    const svg = d3.select(svgRef.current);
    svg.attr('viewBox', `0 0 ${w} ${h}`);
    svg.selectAll('*').remove();

    const projection = d3.geoMercator().fitSize([w, h], geoDataRef.current);
    const path = d3.geoPath().projection(projection);

    const g = svg.append('g');

    g.selectAll<SVGPathElement, any>('path')
      .data(geoDataRef.current.features)
      .join('path')
      .attr('class', 'state-path')
      .attr('d', path as any)
      .attr('fill', (d: any) => getStateColor(d.properties.ST_NM, yearRef.current))
      .attr('stroke', '#0c1018')
      .attr('stroke-width', 0.8)
      .style('cursor', 'pointer')
      .on('mousemove', (event: MouseEvent, d: any) => {
        const state = getStateByGeoName(d.properties.ST_NM);
        const result = state?.results.find(r => r.year === yearRef.current);
        setTooltip({
          x: event.clientX + 12,
          y: event.clientY - 10,
          name: state?.name ?? d.properties.ST_NM,
          nda: result?.nda ?? 0,
          india: result?.india ?? 0,
          others: result?.others ?? 0,
          total: result?.totalSeats ?? 0,
          visible: true,
        });
        setHoveredState(d.properties.ST_NM);
        d3.select(event.currentTarget as Element)
          .attr('stroke', 'rgba(255,255,255,0.5)').attr('stroke-width', 1.5);
      })
      .on('mouseleave', (event: MouseEvent) => {
        setTooltip(t => ({ ...t, visible: false }));
        setHoveredState(null);
        d3.select(event.currentTarget as Element)
          .attr('stroke', '#0c1018').attr('stroke-width', 0.8);
      })
      .on('click', (_event: MouseEvent, d: any) => {
        const state = getStateByGeoName(d.properties.ST_NM);
        if (!state) return;
        setSelectedRegion(d.properties.ST_NM);
        setStateDetail(state);
        setLevel('state');
        window.location.hash = `#state/${encodeURIComponent(d.properties.ST_NM)}`;
      });

    // State labels for larger states
    const labelThreshold = 30000;
    g.selectAll('text')
      .data(geoDataRef.current.features.filter((d: any) => {
        try {
          const b = path.bounds(d);
          return (b[1][0]-b[0][0]) * (b[1][1]-b[0][1]) > labelThreshold;
        } catch { return false; }
      }))
      .join('text')
      .attr('transform', (d: any) => {
        const c = path.centroid(d);
        return `translate(${c[0]},${c[1]})`;
      })
      .attr('text-anchor', 'middle')
      .attr('fill', 'rgba(255,255,255,0.55)')
      .attr('font-size', '7px')
      .attr('pointer-events', 'none')
      .text((d: any) => {
        const state = getStateByGeoName(d.properties.ST_NM);
        return state?.name.split(' ')[0] ?? '';
      });
  }, [setHoveredState, setLevel, setSelectedRegion, setStateDetail]);
  // NOTE: selectedYear is intentionally NOT in deps — we use yearRef and updateColors instead

  // Targeted color update — only updates fill attributes, no full redraw
  const updateColors = useCallback(() => {
    if (!svgRef.current || !geoDataRef.current) return;
    d3.select(svgRef.current)
      .selectAll<SVGPathElement, any>('.state-path')
      .attr('fill', (d: any) => getStateColor(d.properties.ST_NM, yearRef.current));
  }, []);

  // Load data once
  useEffect(() => {
    if (geoDataRef.current) { drawMap(); return; }
    setLoading(true);
    d3.json('/india_state.geojson')
      .then((data) => {
        geoDataRef.current = data;
        setLoading(false);
        drawMap();
      })
      .catch(() => {
        setError('Failed to load map data');
        setLoading(false);
      });
  }, [drawMap]);

  // Redraw on resize
  useEffect(() => {
    const obs = new ResizeObserver(() => drawMap());
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [drawMap]);

  // Update ONLY colors when year changes (fast, no full redraw)
  useEffect(() => {
    updateColors();
  }, [selectedYear, updateColors]);

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
      {loading && (
        <div style={{ height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
          <div className="skeleton" style={{ width: 200, height: 12 }} />
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Loading map…</div>
        </div>
      )}
      {error && (
        <div style={{ height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger)', fontSize: 13 }}>
          {error}
        </div>
      )}
      {!loading && !error && (
        <svg ref={svgRef} style={{ width: '100%', display: 'block' }} />
      )}
      {/* Legend */}
      {!loading && !error && (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
          {[
            { color: '#c2410c', label: 'NDA >80%' },
            { color: '#f97316', label: 'NDA 40–80%' },
            { color: '#fdba74', label: 'NDA <40%' },
            { color: '#3b82f6', label: 'INDIA led' },
            { color: '#7c3aed', label: 'Regional' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
              <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{label}</span>
            </div>
          ))}
        </div>
      )}
      {/* Tooltip */}
      {tooltip.visible && (
        <div className="map-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 5 }}>{tooltip.name}</div>
          {tooltip.total > 0 && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                <span style={{ color: 'var(--nda)' }}>NDA</span>
                <span style={{ color: 'var(--nda)', fontWeight: 700 }}>{tooltip.nda}/{tooltip.total}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                <span style={{ color: 'var(--india)' }}>INDIA</span>
                <span style={{ color: 'var(--india)', fontWeight: 700 }}>{tooltip.india}/{tooltip.total}</span>
              </div>
              {tooltip.others > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                  <span style={{ color: 'var(--others)' }}>Others</span>
                  <span style={{ color: 'var(--others)', fontWeight: 700 }}>{tooltip.others}</span>
                </div>
              )}
              <div style={{ marginTop: 6, fontSize: 9, color: 'var(--text-muted)' }}>Click to drill down →</div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
