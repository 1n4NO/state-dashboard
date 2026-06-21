import { useMemo } from 'react';
import { STATE_DATA, NATIONAL_SUMMARIES, computeNational } from '../data/electionData';
import { useDashboardStore } from '../store/dashboardStore';

export function useNationalStats() {
  const { selectedYear } = useDashboardStore();

  return useMemo(() => {
    const summary = NATIONAL_SUMMARIES.find(s => s.year === selectedYear);
    const computed = computeNational(selectedYear);
    const prev = NATIONAL_SUMMARIES.find(s => s.year === (selectedYear === 2024 ? 2019 : selectedYear === 2019 ? 2014 : 2014));

    const ndaSwing = prev ? (summary?.ndaTotal ?? 0) - prev.ndaTotal : 0;
    const indiaSwing = prev ? (summary?.indiaTotal ?? 0) - prev.indiaTotal : 0;
    const turnoutDelta = prev ? (summary?.turnout ?? 0) - prev.turnout : 0;

    // NDA seat trajectory across all years
    const ndaTrend = [2014, 2019, 2024].map(y =>
      NATIONAL_SUMMARIES.find(s => s.year === y)?.ndaTotal ?? 0
    );
    const indiaTrend = [2014, 2019, 2024].map(y =>
      NATIONAL_SUMMARIES.find(s => s.year === y)?.indiaTotal ?? 0
    );
    const turnoutTrend = [2014, 2019, 2024].map(y =>
      NATIONAL_SUMMARIES.find(s => s.year === y)?.turnout ?? 0
    );

    // States flipped between elections
    const flippedStatesList = prev
      ? STATE_DATA.filter(s => {
          const cur = s.results.find(r => r.year === selectedYear);
          const prv = s.results.find(r => r.year === prev.year);
          return cur && prv && cur.leadingAlliance !== prv.leadingAlliance;
        }).map(s => {
          const cur = s.results.find(r => r.year === selectedYear)!;
          const prv = s.results.find(r => r.year === prev!.year)!;
          return { name: s.name, from: prv.leadingAlliance, to: cur.leadingAlliance };
        })
      : [];
    const statesFlipped = flippedStatesList.length;

    return {
      summary,
      computed,
      ndaSwing,
      indiaSwing,
      turnoutDelta,
      ndaTrend,
      indiaTrend,
      turnoutTrend,
      statesFlipped,
      flippedStatesList,
      majority: 272,
    };
  }, [selectedYear]);
}

export function useStateRankings() {
  const { selectedYear } = useDashboardStore();
  return useMemo(() => {
    const withResults = STATE_DATA
      .map(s => ({ state: s, result: s.results.find(r => r.year === selectedYear) }))
      .filter(x => x.result);

    const byNDA = [...withResults].sort((a, b) => (b.result!.nda / b.result!.totalSeats) - (a.result!.nda / a.result!.totalSeats));
    const byTurnout = [...withResults].sort((a, b) => b.result!.turnout - a.result!.turnout);

    return { byNDA, byTurnout };
  }, [selectedYear]);
}
