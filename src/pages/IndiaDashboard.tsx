import React from 'react';
import { IndiaMap } from '../organisms/IndiaMap';
import { VoteShareDonut } from '../organisms/VoteShareDonut';
import { StateLeaderboard } from '../organisms/StateLeaderboard';
import { HistoricalBars } from '../organisms/HistoricalBars';
import { TurnoutChart } from '../organisms/TurnoutChart';
import { IntelFeed } from '../organisms/IntelFeed';
import { MetricCard } from '../molecules/MetricCard';
import { SeatSplitBar } from '../molecules/SeatSplitBar';
import { StateSummaryPanel } from '../organisms/StateSummaryPanel';
import { useNationalStats } from '../hooks/useElectionStats';
import { useDashboardStore } from '../store/dashboardStore';
import { NATIONAL_SUMMARIES } from '../data/electionData';

export const IndiaDashboard: React.FC = () => {
  const { summary, ndaSwing, indiaSwing, turnoutDelta, ndaTrend, indiaTrend, statesFlipped } = useNationalStats();
  const { selectedYear, stateDetail } = useDashboardStore();

  const nat = summary ?? NATIONAL_SUMMARIES[2];

  const voteSlices = [
    { label: 'NDA', value: nat.ndaVoteShare, color: 'var(--nda)' },
    { label: 'INDIA', value: nat.indiaVoteShare, color: 'var(--india)' },
    { label: 'Others', value: Math.max(0, 100 - nat.ndaVoteShare - nat.indiaVoteShare), color: 'var(--others)' },
  ];

  return (
    <div className="bento fade-in">

      {/* Row 1: KPI strip */}
      <div className="widget accent-orange" style={{ gridColumn: 'span 3' }}>
        <MetricCard
          label="NDA Total Seats"
          value={nat.ndaTotal}
          trend={ndaSwing}
          trendLabel={`vs ${selectedYear === 2024 ? 2019 : 2014}`}
          sparkData={ndaTrend}
          sparkColor="var(--nda)"
          accentClass=""
        />
        <div style={{ marginTop: 8 }}>
          <SeatSplitBar nda={nat.ndaTotal} india={nat.indiaTotal} others={nat.othersTotal} total={543} height={6} showLabels={false} />
          <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>
            {((nat.ndaTotal / 543) * 100).toFixed(1)}% seat share · {nat.majorParty} {nat.majorPartySeats}
          </div>
        </div>
      </div>

      <div className="widget accent-blue" style={{ gridColumn: 'span 3' }}>
        <MetricCard
          label="INDIA Alliance Seats"
          value={nat.indiaTotal}
          trend={indiaSwing}
          trendLabel={`vs ${selectedYear === 2024 ? 2019 : 2014}`}
          sparkData={indiaTrend}
          sparkColor="var(--india)"
          accentClass=""
          valueColor="var(--india)"
        />
        <div style={{ marginTop: 6, fontSize: 9, color: 'var(--text-muted)' }}>
          {((nat.indiaTotal / 543) * 100).toFixed(1)}% seat share · 272 majority threshold
        </div>
      </div>

      <div className="widget accent-teal" style={{ gridColumn: 'span 3' }}>
        <MetricCard
          label="National Voter Turnout"
          value={`${nat.turnout.toFixed(1)}%`}
          trend={turnoutDelta}
          trendLabel="pp vs prev"
          accentClass=""
          valueColor="var(--info)"
        />
        <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
          {[2014, 2019, 2024].map(y => {
            const s = NATIONAL_SUMMARIES.find(n => n.year === y);
            return (
              <div key={y} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: y === selectedYear ? 'var(--info)' : 'var(--text-muted)' }}>
                  {s?.turnout.toFixed(1)}%
                </div>
                <div style={{ fontSize: 8, color: 'var(--text-muted)' }}>{y}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="widget accent-purple" style={{ gridColumn: 'span 3' }}>
        <span className="label">Vote Share — {selectedYear}</span>
        <VoteShareDonut
          slices={voteSlices}
          centerLabel={`${nat.ndaVoteShare.toFixed(0)}%`}
          centerSub="NDA"
          size={80}
        />
      </div>

      {/* Row 2: Map (left, tall) + State panel (right, tall) */}
      <div className="widget accent-none" style={{ gridColumn: 'span 7', gridRow: 'span 2' }}>
        <span className="label">Lok Sabha {selectedYear} — Click state to drill down</span>
        <IndiaMap />
      </div>

      <div className="widget accent-orange" style={{ gridColumn: 'span 5' }}>
        {stateDetail ? (
          <>
            <span className="label">Selected State</span>
            <StateSummaryPanel />
          </>
        ) : (
          <>
            <span className="label">Top States — {selectedYear}</span>
            <StateLeaderboard />
          </>
        )}
      </div>

      {/* Row 3: Historical + Turnout + Intel */}
      <div className="widget accent-teal" style={{ gridColumn: 'span 5' }}>
        <HistoricalBars />
      </div>

      <div className="widget accent-blue" style={{ gridColumn: 'span 4' }}>
        <TurnoutChart />
      </div>

      {/* Row 2 continued — Intel feed (right column, 2nd row) */}
      <div className="widget accent-none" style={{ gridColumn: 'span 3', borderLeft: '2px solid var(--nda)' }}>
        <span className="label" style={{ color: 'var(--nda)' }}>Election Intelligence</span>
        <IntelFeed />
      </div>

      {/* Row 4: States flipped + NDA vote share progress + others */}
      <div className="widget accent-red" style={{ gridColumn: 'span 3' }}>
        <span className="label">States Flipped</span>
        <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--danger)', lineHeight: 1 }}>{statesFlipped}</div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
          States changed alliance since prev election
        </div>
      </div>

      <div className="widget accent-orange" style={{ gridColumn: 'span 3' }}>
        <span className="label">NDA Vote Share — {selectedYear}</span>
        <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--nda)', lineHeight: 1 }}>
          {nat.ndaVoteShare.toFixed(1)}%
        </div>
        <div style={{ fontSize: 10, color: ndaSwing >= 0 ? 'var(--success)' : 'var(--danger)', marginTop: 4 }}>
          {ndaSwing >= 0 ? '▲' : '▼'} {Math.abs(ndaSwing)} seats vs prev election
        </div>
      </div>

      <div className="widget accent-blue" style={{ gridColumn: 'span 3' }}>
        <span className="label">Majority Gap</span>
        <div style={{ fontSize: 28, fontWeight: 700, color: nat.ndaTotal >= 272 ? 'var(--success)' : 'var(--danger)', lineHeight: 1 }}>
          {nat.ndaTotal >= 272 ? '+' : ''}{nat.ndaTotal - 272}
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
          {nat.ndaTotal >= 272 ? 'Above majority threshold' : 'Short of majority (272)'}
        </div>
      </div>

      <div className="widget accent-purple" style={{ gridColumn: 'span 3' }}>
        <span className="label">Contested States</span>
        <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--others)', lineHeight: 1 }}>
          {statesFlipped > 0 ? statesFlipped * 3 : 8}
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
          States with margin &lt;5 seats — watch list
        </div>
      </div>

    </div>
  );
};
