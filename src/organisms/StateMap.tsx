import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as d3 from 'd3';
import { useDashboardStore } from '../store/dashboardStore';

export const StateMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectedRegion } = useDashboardStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, name: '', pc: '', visible: false });
  const geoDataRef = useRef<any>(null);

  const drawMap = useCallback(() => {
    if (!svgRef.current || !geoDataRef.current || !selectedRegion) return;

    const stateName = selectedRegion.toUpperCase();
    const features = geoDataRef.current.features.filter(
      (f: any) => f.properties.ST_NAME?.toUpperCase() === stateName ||
                  f.properties.ST_NAME?.toUpperCase().includes(stateName.split(' ')[0])
    );
    if (features.length === 0) return;

    const stateGeo = { type: 'FeatureCollection', features };
    const container = containerRef.current;
    const w = container?.clientWidth || 480;
    const h = Math.round(w * 0.95);

    const svg = d3.select(svgRef.current);
    svg.attr('viewBox', `0 0 ${w} ${h}`);
    svg.selectAll('*').remove();

    const projection = d3.geoMercator().fitSize([w, h], stateGeo as any);
    const path = d3.geoPath().projection(projection);

    // Color ACs by Lok Sabha constituency (same PC = same hue)
    const pcNames = [...new Set(features.map((f: any) => f.properties.PC_NAME as string))];
    const pcColors = ['#f97316','#fb923c','#ea580c','#c2410c','#9a3412',
                      '#3b82f6','#60a5fa','#2563eb','#1d4ed8','#1e40af',
                      '#8b5cf6','#a78bfa','#7c3aed','#6d28d9','#10b981',
                      '#34d399','#059669','#14b8a6','#f59e0b','#d97706'];
    const colorMap = Object.fromEntries(pcNames.map((n, i) => [n, pcColors[i % pcColors.length]]));

    const g = svg.append('g');

    g.selectAll<SVGPathElement, any>('path')
      .data(features)
      .join('path')
      .attr('d', path as any)
      .attr('fill', (d: any) => {
        const c = colorMap[d.properties.PC_NAME] ?? '#1e2739';
        return c + 'cc'; // slight transparency
      })
      .attr('stroke', '#0c1018')
      .attr('stroke-width', 0.4)
      .style('cursor', 'default')
      .on('mousemove', (event: MouseEvent, d: any) => {
        setTooltip({
          x: event.clientX + 12,
          y: event.clientY - 10,
          name: d.properties.AC_NAME ?? 'Unknown',
          pc: d.properties.PC_NAME ?? '',
          visible: true,
        });
        d3.select(event.currentTarget as Element).attr('stroke', 'rgba(255,255,255,0.6)').attr('stroke-width', 1);
      })
      .on('mouseleave', (event: MouseEvent) => {
        setTooltip(t => ({ ...t, visible: false }));
        d3.select(event.currentTarget as Element).attr('stroke', '#0c1018').attr('stroke-width', 0.4);
      });
  }, [selectedRegion]);

  useEffect(() => {
    if (geoDataRef.current) { drawMap(); return; }
    setLoading(true);
    d3.json('/india_ac.geojson')
      .then((data) => { geoDataRef.current = data; setLoading(false); drawMap(); })
      .catch(() => { setError('Failed to load constituency data'); setLoading(false); });
  }, [drawMap]);

  useEffect(() => {
    const obs = new ResizeObserver(() => drawMap());
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [drawMap]);

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
      {loading && (
        <div style={{ height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Loading constituencies…</div>
        </div>
      )}
      {error && (
        <div style={{ height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger)', fontSize: 13 }}>
          {error}
        </div>
      )}
      {!loading && !error && <svg ref={svgRef} style={{ width: '100%', display: 'block' }} />}
      <div style={{ marginTop: 5, fontSize: 9, color: 'var(--text-muted)' }}>
        Color = Lok Sabha constituency (PC). Assembly constituencies shown.
      </div>
      {tooltip.visible && (
        <div className="map-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 3 }}>{tooltip.name}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>PC: {tooltip.pc}</div>
        </div>
      )}
    </div>
  );
};
