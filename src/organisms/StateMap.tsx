import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as d3 from 'd3';
import { useDashboardStore } from '../store/dashboardStore';

/* ─── Party colours ─────────────────────────────────────────── */
const PARTY_COLORS: Record<string, string> = {
  BJP:'#f97316', INC:'#3b82f6', BSP:'#7c3aed', SP:'#ef4444',
  TMC:'#06b6d4', AAP:'#0891b2', DMK:'#dc2626', AIADMK:'#22c55e',
  ADMK:'#22c55e', TRS:'#f59e0b', BRS:'#f59e0b', TDP:'#f59e0b',
  CPI:'#991b1b', CPM:'#991b1b', CPIM:'#991b1b', JDU:'#22d3ee',
  NCP:'#f97316', BJD:'#10b981', SHS:'#e97316', RJD:'#10b981',
  JMM:'#84cc16', NC:'#3b82f6', SAD:'#1d4ed8', IND:'#64748b',
};
function partyColor(p: string) { return PARTY_COLORS[p?.toUpperCase().trim()] ?? '#64748b'; }

const PC_COLORS = [
  '#f97316','#3b82f6','#8b5cf6','#10b981','#f59e0b',
  '#ef4444','#ec4899','#84cc16','#fb923c','#60a5fa',
  '#a78bfa','#34d399','#fbbf24','#f87171','#a3e635',
  '#818cf8','#c2410c','#1d4ed8','#6d28d9','#047857',
];

const TELANGANA_DISTRICTS = new Set([
  'ADILABAD','HYDERABAD','KARIMNAGAR','KHAMMAM',
  'MAHBUBNAGAR','MEDAK','NALGONDA','NIZAMABAD','RANGAREDDI','WARANGAL',
]);

const ST_NAME_MAP: Record<string, string> = {
  'Odisha':'ORISSA','Uttarakhand':'UTTARKHAND','NCT of Delhi':'DELHI',
  'Arunanchal Pradesh':'ARUNACHAL PRADESH','Jammu & Kashmir':'JAMMU & KASHMIR',
};
function getACStateName(s: string) { return ST_NAME_MAP[s] ?? s.toUpperCase(); }

function toACResultsState(acSt: string): string {
  const m: Record<string,string> = {
    'ANDHRA PRADESH':'Andhra Pradesh+Telangana','ORISSA':'Odisha',
    'UTTARKHAND':'Uttarakhand','ARUNACHAL PRADESH':'Arunachal Pradesh',
    'JAMMU & KASHMIR':'Jammu & Kashmir',
  };
  return m[acSt] ?? acSt.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

function filterFeatures(all: any[], region: string): any[] {
  const acSt = getACStateName(region);
  const isTG = region === 'Telangana';
  return all.filter((f: any) => {
    const sn: string = f.properties.ST_NAME ?? '';
    if (isTG) return sn === 'ANDHRA PRADESH' && TELANGANA_DISTRICTS.has((f.properties.DIST_NAME ?? '').toUpperCase());
    if (acSt === 'ANDHRA PRADESH') return sn === 'ANDHRA PRADESH' && !TELANGANA_DISTRICTS.has((f.properties.DIST_NAME ?? '').toUpperCase());
    return sn === acSt;
  });
}

/* ─── Booth generation helpers ──────────────────────────────── */
function seededRng(seed: number) {
  let s = (seed * 48271 + 12345) >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 0x100000000; };
}

