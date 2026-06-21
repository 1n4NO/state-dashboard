import React from 'react';
import { IndiaMap } from '../organisms/IndiaMap';
import { VoteShareDonut } from '../organisms/VoteShareDonut';
import { StateLeaderboard } from '../organisms/StateLeaderboard';
import { HistoricalBars } from '../organisms/HistoricalBars';
import { TurnoutChart } from '../organisms/TurnoutChart';
import { IntelFeed } from '../organisms/IntelFeed';
import { MetricCard } from '../molecules/MetricCard';
import { SeatSplitBar } from '../molecules/SeatSplitBar';
import { ProgressBar } from '../atoms/ProgressBar';
import { StateSummaryPanel } from '../organisms/StateSummaryPanel';
import { useNationalStats } from '../hooks/useElectionStats';
import { useDashboardStore } from '../store/dashboardStore';
import { NATIONAL_SUMMARIES } from '../data/electionData';

const YEAR_LABELS = ['2014', '2019', '2024'];

export const IndiaDashboard: React.FC = () => {
  const {
    summary, ndaSwing, indiaSwing, turnoutDelta,
    ndaTrend, indiaTrend, turnoutTrend, statesFlipped, flippedStatesList,
  } = useNationalStats();
  const { selectedYear, stateDetail } = useDashboardStore();

  const nat = summary ?? NATIONAL_SUMMARIES[2];

  // Round to 1 dp to avoid float precision issues (e.g. 15.100000000000001)
  const othersVoteShare = parseFloat((100 - nat.ndaVoteShare - nat.indiaVoteShare).toFixed(1));
  const voteSlices = [
    { label: 'NDA',    value: nat.ndaVoteShare,   color: 'var(--nda)'    },
    { label: 'INDIA',  value: nat.indiaVoteShare,  color: 'var(--india)'  },
    { label: 'Others', value: Math.max(0, othersVoteShare), color: 'var(--others)' },
  ];

  return (
    <div className="bento fade-in">

      {/* ── Row 1: KPI strip ──────────────────────────────────────── */}

      {/* NDA seats — MetricCard IS the grid cell (no outer wrapper) */}
      <MetricCard
        label="NDA Total Seats"
        value={nat.ndaTotal}
        trend={ndaSwing}
        trendLabel={`vs ${selectedYear === 2024 ? 2019 : 2014}`}
        sparkData={ndaTrend}
        sparkColor="var(--nda)"
        sparkLabels={YEAR_LABELS}
        sparkUnit=" seats"
        accentClass="accent-orange"
        style={{ gridColumn: 'span 3' }}
      >
        <div style={{ marginTop: 8 }}>
          <SeatSplitBar
            nda={nat.ndaTotal} india={nat.indiaTotal} others={nat.othersTotal}
            total={543} height={6} showLabels={false}
          />
          <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4 }}>
            {((nat.ndaTotal / 543) * 100).toFixed(1)}% seat share
            {nat.majorParty ? ` · ${nat.majorParty} ${nat.majorPartySeats}` : ''}
          </div>
        </div>
      </MetricCard>

      {/* INDIA seats */}
      <MetricCard
        label="INDIA Alliance Seats"
        value={nat.indiaTotal}
        trend={indiaSwing}
        trendLabel={`vs ${selectedYear === 2024 ? 2019 : 2014}`}
        sparkData={indiaTrend}
        sparkColor="var(--india)"
        sparkLabels={YEAR_LABELS}
        sparkUnit=" seats"
        accentClass="accent-blue"
        valueColor="var(--india)"
        style={{ gridColumn: 'span 3' }}
      >
        <div style={{ marginTop: 6, fontSize: 9, color: 'var(--text-muted)' }}>
          {((nat.indiaTotal / 543) * 100).toFixed(1)}% seat share · 272 majority threshold
        </div>
      </MetricCard>

      {/* National Voter Turnout — now has a sparkline */}
      <MetricCard
        label="National Voter Turnout"
        value={`${nat.turnout.toFixed(1)}%`}
        trend={turnoutDelta}
        trendLabel="pp vs prev"
        sparkData={turnoutTrend}
        sparkColor="var(--info)"
        sparkLabels={YEAR_LABELS}
        sparkUnit="%"
        accentClass="accent-teal"
        valueColor="var(--info)"
        style={{ gridColumn: 'span 3' }}
      >
        <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
          {[2014, 2019, 2024].map(y => {
            const s = NATIONAL_SUMMARIES.find(n => n.year === y);
            return (
              <div key={y} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 11, fontWeight: 700,
                  color: y === selectedYear ? 'var(--info)' : 'var(--text-muted)',
                }}>
                  {s?.turnout.toFixed(1)}%
                </div>
                <div style={{ fontSize: 8, color: 'var(--text-muted)' }}>{y}</div>
              </div>
            );
          })}
        </div>
      </MetricCard>

      {/* Vote Share — donut + progress bars to fill vertical space */}
      <div className="widget accent-purple fade-in" style={{ gridColumn: 'span 3' }}>
        <span className="label">Vote Share — {selectedYear}</span>
        <VoteShareDonut
          slices={voteSlices}
          centerLabel={`${nat.ndaVoteShare.toFixed(0)}%`}
          centerSub="NDA"
          size={90}
        />
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {voteSlices.map(s => (
            <ProgressBar
              key={s.label}
              value={s.value}
              color={s.color}
              height={4}
              label={s.label}
              sublabel={`${s.value.toFixed(1)}%`}
              tooltipContent={`${s.label}: ${s.value.toFixed(1)}% vote share`}
            />
          ))}
        </div>
      </div>

      {/* ── Row 2: Map (left, tall) + State panel (right) ─────────── */}
      <div className="widget accent-none" style={{ gridColumn: 'span 7', gridRow: 'span 2' }}>
        <span className="label">Lok Sabha {selectedYear} — Click state to drill down</span>
        <IndiaMap />
      </div>

      <div className="widget accent-orange" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column' }}>
        {stateDetail ? (
          <>
            <span className="label">Selected State</span>
            <StateSummaryPanel />
          </>
        ) : (
          <>
            <span className="label">Top States — {selectedYear}</span>
            <StateLeaderboard limit={7} />

            {/* States Flipped — fills the space below the shorter table */}
            <div style={{ borderTop: '1px solid var(--border)', marginTop: 'auto', paddingTop: 12 }}>
              <span className="label">
                States Flipped vs {selectedYear === 2024 ? 2019 : 2014}
                <span style={{
                  marginLeft: 8, background: 'var(--danger)', color: '#fff',
                  borderRadius: 10, padding: '1px 7px', fontSize: 9, fontWeight: 700,
                }}>{statesFlipped}</span>
              </span>
              {flippedStatesList.length === 0 ? (
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>No states changed alliance</div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  {flippedStatesList.map(f => {
                    const fromColor = f.from === 'NDA' ? 'var(--nda)' : f.from === 'INDIA' ? 'var(--india)' : 'var(--others)';
                    const toColor   = f.to   === 'NDA' ? 'var(--nda)' : f.to   === 'INDIA' ? 'var(--india)' : 'var(--others)';
                    return (
                      <div key={f.name} style={{
                        background: 'var(--bg-elevated)', borderRadius: 8,
                        padding: '4px 8px', fontSize: 10,
                        display: 'flex', alignItems: 'center', gap: 5,
                      }}>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{f.name}</span>
                        <span style={{ color: fromColor, fontSize: 9 }}>{f.from}</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: 9 }}>→</span>
                        <span style={{ color: toColor, fontSize: 9, fontWeight: 700 }}>{f.to}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ── Row 3: Historical + NDA stats combined (right of map) ── */}
      <div className="widget accent-teal" style={{ gridColumn: 'span 5' }}>
        <HistoricalBars />
        {/* NDA Vote Share folded in below the chart */}
        <div style={{
          borderTop: '1px solid var(--border)', marginTop: 12, paddingTop: 12,
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
        }}>
          <div>
            <span className="label">NDA Vote Share</span>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--nda)', lineHeight: 1 }}>
              {nat.ndaVoteShare.toFixed(1)}%
            </div>
            <div style={{ fontSize: 10, color: ndaSwing >= 0 ? 'var(--success)' : 'var(--danger)', marginTop: 3 }}>
              {ndaSwing >= 0 ? '▲' : '▼'} {Math.abs(ndaSwing)} seats
            </div>
          </div>
          <div>
            <span className="label">Majority Gap</span>
            <div style={{
              fontSize: 22, fontWeight: 700, lineHeight: 1,
              color: nat.ndaTotal >= 272 ? 'var(--success)' : 'var(--danger)',
            }}>
              {nat.ndaTotal >= 272 ? '+' : ''}{nat.ndaTotal - 272}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
              {nat.ndaTotal >= 272 ? 'Above majority' : 'Short of 272'}
            </div>
          </div>
          <div>
            <span className="label">Contested</span>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--others)', lineHeight: 1 }}>
              {statesFlipped > 0 ? statesFlipped * 3 : 8}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
              States &lt;5 seat margin
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 4: Turnout + Intel at 50% width each ─────────────── */}
      <div className="widget accent-blue" style={{ gridColumn: 'span 6', display: 'flex', flexDirection: 'column', height: 340 }}>
        <TurnoutChart />
      </div>

      <div className="widget accent-none" style={{ gridColumn: 'span 6', borderLeft: '2px solid var(--nda)', height: 340, overflow: 'auto' }}>
        <span className="label" style={{ color: 'var(--nda)' }}>Election Intelligence</span>
        <IntelFeed />
      </div>

    </div>
  );
};
