import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as d3 from 'd3';
import { useDashboardStore } from '../store/dashboardStore';
import type { SelectedAC } from '../store/dashboardStore';

const PC_COLORS = [
  '#f97316','#3b82f6','#8b5cf6','#10b981','#f59e0b',
  '#ef4444','#06b6d4','#ec4899','#84cc16','#6366f1',
  '#fb923c','#60a5fa','#a78bfa','#34d399','#fbbf24',
  '#f87171','#22d3ee','#f472b6','#a3e635','#818cf8',
];

// Telangana's old districts (pre-2014, in the AC shapefile's DIST_NAME)
const TELANGANA_DISTRICTS = new Set([
  'ADILABAD','HYDERABAD','KARIMNAGAR','KHAMMAM',
  'MAHBUBNAGAR','MEDAK','NALGONDA','NIZAMABAD','RANGAREDDI','WARANGAL',
]);

/** Map from new state GeoJSON ST_NM → AC GeoJSON ST_NAME */
function getACStateName(stNm: string): string {
  const map: Record<string, string> = {
    'Odisha': 'ORISSA',
    'Uttarakhand': 'UTTARKHAND',
    'NCT of Delhi': 'DELHI',
    'Arunanchal Pradesh': 'ARUNACHAL PRADESH',
    'Jammu & Kashmir': 'JAMMU & KASHMIR',
  };
  return map[stNm] ?? stNm.toUpperCase();
}

function isTelangana(distName: string): boolean {
  return TELANGANA_DISTRICTS.has(distName?.toUpperCase());
}