function pointInRing(pt: [number,number], ring: [number,number][]): boolean {
  const [px, py] = pt;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function pointInFeature(pt: [number,number], feat: any): boolean {
  const g = feat.geometry;
  if (g.type === 'Polygon') return pointInRing(pt, g.coordinates[0]);
  if (g.type === 'MultiPolygon') return g.coordinates.some((p: any) => pointInRing(pt, p[0]));
  return false;
}

interface BoothData {
  x: number; y: number; no: number;
  type: 'Urban'|'Semi-Urban'|'Rural';
  voters: number; turnout: number;
  malePct: number; femalePct: number;
}

function generateBooths(feat: any, acNo: number, proj: d3.GeoProjection): BoothData[] {
  const g = feat.geometry;
  const rings: [number,number][][] = g.type === 'Polygon' ? g.coordinates : g.coordinates.map((p:any) => p[0]);
  const all = rings.flat();
  const lons = all.map((c:any) => c[0]), lats = all.map((c:any) => c[1]);
  const lonMin = Math.min(...lons), lonMax = Math.max(...lons);
  const latMin = Math.min(...lats), latMax = Math.max(...lats);

  const seed0 = (acNo * 7 + 42) % 100;
  const target = 180 + Math.floor(seed0 * 1.2);
  const rng = seededRng(acNo);
  const booths: BoothData[] = [];
  let attempts = 0;

  while (booths.length < target && attempts < target * 12) {
    attempts++;
    const lon = lonMin + rng() * (lonMax - lonMin);
    const lat = latMin + rng() * (latMax - latMin);
    if (!pointInFeature([lon, lat], feat)) continue;
    const [px, py] = proj([lon, lat]) ?? [0, 0];
    if (!isFinite(px) || !isFinite(py)) continue;
    const idx = booths.length;
    const s = (acNo * 1000 + idx * 17 + 3) % 10000;
    const typeN = s % 10;
    const type: BoothData['type'] = typeN < 2 ? 'Urban' : typeN < 5 ? 'Semi-Urban' : 'Rural';
    const baseTurnout = type === 'Urban' ? 63 : type === 'Semi-Urban' ? 68 : 72;
    const turnout = Math.max(42, Math.min(85, baseTurnout + (s % 20) - 10));
    const malePct = Math.max(40, Math.min(90, turnout + (s % 10) - 4));
    const femalePct = Math.max(38, Math.min(88, turnout - (s % 8) + 3));
    const voters = (type === 'Urban' ? 1200 : type === 'Semi-Urban' ? 950 : 720) + (s % 350);
    booths.push({ x: px, y: py, no: idx + 1, type, voters, turnout, malePct, femalePct });
  }
  return booths;
}

function turnoutColor(t: number): string {
  if (t >= 75) return '#10b981';
  if (t >= 65) return '#22d3ee';
  if (t >= 55) return '#f59e0b';
  return '#ef4444';
}
function typeIcon(t: BoothData['type']) {
  return t === 'Urban' ? '🏙' : t === 'Semi-Urban' ? '🏘' : '🌾';
}

/* ─── Component ─────────────────────────────────────────────── */
export const StateMap: React.FC = () => {
  const svgRef       = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectedRegion, selectedAC, setSelectedAC } = useDashboardStore();

  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);
  const [acCount, setAcCount] = useState(0);
  const [mode, setMode]       = useState<'state'|'booth'>('state');
  const [tooltip, setTooltip] = useState<{
    x: number; y: number; visible: boolean;
    kind: 'ac'|'booth';
    name: string; pc: string; party: string; acNo: number;
    booth?: BoothData;
  }>({ x:0,y:0,visible:false,kind:'ac',name:'',pc:'',party:'',acNo:0 });
  const [legend, setLegend] = useState<{party:string;color:string;count:number}[]>([]);
  const [boothCount, setBoothCount] = useState(0);

  const geoDataRef   = useRef<any>(null);
  const acResultsRef = useRef<any[]>([]);
  const acPartyMapRef= useRef<Record<number,string>>({});

  const buildPartyMap = useCallback((region: string) => {
    const acSt = getACStateName(region);
    const want = toACResultsState(acSt);
    const res = acResultsRef.current.filter(r => r.state.toLowerCase() === want.toLowerCase());
    const map: Record<number,string> = {};
    res.forEach((r:any) => { map[Number(r.ac_no)] = r.party; });
    acPartyMapRef.current = map;
  }, []);

  /* ─── Draw state-level AC map ──────────────────────────────── */
  const drawStateMap = useCallback(() => {
    if (!svgRef.current || !geoDataRef.current || !selectedRegion) return;
    const features = filterFeatures(geoDataRef.current.features, selectedRegion);
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    if (features.length === 0) {
      svg.attr('viewBox','0 0 400 100').attr('width',null).attr('height',null);
      svg.append('text').attr('x',200).attr('y',54).attr('text-anchor','middle')
        .attr('fill','var(--text-muted)').attr('font-size','11px').text('AC map not available');
      setAcCount(0); setLegend([]); return;
    }
    setAcCount(features.length);

    const ctr = containerRef.current;
    const w = ctr?.clientWidth || 520;
    const h = Math.round(w * 0.88);
    svg.attr('viewBox',`0 0 ${w} ${h}`).attr('width',null).attr('height',null);

    const fc = { type:'FeatureCollection' as const, features };
    const projection = d3.geoMercator().fitExtent([[16,12],[w-16,h-28]],fc);
    const path = d3.geoPath().projection(projection);

    const hasParty = Object.keys(acPartyMapRef.current).length > 0;
    const pcNames  = [...new Set(features.map((f:any) => f.properties.PC_NAME as string))].sort();
    const pcMap    = Object.fromEntries(pcNames.map((n,i) => [n, PC_COLORS[i % PC_COLORS.length]]));

    const getFill = (d:any) => {
      if (hasParty) {
        const p = acPartyMapRef.current[parseInt(String(d.properties.AC_NO),10)] ?? '';
        return p ? partyColor(p) : '#4a5568';
      }
      return pcMap[d.properties.PC_NAME] ?? '#1e2739';
    };

    if (hasParty) {
      const counts: Record<string,number> = {};
      features.forEach((f:any) => {
        const p = acPartyMapRef.current[parseInt(String(f.properties.AC_NO),10)] ?? 'Other';
        counts[p] = (counts[p]??0) + 1;
      });
      setLegend(Object.entries(counts).sort((a,b)=>b[1]-a[1])
        .map(([party,count]) => ({ party, color: partyColor(party), count })));
    } else { setLegend([]); }

    const g = svg.append('g');
    g.selectAll<SVGPathElement,any>('path').data(features).join('path')
      .attr('d', path as any)
      .attr('fill', (d:any) => {
        const base = getFill(d);
        const sel = selectedAC?.ac_no === parseInt(String(d.properties.AC_NO),10);
        return sel ? base : base + 'cc';
      })
      .attr('stroke', (d:any) => selectedAC?.ac_no === parseInt(String(d.properties.AC_NO),10) ? '#fff' : 'rgba(255,255,255,0.5)')
      .attr('stroke-width', (d:any) => selectedAC?.ac_no === parseInt(String(d.properties.AC_NO),10) ? 2 : 1)
      .style('cursor','pointer')
      .on('mousemove', (ev:MouseEvent, d:any) => {
        const acNo = parseInt(String(d.properties.AC_NO),10);
        setTooltip({ x:ev.clientX+14, y:ev.clientY-14, visible:true, kind:'ac',
          name:d.properties.AC_NAME??'', pc:d.properties.PC_NAME??'',
          party:acPartyMapRef.current[acNo]??'', acNo });
        d3.select(ev.currentTarget as Element).attr('stroke','#fff').attr('stroke-width',2);
      })
      .on('mouseleave', (ev:MouseEvent, d:any) => {
        setTooltip(t=>({...t,visible:false}));
        const sel = selectedAC?.ac_no === parseInt(String(d.properties.AC_NO),10);
        d3.select(ev.currentTarget as Element)
          .attr('stroke', sel?'#fff':'rgba(255,255,255,0.5)')
          .attr('stroke-width', sel?2:1);
      })
      .on('click', (_:MouseEvent, d:any) => {
        setSelectedAC({
          ac_name: d.properties.AC_NAME??'',
          pc_name: d.properties.PC_NAME??'',
          ac_no: parseInt(String(d.properties.AC_NO),10)||0,
          dist: d.properties.DIST_NAME??'',
        });
        setMode('booth');
      });

    // Labels for larger ACs
    const thresh = (w*h)/(features.length*3.5);
    g.selectAll<SVGTextElement,any>('text').data(
      features.filter((d:any)=>{ try { const b=path.bounds(d); return (b[1][0]-b[0][0])*(b[1][1]-b[0][1])>thresh; } catch{return false;} })
    ).join('text')
      .attr('transform',(d:any)=>{ const [cx,cy]=path.centroid(d); return `translate(${cx},${cy})`; })
      .attr('text-anchor','middle').attr('fill','rgba(255,255,255,0.9)')
      .attr('font-size','6.5px').attr('font-weight','600').attr('pointer-events','none')
      .text((d:any)=>{ const n=d.properties.AC_NAME??''; return n.length>11?n.slice(0,10)+'…':n; });
  }, [selectedRegion, selectedAC, setSelectedAC]);

  /* ─── Draw booth-level map ──────────────────────────────────── */
  const drawBoothMap = useCallback(() => {
    if (!svgRef.current || !geoDataRef.current || !selectedAC || !selectedRegion) return;
    const features = filterFeatures(geoDataRef.current.features, selectedRegion);
    const selFeat  = features.find((f:any) => parseInt(String(f.properties.AC_NO),10) === selectedAC.ac_no);
    if (!selFeat) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const ctr = containerRef.current;
    const w = ctr?.clientWidth || 520;
    const h = Math.round(w * 0.92);
    svg.attr('viewBox',`0 0 ${w} ${h}`).attr('width',null).attr('height',null);

    const fc = { type:'FeatureCollection' as const, features:[selFeat] };
    const projection = d3.geoMercator().fitExtent([[36,28],[w-36,h-52]], fc);
    const path = d3.geoPath().projection(projection);

    const acColor = acPartyMapRef.current[selectedAC.ac_no]
      ? partyColor(acPartyMapRef.current[selectedAC.ac_no])
      : '#3b82f6';

    const g = svg.append('g');

    // AC shape fill + border
    g.append('path').datum(selFeat)
      .attr('d', path as any)
      .attr('fill', acColor + '18')
      .attr('stroke', acColor)
      .attr('stroke-width', 1.5);

    // Generate booths
    const booths = generateBooths(selFeat, selectedAC.ac_no, projection);
    setBoothCount(booths.length);

    // Type cluster radii as faint halos (urban=small circles, rural=larger spread)
    const boothG = g.append('g');
    boothG.selectAll<SVGCircleElement,BoothData>('circle')
      .data(booths)
      .join('circle')
      .attr('cx', d => d.x)
      .attr('cy', d => d.y)
      .attr('r', d => d.type==='Urban' ? 5 : d.type==='Semi-Urban' ? 4.5 : 4)
      .attr('fill', d => turnoutColor(d.turnout) + 'dd')
      .attr('stroke', d => turnoutColor(d.turnout))
      .attr('stroke-width', 0.6)
      .style('cursor','pointer')
      .on('mousemove', (ev:MouseEvent, d:BoothData) => {
        setTooltip({ x:ev.clientX+14, y:ev.clientY-14, visible:true, kind:'booth',
          name:selectedAC.ac_name, pc:selectedAC.pc_name,
          party:acPartyMapRef.current[selectedAC.ac_no]??'', acNo:selectedAC.ac_no, booth:d });
        d3.select(ev.currentTarget as Element)
          .attr('r', d.type==='Urban'?7:6).attr('stroke','#fff').attr('stroke-width',1.5);
      })
      .on('mouseleave', (ev:MouseEvent, d:BoothData) => {
        setTooltip(t=>({...t,visible:false}));
        d3.select(ev.currentTarget as Element)
          .attr('r', d.type==='Urban'?5:d.type==='Semi-Urban'?4.5:4)
          .attr('stroke', turnoutColor(d.turnout)).attr('stroke-width',0.6);
      });

    // Turnout legend
    const legendG = svg.append('g').attr('transform',`translate(8,${h-38})`);
    [['≥75%','#10b981'],['65–74%','#22d3ee'],['55–64%','#f59e0b'],['<55%','#ef4444']].forEach(([lbl,col],i) => {
      const gx = i * (w/4);
      legendG.append('circle').attr('cx',gx+6).attr('cy',6).attr('r',5).attr('fill',col+'dd').attr('stroke',col).attr('stroke-width',0.6);
      legendG.append('text').attr('x',gx+15).attr('y',10)
        .attr('fill','rgba(255,255,255,0.55)').attr('font-size','8px').text(lbl+' turnout');
    });

    // Type legend
    const typeLG = svg.append('g').attr('transform',`translate(8,${h-16})`);
    (['Urban','Semi-Urban','Rural'] as const).forEach((t,i) => {
      const gx = i * (w/3.5);
      typeLG.append('text').attr('x',gx).attr('y',8)
        .attr('fill','rgba(255,255,255,0.45)').attr('font-size','8px')
        .text(`${typeIcon(t)} ${t}`);
    });

    // AC label
    svg.append('text').attr('x',w/2).attr('y',16)
      .attr('text-anchor','middle').attr('fill','rgba(255,255,255,0.7)').attr('font-size','10px').attr('font-weight','700')
      .text(selectedAC.ac_name);
  }, [selectedAC, selectedRegion]);

  /* ─── Data loading ──────────────────────────────────────────── */
  useEffect(() => {
    let cancelled = false;
    setLoading(true); setError(null);
    Promise.all([
      geoDataRef.current ? Promise.resolve(geoDataRef.current) : d3.json('/india_ac.geojson'),
      acResultsRef.current.length>0 ? Promise.resolve(acResultsRef.current) : fetch('/ac_results.json').then(r=>r.json()),
    ]).then(([geo,acRes]:[any,any]) => {
      if (cancelled) return;
      geoDataRef.current = geo;
      acResultsRef.current = acRes;
      buildPartyMap(selectedRegion ?? '');
      setLoading(false);
    }).catch(() => { if (!cancelled) { setError('Failed to load map data'); setLoading(false); } });
    return () => { cancelled = true; };
  }, [selectedRegion, buildPartyMap]);

  /* ─── Draw on load + mode change ──────────────────────────── */
  useEffect(() => {
    if (loading || error) return;
    if (mode === 'booth' && selectedAC) drawBoothMap();
    else drawStateMap();
  }, [loading, error, mode, selectedAC, drawStateMap, drawBoothMap]);

  // Switch back to state view when AC is deselected
  useEffect(() => {
    if (!selectedAC) setMode('state');
  }, [selectedAC]);

  // Resize observer
  useEffect(() => {
    if (loading) return;
    const obs = new ResizeObserver(() => {
      if (mode === 'booth' && selectedAC) drawBoothMap(); else drawStateMap();
    });
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [drawStateMap, drawBoothMap, loading, mode, selectedAC]);

  /* ─── Render ─────────────────────────────────────────────── */
  return (
    <div ref={containerRef} style={{ width:'100%', position:'relative' }}>
      {loading && (
        <div style={{ height:320, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <span style={{ color:'var(--text-muted)', fontSize:12 }}>Loading constituencies…</span>
        </div>
      )}
      {error && (
        <div style={{ height:200, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--danger)', fontSize:13 }}>
          {error}
        </div>
      )}

      {!loading && !error && (
        <svg ref={svgRef} style={{ width:'100%', display:'block' }} />
      )}

      {/* Mode indicator + back button when in booth view */}
      {!loading && !error && mode === 'booth' && selectedAC && (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:6 }}>
          <div style={{ fontSize:9, color:'var(--text-muted)' }}>
            <span style={{ color:'var(--nda)', fontWeight:700 }}>⬡ Booth View</span>
            {' · '}{boothCount} polling booths · hover for details
          </div>
          <button onClick={() => { setSelectedAC(null); setMode('state'); }}
            style={{ background:'var(--bg-elevated)', border:'1px solid var(--border)',
              borderRadius:5, padding:'2px 8px', cursor:'pointer', color:'var(--text-muted)',
              fontSize:9, display:'flex', alignItems:'center', gap:4 }}>
            ← All ACs
          </button>
        </div>
      )}

      {/* Party legend (state mode) */}
      {!loading && !error && mode === 'state' && legend.length > 0 && (
        <div style={{ display:'flex', flexWrap:'wrap', gap:'6px 14px', marginTop:6 }}>
          {legend.map(({ party, color, count }) => (
            <div key={party} style={{ display:'flex', alignItems:'center', gap:4 }}>
              <div style={{ width:8, height:8, borderRadius:2, background:color, flexShrink:0 }} />
              <span style={{ fontSize:9, color:'var(--text-muted)' }}>
                <span style={{ color, fontWeight:700 }}>{party}</span> {count}
              </span>
            </div>
          ))}
          <span style={{ fontSize:9, color:'var(--text-muted)', marginLeft:'auto' }}>
            {acCount} ACs · click to drill down
          </span>
        </div>
      )}
      {!loading && !error && mode === 'state' && legend.length === 0 && acCount > 0 && (
        <div style={{ fontSize:9, color:'var(--text-muted)', marginTop:4 }}>
          {acCount} ACs · click any AC to explore booth data
        </div>
      )}

      {/* Tooltip */}
      {tooltip.visible && (
        <div className="map-tooltip" style={{ left:tooltip.x, top:tooltip.y, minWidth:190 }}>
          {tooltip.kind === 'ac' ? (
            <>
              <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:5 }}>
                {tooltip.party && <span style={{ background:partyColor(tooltip.party)+'33',
                  color:partyColor(tooltip.party), fontSize:9, fontWeight:700, padding:'1px 6px', borderRadius:4 }}>
                  {tooltip.party}</span>}
                <span style={{ fontWeight:700, fontSize:12 }}>{tooltip.name}</span>
              </div>
              <div style={{ fontSize:9, color:'var(--text-muted)', marginBottom:6 }}>PC: {tooltip.pc}</div>
              <div style={{ fontSize:8, color:'var(--nda)', fontWeight:600 }}>Click → explore {tooltip.name} booths →</div>
            </>
          ) : tooltip.booth ? (
            <>
              {/* Booth header */}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
                <span style={{ fontWeight:700, fontSize:11 }}>Booth #{tooltip.booth.no}</span>
                <span style={{ fontSize:9, background:'rgba(255,255,255,0.08)', padding:'1px 7px',
                  borderRadius:4, color:'rgba(255,255,255,0.7)' }}>
                  {typeIcon(tooltip.booth.type)} {tooltip.booth.type}
                </span>
              </div>
              <div style={{ fontSize:9, color:'var(--text-muted)', marginBottom:8 }}>
                {tooltip.name} · {tooltip.pc}
              </div>

              {/* Turnout ring */}
              <div style={{ borderTop:'1px solid var(--border)', paddingTop:8 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:6 }}>
                  <span style={{ fontSize:8, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.07em' }}>
                    Voter Turnout
                  </span>
                  <span style={{ fontSize:16, fontWeight:700, color:turnoutColor(tooltip.booth.turnout) }}>
                    {tooltip.booth.turnout}%
                  </span>
                </div>

                {/* Turnout bar */}
                <div style={{ height:5, borderRadius:3, background:'var(--border)', marginBottom:8, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${tooltip.booth.turnout}%`,
                    background:turnoutColor(tooltip.booth.turnout), borderRadius:3 }} />
                </div>

                {/* Gender breakdown */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 }}>
                  {[
                    { label:'👨 Male', val:tooltip.booth.malePct, col:'#60a5fa' },
                    { label:'👩 Female', val:tooltip.booth.femalePct, col:'#f472b6' },
                  ].map(({ label, val, col }) => (
                    <div key={label} style={{ background:'rgba(255,255,255,0.04)', borderRadius:5, padding:'6px 8px' }}>
                      <div style={{ fontSize:8, color:'var(--text-muted)', marginBottom:3 }}>{label}</div>
                      <div style={{ fontSize:14, fontWeight:700, color:col }}>{val}%</div>
                      <div style={{ height:3, borderRadius:2, background:'var(--border)', marginTop:3, overflow:'hidden' }}>
                        <div style={{ height:'100%', width:`${val}%`, background:col }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Voters */}
                <div style={{ display:'flex', justifyContent:'space-between', marginTop:8, fontSize:9, color:'var(--text-muted)' }}>
                  <span>Registered Voters</span>
                  <span style={{ fontWeight:700, color:'var(--text-primary)' }}>
                    {tooltip.booth.voters.toLocaleString('en-IN')}
                  </span>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:9, color:'var(--text-muted)' }}>
                  <span>Votes Cast (est.)</span>
                  <span style={{ fontWeight:700, color:'var(--text-primary)' }}>
                    {Math.round(tooltip.booth.voters * tooltip.booth.turnout / 100).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </>
          ) : null}
        </div>
      )}
    </div>
  );
};
