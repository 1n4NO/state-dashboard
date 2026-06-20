import React from 'react';
import { useDashboardStore } from '../store/dashboardStore';
import { StateMap } from '../organisms/StateMap';
import { HistoricalBars } from '../organisms/HistoricalBars';
import { TurnoutChart } from '../organisms/TurnoutChart';
import { StateSummaryPanel } from '../organisms/StateSummaryPanel';
import { ConstituencyPanel } from '../organisms/ConstituencyPanel';
import { VoteShareDonut } from '../organisms/VoteShareDonut';
import { MetricCard } from '../molecules/MetricCard';

export const StateDashboard: React.FC = () => {
  const { stateDetail, selectedYear, selectedAC } = useDashboardStore();

  if (!stateDetail) return null;

  const result = stateDetail.results.find(r => r.year === selectedYear);
  const prev = stateDetail.results.find(r => r.year === (selectedYear === 2024 ? 2019 : 2014));

  if (!result) return null;

  const ndaSwing = prev ? result.nda - prev.nda : 0;
  const ndaTrend = stateDetail.results.map(r => r.nda);

  const voteSlices = [
    { label: 'NDA', value: result.ndaVoteShare, color: 'var(--nda)' },
    { label: 'INDIA', value: result.indiaVoteShare, color: 'var(--india)' },
    { label: 'Others', value: Math.max(0, 100 - result.ndaVoteShare - result.indiaVoteShare), color: 'var(--others)' },
  ];

  return (
    <div className="bento fade-in">

      {/* KPI row */}
      <div className="widget accent-orange" style={{ gridColumn: 'span 3' }}>
        <MetricCard
          label="NDA Seats"
          value={`${result.nda}/${result.totalSeats}`}
          trend={ndaSwing}
          trendLabel={`vs ${prev?.year}`}
          sparkData={ndaTrend}
          sparkColor="var(--nda)"
          accentClass=""
        />
      </div>

      <div className="widget accent-blue" style={{ gridColumn: 'span 3' }}>
        <MetricCard
          label="INDIA Alliance"
          value={`${result.india}/${result.totalSeats}`}
          accentClass=""
          valueColor="var(--india)"
        />
        <div style={{ marginTop: 4, fontSize: 10, color: 'var(--text-muted)' }}>
          Others: {result.others} · Total LS seats: {result.totalSeats}
        </div>
      </div>

      <div className="widget accent-teal" style={{ gridColumn: 'span 3' }}>
        <MetricCard
          label="Voter Turnout"
          value={`${result.turnout.toFixed(1)}%`}
          accentClass=""
          valueColor="var(--info)"
        />
        <div style={{ marginTop: 4, fontSize: 10, color: 'var(--text-muted)' }}>
          {stateDetail.totalAC} Assembly Constituencies
        </div>
      </div>

      <div className="widget accent-purple" style={{ gridColumn: 'span 3' }}>
        <span className="label">Vote Share — {selectedYear}</span>
        <VoteShareDonut
          slices={voteSlices}
          centerLabel={`${result.ndaVoteShare.toFixed(0)}%`}
          centerSub="NDA"
          size={80}
        />
      </div>

      {/* Map + panel — conditional layout */}
      {selectedAC ? (
        <>
          {/* When AC selected: map takes 7 cols, constituency panel takes 5 */}
          <div className="widget accent-none" style={{ gridColumn: 'span 7', gridRow: 'span 2' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span className="label">Assembly Constituencies — {stateDetail.name}</span>
              <span style={{ fontSize: 9, color: 'var(--nda)', fontWeight: 600 }}>
                {selectedAC.ac_name} selected
              </span>
            </div>
            <StateMap />
          </div>

          <div style={{ gridColumn: 'span 5', gridRow: 'span 2', overflowY: 'auto' }}>
            <ConstituencyPanel />
          </div>
        </>
      ) : (
        <>
          <div className="widget accent-none" style={{ gridColumn: 'span 7', gridRow: 'span 2' }}>
            <span className="label">Assembly Constituencies — {stateDetail.name}</span>
            <StateMap />
          </div>

          <div className="widget accent-orange" style={{ gridColumn: 'span 5' }}>
            <span className="label">State Overview</span>
            <StateSummaryPanel />
          </div>
        </>
      )}

      {/* Historical + Turnout */}
      <div className="widget accent-teal" style={{ gridColumn: 'span 6' }}>
        <HistoricalBars stateData={stateDetail} />
      </div>

      <div className="widget accent-blue" style={{ gridColumn: 'span 6' }}>
        <TurnoutChart stateData={stateDetail} />
      </div>

    </div>
  );
};