export const StateMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectedRegion, selectedAC, setSelectedAC } = useDashboardStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, name: '', pc: '', visible: false });
  const geoDataRef = useRef<any>(null);
  const colorMapRef = useRef<Record<string, string>>({});

  const drawMap = useCallback(() => {
    if (!svgRef.current || !geoDataRef.current || !selectedRegion) return;

    const acStateName = getACStateName(selectedRegion);
    const isTG = selectedRegion === 'Telangana';

    const features = geoDataRef.current.features.filter((f: any) => {
      const sn = f.properties.ST_NAME ?? '';
      if (isTG) {
        // Telangana: filter by district within undivided AP
        return sn === 'ANDHRA PRADESH' && isTelangana(f.properties.DIST_NAME);
      }
      if (acStateName === 'ANDHRA PRADESH') {
        // Current AP: exclude Telangana districts
        return sn === 'ANDHRA PRADESH' && !isTelangana(f.properties.DIST_NAME);
      }
      return sn === acStateName;
    });

    if (features.length === 0) {
      // No AC data for this state/UT (islands, small UTs)
      const svg = d3.select(svgRef.current);
      svg.selectAll('*').remove();
      svg.attr('viewBox', '0 0 400 200');
      svg.append('text')
        .attr('x', 200).attr('y', 100)
        .attr('text-anchor', 'middle')
        .attr('fill', 'var(--text-muted)')
        .attr('font-size', '12px')
        .text('AC map not available for this region');
      return;
    }

    const stateGeo = { type: 'FeatureCollection', features };
    const container = containerRef.current;
    const w = container?.clientWidth || 480;
    const h = Math.round(w * 0.9);

    const svg = d3.select(svgRef.current);
    svg.attr('viewBox', `0 0 ${w} ${h}`);
    svg.selectAll('*').remove();

    const projection = d3.geoMercator().fitExtent([[12, 12], [w - 12, h - 40]], stateGeo as any);
    const path = d3.geoPath().projection(projection);

    // Stable color-per-PC, sorted alphabetically
    const pcNames = [...new Set(features.map((f: any) => f.properties.PC_NAME as string))].sort();
    colorMapRef.current = Object.fromEntries(pcNames.map((n, i) => [n, PC_COLORS[i % PC_COLORS.length]]));

    const g = svg.append('g');

    g.selectAll<SVGPathElement, any>('path')
      .data(features)
      .join('path')
      .attr('d', path as any)
      .attr('fill', (d: any) => {
        const base = colorMapRef.current[d.properties.PC_NAME] ?? '#1e2739';
        const isSelected = selectedAC?.ac_name === d.properties.AC_NAME;
        return isSelected ? base : base + 'cc';
      })
      .attr('stroke', (d: any) =>
        selectedAC?.ac_name === d.properties.AC_NAME
          ? 'rgba(255,255,255,0.9)'
          : 'rgba(0,0,0,0.5)'
      )
      .attr('stroke-width', (d: any) =>
        selectedAC?.ac_name === d.properties.AC_NAME ? 2 : 0.5
      )
      .style('cursor', 'pointer')
      .on('mousemove', (event: MouseEvent, d: any) => {
        setTooltip({
          x: event.clientX + 12,
          y: event.clientY - 10,
          name: d.properties.AC_NAME ?? 'Unknown',
          pc: d.properties.PC_NAME ?? '',
          visible: true,
        });
        const el = event.currentTarget as Element;
        if (selectedAC?.ac_name !== d.properties.AC_NAME) {
          d3.select(el).attr('stroke', 'rgba(255,255,255,0.6)').attr('stroke-width', 1.2);
        }
      })
      .on('mouseleave', (event: MouseEvent, d: any) => {
        setTooltip(t => ({ ...t, visible: false }));
        const el = event.currentTarget as Element;
        if (selectedAC?.ac_name !== d.properties.AC_NAME) {
          d3.select(el).attr('stroke', 'rgba(0,0,0,0.5)').attr('stroke-width', 0.5);
        }
      })
      .on('click', (_event: MouseEvent, d: any) => {
        const ac: SelectedAC = {
          ac_name: d.properties.AC_NAME ?? '',
          pc_name: d.properties.PC_NAME ?? '',
          ac_no: Number(d.properties.AC_NO) || 0,
          dist: d.properties.DIST_NAME ?? '',
        };
        setSelectedAC(ac);
      });

    // AC name labels for larger features
    const labelThreshold = 800;
    g.selectAll('text')
      .data(features.filter((d: any) => {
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
      .attr('fill', 'rgba(255,255,255,0.75)')
      .attr('font-size', '6px')
      .attr('pointer-events', 'none')
      .text((d: any) => {
        const name: string = d.properties.AC_NAME ?? '';
        return name.length > 10 ? name.split(' ')[0] : name;
      });

    // PC color legend at bottom
    const legendY = h - 32;
    const legendG = svg.append('g').attr('transform', `translate(8, ${legendY})`);
    const visiblePCs = pcNames.slice(0, Math.min(pcNames.length, Math.floor(w / 80)));
    visiblePCs.forEach((pc, i) => {
      const lg = legendG.append('g').attr('transform', `translate(${i * Math.min(80, w / visiblePCs.length)}, 0)`);
      lg.append('rect').attr('width', 8).attr('height', 8).attr('rx', 1)
        .attr('fill', colorMapRef.current[pc]);
      lg.append('text').attr('x', 11).attr('y', 7)
        .attr('fill', 'rgba(255,255,255,0.5)').attr('font-size', '6.5px')
        .text(pc.length > 10 ? pc.slice(0, 9) + '…' : pc);
    });
  }, [selectedRegion, selectedAC, setSelectedAC]);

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
      {!loading && !error && (
        <svg ref={svgRef} style={{ width: '100%', display: 'block' }} />
      )}
      {!loading && !error && !selectedAC && (
        <div style={{ marginTop: 4, fontSize: 9, color: 'var(--text-muted)' }}>
          Each color = one Lok Sabha constituency. Click any AC to drill down →
        </div>
      )}
      {tooltip.visible && (
        <div className="map-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 3 }}>{tooltip.name}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>PC: {tooltip.pc}</div>
          <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>Click to view details →</div>
        </div>
      )}
    </div>
  );
};
