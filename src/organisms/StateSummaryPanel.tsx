import React from 'react';
import { useDashboardStore } from '../store/dashboardStore';
import { StatNumber } from '../atoms/StatNumber';
import { Badge } from '../atoms/Badge';
import { ProgressBar } from '../atoms/ProgressBar';
import { SeatSplitBar } from '../molecules/SeatSplitBar';
import { Sparkline } from '../atoms/Sparkline';
import { InfluencersList } from '../molecules/InfluencersList';

export const StateSummaryPanel: React.FC = () => {
  const { stateDetail, selectedYear } = useDashboardStore();

  if (!stateDetail) {
    return (
      <div style={{ color: 'var(--text-muted)', fontSize: 12, padding: '20px 0', textAlign: 'center' }}>
        Click a state on the map to see details
      </div>
    );
  }

  const result = stateDetail.results.find(r => r.year === selectedYear);
  const prev = stateDetail.results.find(r => r.year === (selectedYear === 2024 ? 2019 : selectedYear === 2019 ? 2014 : 2014));

  if (!result) return null;

  const ndaSwing = prev ? result.nda - prev.nda : 0;
  const ndaVsSwing = prev ? result.ndaVoteShare - prev.ndaVoteShare : 0;

  const sparkNDA = stateDetail.results.sort((a, b) => a.year - b.year).map(r => r.nda);
  const sparkTurnout = stateDetail.results.sort((a, b) => a.year - b.year).map(r => r.turnout);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{stateDetail.name}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
              {stateDetail.totalLSSeats} LS seats · {stateDetail.totalAC} ACs
            </div>
          </div>
          <Badge label={result.leadingAlliance} size="md" />
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
          CM: <span style={{ color: 'var(--text-secondary)' }}>{stateDetail.currentCM}</span>
          {' · '}{stateDetail.currentParty}
        </div>
      </div>

      {/* Seat split */}
      <div>
        <span className="label">Seat Distribution — {selectedYear}</span>
        <SeatSplitBar
          nda={result.nda}
          india={result.india}
          others={result.others}
          total={result.totalSeats}
          height={10}
        />
      </div>

      {/* Key metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ background: 'var(--nda-dim)', borderRadius: 8, padding: 10 }}>
          <div style={{ fontSize: 9, color: 'var(--nda)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>NDA Seats</div>
          <StatNumber value={result.nda} size="md" color="var(--nda)" />
          <div style={{ fontSize: 10, color: ndaSwing >= 0 ? 'var(--success)' : 'var(--danger)', marginTop: 3 }}>
            {ndaSwing >= 0 ? '+' : ''}{ndaSwing} vs {prev?.year}
          </div>
          <Sparkline data={sparkNDA} color="var(--nda)" width={80} height={22} labels={['2014','2019','2024']} unit=" seats" />
        </div>
        <div style={{ background: 'var(--india-dim)', borderRadius: 8, padding: 10 }}>
          <div style={{ fontSize: 9, color: 'var(--india)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>INDIA Seats</div>
          <StatNumber value={result.india} size="md" color="var(--india)" />
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
            Others: {result.others}
          </div>
          <Sparkline data={stateDetail.results.map(r => r.india)} color="var(--india)" width={80} height={22} labels={['2014','2019','2024']} unit=" seats" />
        </div>
      </div>

      {/* Vote share */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <ProgressBar
          value={result.ndaVoteShare}
          color="var(--nda)"
          label="NDA Vote Share"
          sublabel={`${result.ndaVoteShare.toFixed(1)}%  (${ndaVsSwing >= 0 ? '+' : ''}${ndaVsSwing.toFixed(1)}pp)`}
        />
        <ProgressBar
          value={result.indiaVoteShare}
          color="var(--india)"
          label="INDIA Vote Share"
          sublabel={`${result.indiaVoteShare.toFixed(1)}%`}
        />
        <ProgressBar
          value={result.turnout}
          color="var(--info)"
          label="Voter Turnout"
          sublabel={`${result.turnout.toFixed(1)}%`}
        />
      </div>

      {/* Turnout trend */}
      <div>
        <span className="label">Turnout Trend</span>
        <Sparkline data={sparkTurnout} color="var(--info)" width={200} height={32} labels={['2014','2019','2024']} unit="%" />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2, fontSize: 9, color: 'var(--text-muted)' }}>
          <span>2014</span><span>2019</span><span>2024</span>
        </div>
      </div>

      {/* Influencers */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
        <InfluencersList region={stateDetail.name} level="state" />
      </div>
    </div>
  );
};
