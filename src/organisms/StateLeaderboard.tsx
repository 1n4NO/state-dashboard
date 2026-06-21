import React, { useMemo } from 'react';
import { STATE_DATA } from '../data/electionData';
import { Badge } from '../atoms/Badge';
import { useDashboardStore } from '../store/dashboardStore';

interface StateLeaderboardProps {
  limit?: number;
}

export const StateLeaderboard: React.FC<StateLeaderboardProps> = ({ limit = 10 }) => {
  const { selectedYear, setSelectedRegion, setLevel, setStateDetail } = useDashboardStore();

  const rows = useMemo(() => {
    return STATE_DATA
      .map(s => {
        const r = s.results.find(x => x.year === selectedYear);
        const prev = s.results.find(x => x.year === (selectedYear === 2024 ? 2019 : selectedYear === 2019 ? 2014 : 2014));
        const swing = r && prev ? r.nda - prev.nda : 0;
        return { state: s, result: r, swing };
      })
      .filter(x => x.result && x.result.totalSeats >= 5)
      .sort((a, b) => (b.result?.totalSeats ?? 0) - (a.result?.totalSeats ?? 0))
      .slice(0, limit);
  }, [selectedYear, limit]);

  const handleClick = (geoName: string) => {
    const s = STATE_DATA.find(x => x.geoName === geoName);
    if (!s) return;
    setSelectedRegion(geoName);
    setStateDetail(s);
    setLevel('state');
    window.location.hash = `#state/${encodeURIComponent(geoName)}`;
  };

  return (
    <div>
      <span className="label">Top States by Seats — {selectedYear}</span>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 6, fontSize: 11 }}>
        <thead>
          <tr>
            {['State', 'Seats', 'NDA', 'INDIA', 'Swing', 'Leader'].map(h => (
              <th key={h} style={{
                color: 'var(--text-muted)', fontWeight: 600, textAlign: 'left',
                padding: '3px 4px', borderBottom: '1px solid var(--border)',
                fontSize: 9, letterSpacing: '0.05em', textTransform: 'uppercase',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ state, result, swing }) => (
            <tr
              key={state.geoName}
              onClick={() => handleClick(state.geoName)}
              style={{ cursor: 'pointer', transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-surface)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <td style={{ padding: '6px 4px', color: 'var(--text-primary)', fontWeight: 500 }}>
                {state.name.length > 14 ? state.name.slice(0, 13) + '…' : state.name}
              </td>
              <td style={{ padding: '6px 4px', color: 'var(--text-secondary)' }}>{result?.totalSeats}</td>
              <td style={{ padding: '6px 4px', color: 'var(--nda)', fontWeight: 700 }}>{result?.nda}</td>
              <td style={{ padding: '6px 4px', color: 'var(--india)', fontWeight: 700 }}>{result?.india}</td>
              <td style={{ padding: '6px 4px' }}>
                <span style={{ color: swing > 0 ? 'var(--success)' : swing < 0 ? 'var(--danger)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {swing > 0 ? '+' : ''}{swing}
                </span>
              </td>
              <td style={{ padding: '6px 4px' }}>
                <Badge label={result?.leadingAlliance ?? 'Others'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
