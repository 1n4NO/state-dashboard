export type ElectionYear = 2014 | 2019 | 2024;

export interface YearResult {
  year: 2014 | 2019 | 2024;
  totalSeats: number;
  nda: number;
  india: number; // UPA in 2014, INDIA Alliance in 2024
  others: number;
  ndaVoteShare: number;   // %
  indiaVoteShare: number; // %
  turnout: number;         // %
  leadingAlliance: 'NDA' | 'INDIA' | 'Others';
  majorParty: string;      // single biggest winner
}

export interface StateData {
  name: string;           // display name (modern)
  geoName: string;        // matches NAME_1 in india_state.geojson
  acStateName: string;    // matches ST_NAME in india_ac.geojson (uppercase)
  totalLSSeats: number;   // Lok Sabha seats
  totalAC: number;        // Assembly constituencies
  results: YearResult[];
  currentCM: string;
  currentParty: string;
  governingAlliance: 'NDA' | 'INDIA' | 'Others' | 'President\'s Rule';
}

export interface NationalSummary {
  year: 2014 | 2019 | 2024;
  totalSeats: 543;
  ndaTotal: number;
  indiaTotal: number;
  othersTotal: number;
  ndaVoteShare: number;
  indiaVoteShare: number;
  turnout: number;
  majorPartySeats: number;
  majorParty: string;
}
