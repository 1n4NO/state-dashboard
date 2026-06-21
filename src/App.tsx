import React, { useEffect } from 'react';
import { useDashboardStore } from './store/dashboardStore';
import { useThemeStore } from './store/themeStore';
import { getStateByGeoName } from './data/electionData';
import { IndiaDashboard } from './pages/IndiaDashboard';
import { StateDashboard } from './pages/StateDashboard';
import type { SelectedYear } from './store/dashboardStore';

const YEARS: SelectedYear[] = [2014, 2019, 2024];

const App: React.FC = () => {
  const { theme, toggle: toggleTheme } = useThemeStore();
  const {
    level, selectedYear,
    searchTerm, stateDetail, selectedAC,
    setLevel, setSelectedRegion, setSelectedYear,
    setSearchTerm, setStateDetail, setSelectedAC, reset,
  } = useDashboardStore();

  // Hash-based navigation
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#india') {
        reset();
      } else if (hash.startsWith('#state/')) {
        const geoName = decodeURIComponent(hash.split('/')[1]);
        const state = getStateByGeoName(geoName);
        if (state) {
          setSelectedRegion(geoName);
          setStateDetail(state);
          setLevel('state');
        }
      }
    };
    window.addEventListener('hashchange', sync);
    sync();
    return () => window.removeEventListener('hashchange', sync);
  }, [setLevel, setSelectedRegion, setStateDetail, reset]);

  const handleReset = () => {
    window.location.hash = '#india';
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'var(--bg-header)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        padding: '0 16px',
        display: 'flex', alignItems: 'center', gap: 16, height: 52,
      }}>
        {/* Logo / title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 6,
            background: 'linear-gradient(135deg, var(--nda), #dc2626)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 900, color: '#fff',
          }}>⬡</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              PolInsight India
            </div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 1 }}>
              Lok Sabha Analytics
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1 }}>
          <button
            onClick={handleReset}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: level === 'india' ? 'var(--text-primary)' : 'var(--nda)',
              fontSize: 12, fontWeight: 600, padding: '3px 8px',
              borderRadius: 6,
              backgroundColor: level === 'india' ? 'var(--bg-surface)' : 'transparent',
            }}
          >
            🇮🇳 India
          </button>
          {level === 'state' && stateDetail && (
            <>
              <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>›</span>
              <button
                onClick={() => setSelectedAC(null)}
                style={{
                  background: selectedAC ? 'transparent' : 'var(--bg-surface)',
                  border: 'none', cursor: 'pointer',
                  fontSize: 12, fontWeight: 600,
                  color: selectedAC ? 'var(--nda)' : 'var(--text-primary)',
                  padding: '3px 8px', borderRadius: 6,
                }}
              >
                {stateDetail.name}
              </button>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                {stateDetail.totalLSSeats} seats
              </span>
              {selectedAC && (
                <>
                  <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>›</span>
                  <span style={{
                    fontSize: 12, fontWeight: 600,
                    color: 'var(--text-primary)',
                    background: 'var(--bg-surface)',
                    padding: '3px 8px', borderRadius: 6,
                  }}>
                    {selectedAC.ac_name}
                  </span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {selectedAC.pc_name}
                  </span>
                </>
              )}
            </>
          )}
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search states…"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 8, padding: '5px 12px',
            color: 'var(--text-primary)', fontSize: 12,
            outline: 'none', width: 160,
          }}
        />

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '5px 10px',
            cursor: 'pointer',
            fontSize: 14,
            lineHeight: 1,
            flexShrink: 0,
            color: 'var(--text-secondary)',
            transition: 'all 0.15s',
          }}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Year selector */}
        <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
          {YEARS.map(y => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              style={{
                padding: '4px 12px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                border: 'none', cursor: 'pointer',
                background: selectedYear === y ? 'var(--nda)' : 'var(--bg-surface)',
                color: selectedYear === y ? '#fff' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}
            >
              {y}
            </button>
          ))}
        </div>

        {/* Election label */}
        <div style={{
          fontSize: 10, color: 'var(--text-muted)',
          padding: '3px 10px', border: '1px solid var(--border)',
          borderRadius: 20, whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          {selectedYear === 2024 ? '18th Lok Sabha' : selectedYear === 2019 ? '17th Lok Sabha' : '16th Lok Sabha'}
        </div>

      </header>

      {/* Main content */}
      <main style={{ paddingTop: 10 }}>
        {level === 'india' ? <IndiaDashboard /> : <StateDashboard />}
      </main>
    </div>
  );
};

export default App;
