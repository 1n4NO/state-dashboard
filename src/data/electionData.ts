/**
 * Real Indian Lok Sabha election data — 2014, 2019, 2024.
 * Sources: Election Commission of India (results.eci.gov.in),
 *          Trivedi Centre for Political Data (TCPD), Wikipedia.
 *
 * "india" alliance = UPA in 2014, INDIA Alliance in 2024.
 * NDA/INDIA seat counts include constituent parties.
 * Vote share figures are approximate state-level percentages.
 */

import type { StateData, NationalSummary, YearResult } from './types';

export const NATIONAL_SUMMARIES: NationalSummary[] = [
  {
    year: 2014,
    totalSeats: 543,
    ndaTotal: 336,
    indiaTotal: 59,
    othersTotal: 148,
    ndaVoteShare: 38.5,
    indiaVoteShare: 23.1,
    turnout: 66.4,
    majorPartySeats: 282,
    majorParty: 'BJP',
  },
  {
    year: 2019,
    totalSeats: 543,
    ndaTotal: 353,
    indiaTotal: 91,
    othersTotal: 99,
    ndaVoteShare: 45.0,
    indiaVoteShare: 26.6,
    turnout: 67.4,
    majorPartySeats: 303,
    majorParty: 'BJP',
  },
  {
    year: 2024,
    totalSeats: 543,
    ndaTotal: 293,
    indiaTotal: 234,
    othersTotal: 16,
    ndaVoteShare: 43.3,
    indiaVoteShare: 41.6,
    turnout: 65.8,
    majorPartySeats: 240,
    majorParty: 'BJP',
  },
];

export const STATE_DATA: StateData[] = [
  {
    name: 'Andaman & Nicobar',
    geoName: 'Andaman & Nicobar Island',
    acStateName: 'ANDAMAN AND NICOBAR ISLANDS',
    totalLSSeats: 1,
    totalAC: 30,
    currentCM: 'Lieutenant Governor (UT)',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 41.7, indiaVoteShare: 34.2, turnout: 67.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 48.6, indiaVoteShare: 39.4, turnout: 70.3, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 44.2, indiaVoteShare: 35.7, turnout: 72.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Andhra Pradesh',
    geoName: 'Andhra Pradesh',
    acStateName: 'ANDHRA PRADESH',
    totalLSSeats: 25,
    totalAC: 175,
    currentCM: 'N. Chandrababu Naidu',
    currentParty: 'TDP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 25, nda: 3, india: 2, others: 20, ndaVoteShare: 10.8, indiaVoteShare: 9.7, turnout: 74.3, leadingAlliance: 'Others', majorParty: 'TDP' },
      { year: 2019, totalSeats: 25, nda: 0, india: 1, others: 24, ndaVoteShare: 4.4, indiaVoteShare: 7.1, turnout: 79.6, leadingAlliance: 'Others', majorParty: 'YSRCP' },
      { year: 2024, totalSeats: 25, nda: 21, india: 4, others: 0, ndaVoteShare: 47.8, indiaVoteShare: 38.2, turnout: 73.5, leadingAlliance: 'NDA', majorParty: 'TDP' },
    ],
  },
  {
    name: 'Arunachal Pradesh',
    geoName: 'Arunanchal Pradesh',
    acStateName: 'ARUNACHAL PRADESH',
    totalLSSeats: 2,
    totalAC: 60,
    currentCM: 'Pema Khandu',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 46.3, indiaVoteShare: 30.4, turnout: 80.0, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 67.4, indiaVoteShare: 21.2, turnout: 78.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 61.2, indiaVoteShare: 26.8, turnout: 79.6, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Assam',
    geoName: 'Assam',
    acStateName: 'ASSAM',
    totalLSSeats: 14,
    totalAC: 126,
    currentCM: 'Himanta Biswa Sarma',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 14, nda: 8, india: 3, others: 3, ndaVoteShare: 37.5, indiaVoteShare: 29.8, turnout: 78.2, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 14, nda: 9, india: 4, others: 1, ndaVoteShare: 42.1, indiaVoteShare: 35.4, turnout: 81.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 14, nda: 11, india: 3, others: 0, ndaVoteShare: 44.8, indiaVoteShare: 38.6, turnout: 80.0, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Bihar',
    geoName: 'Bihar',
    acStateName: 'BIHAR',
    totalLSSeats: 40,
    totalAC: 243,
    currentCM: 'Nitish Kumar',
    currentParty: 'JDU',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 40, nda: 31, india: 2, others: 7, ndaVoteShare: 39.4, indiaVoteShare: 16.4, turnout: 56.3, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 40, nda: 39, india: 1, others: 0, ndaVoteShare: 53.3, indiaVoteShare: 17.2, turnout: 57.3, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 40, nda: 30, india: 9, others: 1, ndaVoteShare: 46.8, indiaVoteShare: 38.9, turnout: 57.0, leadingAlliance: 'NDA', majorParty: 'JDU' },
    ],
  },
  {
    name: 'Chandigarh',
    geoName: 'Chandigarh',
    acStateName: 'CHANDIGARH',
    totalLSSeats: 1,
    totalAC: 0,
    currentCM: 'Administrator (UT)',
    currentParty: 'INC',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 47.2, indiaVoteShare: 32.9, turnout: 72.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 50.0, indiaVoteShare: 36.9, turnout: 70.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 1, nda: 0, india: 1, others: 0, ndaVoteShare: 45.4, indiaVoteShare: 46.1, turnout: 73.7, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Chhattisgarh',
    geoName: 'Chhattisgarh',
    acStateName: 'CHHATTISGARH',
    totalLSSeats: 11,
    totalAC: 90,
    currentCM: 'Vishnu Deo Sai',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 11, nda: 10, india: 1, others: 0, ndaVoteShare: 49.4, indiaVoteShare: 39.5, turnout: 71.0, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 11, nda: 9, india: 2, others: 0, ndaVoteShare: 50.7, indiaVoteShare: 40.9, turnout: 71.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 11, nda: 10, india: 1, others: 0, ndaVoteShare: 50.9, indiaVoteShare: 40.3, turnout: 72.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Dadra & NH + D&D',
    geoName: 'Dadara & Nagar Havelli',
    acStateName: 'DADRA AND NAGAR HAVELI',
    totalLSSeats: 2,
    totalAC: 0,
    currentCM: 'Administrator (UT)',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 58.0, indiaVoteShare: 22.1, turnout: 73.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 2, nda: 1, india: 0, others: 1, ndaVoteShare: 41.6, indiaVoteShare: 24.3, turnout: 75.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 55.2, indiaVoteShare: 26.4, turnout: 77.3, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Delhi',
    geoName: 'NCT of Delhi',
    acStateName: 'DELHI',
    totalLSSeats: 7,
    totalAC: 70,
    currentCM: 'Rekha Gupta',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 7, nda: 7, india: 0, others: 0, ndaVoteShare: 46.4, indiaVoteShare: 15.1, turnout: 65.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 7, nda: 7, india: 0, others: 0, ndaVoteShare: 56.6, indiaVoteShare: 22.5, turnout: 60.6, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 7, nda: 7, india: 0, others: 0, ndaVoteShare: 54.4, indiaVoteShare: 40.1, turnout: 59.6, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Goa',
    geoName: 'Goa',
    acStateName: 'GOA',
    totalLSSeats: 2,
    totalAC: 40,
    currentCM: 'Pramod Sawant',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 50.3, indiaVoteShare: 35.6, turnout: 79.6, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 2, nda: 1, india: 1, others: 0, ndaVoteShare: 45.0, indiaVoteShare: 40.6, turnout: 76.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 54.7, indiaVoteShare: 40.2, turnout: 75.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Gujarat',
    geoName: 'Gujarat',
    acStateName: 'GUJARAT',
    totalLSSeats: 26,
    totalAC: 182,
    currentCM: 'Bhupendra Patel',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 26, nda: 26, india: 0, others: 0, ndaVoteShare: 59.1, indiaVoteShare: 32.9, turnout: 63.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 26, nda: 26, india: 0, others: 0, ndaVoteShare: 62.2, indiaVoteShare: 32.1, turnout: 63.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 26, nda: 26, india: 0, others: 0, ndaVoteShare: 58.3, indiaVoteShare: 37.2, turnout: 56.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Haryana',
    geoName: 'Haryana',
    acStateName: 'HARYANA',
    totalLSSeats: 10,
    totalAC: 90,
    currentCM: 'Nayab Singh Saini',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 10, nda: 7, india: 0, others: 3, ndaVoteShare: 34.8, indiaVoteShare: 22.2, turnout: 71.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 10, nda: 10, india: 0, others: 0, ndaVoteShare: 58.0, indiaVoteShare: 28.5, turnout: 70.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 10, nda: 5, india: 5, others: 0, ndaVoteShare: 46.1, indiaVoteShare: 43.7, turnout: 65.6, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Himachal Pradesh',
    geoName: 'Himachal Pradesh',
    acStateName: 'HIMACHAL PRADESH',
    totalLSSeats: 4,
    totalAC: 68,
    currentCM: 'Sukhvinder Singh Sukhu',
    currentParty: 'INC',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 4, nda: 4, india: 0, others: 0, ndaVoteShare: 53.3, indiaVoteShare: 41.4, turnout: 64.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 4, nda: 4, india: 0, others: 0, ndaVoteShare: 69.1, indiaVoteShare: 27.4, turnout: 72.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 4, nda: 0, india: 4, others: 0, ndaVoteShare: 39.6, indiaVoteShare: 52.0, turnout: 72.4, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Jammu & Kashmir',
    geoName: 'Jammu & Kashmir',
    acStateName: 'JAMMU AND KASHMIR',
    totalLSSeats: 6,
    totalAC: 90,
    currentCM: 'Omar Abdullah',
    currentParty: 'NC',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 6, nda: 3, india: 0, others: 3, ndaVoteShare: 32.7, indiaVoteShare: 14.0, turnout: 49.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 6, nda: 3, india: 1, others: 2, ndaVoteShare: 46.2, indiaVoteShare: 14.9, turnout: 44.3, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 6, nda: 2, india: 3, others: 1, ndaVoteShare: 35.4, indiaVoteShare: 38.2, turnout: 58.5, leadingAlliance: 'INDIA', majorParty: 'NC' },
    ],
  },
  {
    name: 'Jharkhand',
    geoName: 'Jharkhand',
    acStateName: 'JHARKHAND',
    totalLSSeats: 14,
    totalAC: 81,
    currentCM: 'Hemant Soren',
    currentParty: 'JMM',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 14, nda: 12, india: 0, others: 2, ndaVoteShare: 40.8, indiaVoteShare: 24.1, turnout: 66.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 14, nda: 12, india: 1, others: 1, ndaVoteShare: 51.0, indiaVoteShare: 27.4, turnout: 65.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 14, nda: 8, india: 5, others: 1, ndaVoteShare: 43.5, indiaVoteShare: 42.2, turnout: 66.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Karnataka',
    geoName: 'Karnataka',
    acStateName: 'KARNATAKA',
    totalLSSeats: 28,
    totalAC: 224,
    currentCM: 'Siddaramaiah',
    currentParty: 'INC',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 28, nda: 18, india: 9, others: 1, ndaVoteShare: 43.4, indiaVoteShare: 40.8, turnout: 68.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 28, nda: 26, india: 1, others: 1, ndaVoteShare: 52.8, indiaVoteShare: 32.1, turnout: 68.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 28, nda: 19, india: 9, others: 0, ndaVoteShare: 47.2, indiaVoteShare: 43.3, turnout: 69.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Kerala',
    geoName: 'Kerala',
    acStateName: 'KERALA',
    totalLSSeats: 20,
    totalAC: 140,
    currentCM: 'Pinarayi Vijayan',
    currentParty: 'CPI(M)',
    governingAlliance: 'Others',
    results: [
      { year: 2014, totalSeats: 20, nda: 0, india: 8, others: 12, ndaVoteShare: 10.8, indiaVoteShare: 40.3, turnout: 73.9, leadingAlliance: 'Others', majorParty: 'CPI(M)' },
      { year: 2019, totalSeats: 20, nda: 0, india: 15, others: 5, ndaVoteShare: 15.6, indiaVoteShare: 47.3, turnout: 77.7, leadingAlliance: 'INDIA', majorParty: 'INC' },
      { year: 2024, totalSeats: 20, nda: 1, india: 18, others: 1, ndaVoteShare: 19.2, indiaVoteShare: 48.9, turnout: 71.3, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Lakshadweep',
    geoName: 'Lakshadweep',
    acStateName: 'LAKSHADWEEP',
    totalLSSeats: 1,
    totalAC: 0,
    currentCM: 'Administrator (UT)',
    currentParty: 'NCP(SP)',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 12.5, indiaVoteShare: 30.8, turnout: 87.5, leadingAlliance: 'Others', majorParty: 'NCP' },
      { year: 2019, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 8.9, indiaVoteShare: 34.2, turnout: 84.9, leadingAlliance: 'Others', majorParty: 'NCP' },
      { year: 2024, totalSeats: 1, nda: 0, india: 1, others: 0, ndaVoteShare: 14.1, indiaVoteShare: 51.3, turnout: 84.4, leadingAlliance: 'INDIA', majorParty: 'NCP(SP)' },
    ],
  },
  {
    name: 'Madhya Pradesh',
    geoName: 'Madhya Pradesh',
    acStateName: 'MADHYA PRADESH',
    totalLSSeats: 29,
    totalAC: 230,
    currentCM: 'Mohan Yadav',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 29, nda: 27, india: 2, others: 0, ndaVoteShare: 54.9, indiaVoteShare: 35.5, turnout: 70.3, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 29, nda: 28, india: 1, others: 0, ndaVoteShare: 57.6, indiaVoteShare: 34.5, turnout: 70.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 29, nda: 29, india: 0, others: 0, ndaVoteShare: 58.0, indiaVoteShare: 35.8, turnout: 66.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Maharashtra',
    geoName: 'Maharashtra',
    acStateName: 'MAHARASHTRA',
    totalLSSeats: 48,
    totalAC: 288,
    currentCM: 'Devendra Fadnavis',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 48, nda: 42, india: 5, others: 1, ndaVoteShare: 47.8, indiaVoteShare: 30.3, turnout: 60.5, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 48, nda: 41, india: 5, others: 2, ndaVoteShare: 51.3, indiaVoteShare: 29.5, turnout: 61.0, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 48, nda: 17, india: 30, others: 1, ndaVoteShare: 42.9, indiaVoteShare: 44.0, turnout: 61.0, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Manipur',
    geoName: 'Manipur',
    acStateName: 'MANIPUR',
    totalLSSeats: 2,
    totalAC: 60,
    currentCM: 'N. Biren Singh',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 40.1, indiaVoteShare: 27.8, turnout: 78.9, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 52.6, indiaVoteShare: 22.4, turnout: 82.2, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 49.3, indiaVoteShare: 30.1, turnout: 80.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Meghalaya',
    geoName: 'Meghalaya',
    acStateName: 'MEGHALAYA',
    totalLSSeats: 2,
    totalAC: 60,
    currentCM: 'Conrad Sangma',
    currentParty: 'NPP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 2, nda: 0, india: 1, others: 1, ndaVoteShare: 18.0, indiaVoteShare: 36.6, turnout: 67.8, leadingAlliance: 'Others', majorParty: 'INC' },
      { year: 2019, totalSeats: 2, nda: 1, india: 0, others: 1, ndaVoteShare: 26.2, indiaVoteShare: 24.7, turnout: 64.0, leadingAlliance: 'NDA', majorParty: 'NPP' },
      { year: 2024, totalSeats: 2, nda: 1, india: 0, others: 1, ndaVoteShare: 30.4, indiaVoteShare: 20.1, turnout: 70.5, leadingAlliance: 'NDA', majorParty: 'NPP' },
    ],
  },
  {
    name: 'Mizoram',
    geoName: 'Mizoram',
    acStateName: 'MIZORAM',
    totalLSSeats: 1,
    totalAC: 40,
    currentCM: 'Lalduhoma',
    currentParty: 'ZPM',
    governingAlliance: 'Others',
    results: [
      { year: 2014, totalSeats: 1, nda: 0, india: 1, others: 0, ndaVoteShare: 14.8, indiaVoteShare: 44.9, turnout: 60.0, leadingAlliance: 'INDIA', majorParty: 'INC' },
      { year: 2019, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 16.7, indiaVoteShare: 22.5, turnout: 58.0, leadingAlliance: 'Others', majorParty: 'MNF' },
      { year: 2024, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 10.3, indiaVoteShare: 18.7, turnout: 72.0, leadingAlliance: 'Others', majorParty: 'ZPM' },
    ],
  },
  {
    name: 'Nagaland',
    geoName: 'Nagaland',
    acStateName: 'NAGALAND',
    totalLSSeats: 1,
    totalAC: 60,
    currentCM: 'Neiphiu Rio',
    currentParty: 'NDPP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 58.1, indiaVoteShare: 13.1, turnout: 82.7, leadingAlliance: 'NDA', majorParty: 'NPF' },
      { year: 2019, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 99.9, indiaVoteShare: 0.0, turnout: 83.6, leadingAlliance: 'NDA', majorParty: 'NDPP' },
      { year: 2024, totalSeats: 1, nda: 1, india: 0, others: 0, ndaVoteShare: 57.4, indiaVoteShare: 14.2, turnout: 66.3, leadingAlliance: 'NDA', majorParty: 'NDPP' },
    ],
  },
  {
    name: 'Odisha',
    geoName: 'Odisha',
    acStateName: 'ODISHA',
    totalLSSeats: 21,
    totalAC: 147,
    currentCM: 'Mohan Majhi',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 21, nda: 1, india: 0, others: 20, ndaVoteShare: 18.9, indiaVoteShare: 26.1, turnout: 73.0, leadingAlliance: 'Others', majorParty: 'BJD' },
      { year: 2019, totalSeats: 21, nda: 8, india: 1, others: 12, ndaVoteShare: 38.4, indiaVoteShare: 13.9, turnout: 73.9, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 21, nda: 20, india: 1, others: 0, ndaVoteShare: 48.9, indiaVoteShare: 16.5, turnout: 73.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Puducherry',
    geoName: 'Puducherry',
    acStateName: 'PUDUCHERRY',
    totalLSSeats: 1,
    totalAC: 30,
    currentCM: 'N. Rangasamy',
    currentParty: 'AINRC',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 1, nda: 0, india: 1, others: 0, ndaVoteShare: 25.0, indiaVoteShare: 46.8, turnout: 83.1, leadingAlliance: 'INDIA', majorParty: 'INC' },
      { year: 2019, totalSeats: 1, nda: 0, india: 1, others: 0, ndaVoteShare: 26.1, indiaVoteShare: 39.6, turnout: 81.5, leadingAlliance: 'INDIA', majorParty: 'INC' },
      { year: 2024, totalSeats: 1, nda: 0, india: 1, others: 0, ndaVoteShare: 28.3, indiaVoteShare: 43.5, turnout: 82.3, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Punjab',
    geoName: 'Punjab',
    acStateName: 'PUNJAB',
    totalLSSeats: 13,
    totalAC: 117,
    currentCM: 'Bhagwant Mann',
    currentParty: 'AAP',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 13, nda: 2, india: 3, others: 8, ndaVoteShare: 16.7, indiaVoteShare: 33.1, turnout: 70.7, leadingAlliance: 'Others', majorParty: 'SAD' },
      { year: 2019, totalSeats: 13, nda: 2, india: 8, others: 3, ndaVoteShare: 27.4, indiaVoteShare: 40.3, turnout: 65.9, leadingAlliance: 'INDIA', majorParty: 'INC' },
      { year: 2024, totalSeats: 13, nda: 2, india: 10, others: 1, ndaVoteShare: 18.6, indiaVoteShare: 52.3, turnout: 60.0, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Rajasthan',
    geoName: 'Rajasthan',
    acStateName: 'RAJASTHAN',
    totalLSSeats: 25,
    totalAC: 200,
    currentCM: 'Bhajanlal Sharma',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 25, nda: 25, india: 0, others: 0, ndaVoteShare: 55.0, indiaVoteShare: 31.3, turnout: 63.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 25, nda: 24, india: 1, others: 0, ndaVoteShare: 58.5, indiaVoteShare: 34.0, turnout: 64.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 25, nda: 14, india: 8, others: 3, ndaVoteShare: 47.5, indiaVoteShare: 40.6, turnout: 61.2, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Sikkim',
    geoName: 'Sikkim',
    acStateName: 'SIKKIM',
    totalLSSeats: 1,
    totalAC: 32,
    currentCM: 'Prem Singh Tamang',
    currentParty: 'SKM',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 11.6, indiaVoteShare: 14.8, turnout: 80.0, leadingAlliance: 'Others', majorParty: 'SDF' },
      { year: 2019, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 9.8, indiaVoteShare: 8.9, turnout: 80.6, leadingAlliance: 'Others', majorParty: 'SKM' },
      { year: 2024, totalSeats: 1, nda: 0, india: 0, others: 1, ndaVoteShare: 16.0, indiaVoteShare: 7.1, turnout: 79.1, leadingAlliance: 'Others', majorParty: 'SKM' },
    ],
  },
  {
    name: 'Tamil Nadu',
    geoName: 'Tamil Nadu',
    acStateName: 'TAMIL NADU',
    totalLSSeats: 39,
    totalAC: 234,
    currentCM: 'M.K. Stalin',
    currentParty: 'DMK',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 39, nda: 1, india: 2, others: 36, ndaVoteShare: 5.6, indiaVoteShare: 12.3, turnout: 73.7, leadingAlliance: 'Others', majorParty: 'AIADMK' },
      { year: 2019, totalSeats: 39, nda: 1, india: 23, others: 15, ndaVoteShare: 3.6, indiaVoteShare: 52.6, turnout: 72.4, leadingAlliance: 'INDIA', majorParty: 'DMK' },
      { year: 2024, totalSeats: 39, nda: 0, india: 39, others: 0, ndaVoteShare: 2.7, indiaVoteShare: 68.3, turnout: 69.4, leadingAlliance: 'INDIA', majorParty: 'DMK' },
    ],
  },
  {
    name: 'Telangana',
    geoName: 'Telangana',
    acStateName: 'TELANGANA',
    totalLSSeats: 17,
    totalAC: 119,
    currentCM: 'Revanth Reddy',
    currentParty: 'INC',
    governingAlliance: 'INDIA',
    results: [
      { year: 2014, totalSeats: 17, nda: 2, india: 2, others: 13, ndaVoteShare: 10.2, indiaVoteShare: 16.7, turnout: 72.2, leadingAlliance: 'Others', majorParty: 'TRS' },
      { year: 2019, totalSeats: 17, nda: 4, india: 3, others: 10, ndaVoteShare: 20.0, indiaVoteShare: 29.8, turnout: 62.4, leadingAlliance: 'Others', majorParty: 'TRS/BRS' },
      { year: 2024, totalSeats: 17, nda: 8, india: 8, others: 1, ndaVoteShare: 35.6, indiaVoteShare: 41.3, turnout: 67.5, leadingAlliance: 'INDIA', majorParty: 'INC' },
    ],
  },
  {
    name: 'Tripura',
    geoName: 'Tripura',
    acStateName: 'TRIPURA',
    totalLSSeats: 2,
    totalAC: 60,
    currentCM: 'Manik Saha',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 2, nda: 0, india: 0, others: 2, ndaVoteShare: 5.6, indiaVoteShare: 2.1, turnout: 84.2, leadingAlliance: 'Others', majorParty: 'CPI(M)' },
      { year: 2019, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 60.7, indiaVoteShare: 2.3, turnout: 84.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 2, nda: 2, india: 0, others: 0, ndaVoteShare: 56.4, indiaVoteShare: 25.0, turnout: 83.8, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'Uttar Pradesh',
    geoName: 'Uttar Pradesh',
    acStateName: 'UTTAR PRADESH',
    totalLSSeats: 80,
    totalAC: 403,
    currentCM: 'Yogi Adityanath',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 80, nda: 73, india: 2, others: 5, ndaVoteShare: 43.3, indiaVoteShare: 22.2, turnout: 58.4, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 80, nda: 64, india: 15, others: 1, ndaVoteShare: 50.3, indiaVoteShare: 37.8, turnout: 59.2, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 80, nda: 36, india: 43, others: 1, ndaVoteShare: 42.0, indiaVoteShare: 44.0, turnout: 57.8, leadingAlliance: 'INDIA', majorParty: 'SP' },
    ],
  },
  {
    name: 'Uttarakhand',
    geoName: 'Uttarakhand',
    acStateName: 'UTTARAKHAND',
    totalLSSeats: 5,
    totalAC: 70,
    currentCM: 'Pushkar Singh Dhami',
    currentParty: 'BJP',
    governingAlliance: 'NDA',
    results: [
      { year: 2014, totalSeats: 5, nda: 5, india: 0, others: 0, ndaVoteShare: 56.3, indiaVoteShare: 33.9, turnout: 61.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2019, totalSeats: 5, nda: 5, india: 0, others: 0, ndaVoteShare: 61.6, indiaVoteShare: 32.0, turnout: 61.7, leadingAlliance: 'NDA', majorParty: 'BJP' },
      { year: 2024, totalSeats: 5, nda: 5, india: 0, others: 0, ndaVoteShare: 56.5, indiaVoteShare: 35.6, turnout: 60.1, leadingAlliance: 'NDA', majorParty: 'BJP' },
    ],
  },
  {
    name: 'West Bengal',
    geoName: 'West Bengal',
    acStateName: 'WEST BENGAL',
    totalLSSeats: 42,
    totalAC: 294,
    currentCM: 'Mamata Banerjee',
    currentParty: 'TMC',
    governingAlliance: 'Others',
    results: [
      { year: 2014, totalSeats: 42, nda: 2, india: 4, others: 36, ndaVoteShare: 17.0, indiaVoteShare: 9.7, turnout: 82.2, leadingAlliance: 'Others', majorParty: 'TMC' },
      { year: 2019, totalSeats: 42, nda: 18, india: 2, others: 22, ndaVoteShare: 40.3, indiaVoteShare: 5.7, turnout: 81.8, leadingAlliance: 'Others', majorParty: 'TMC' },
      { year: 2024, totalSeats: 42, nda: 12, india: 29, others: 1, ndaVoteShare: 38.7, indiaVoteShare: 47.7, turnout: 77.6, leadingAlliance: 'INDIA', majorParty: 'TMC' },
    ],
  },
];

/** Normalise GeoJSON state name for fuzzy matching */
function normaliseGeoName(n: string): string {
  return n.toLowerCase()
    .replace(/&/g, 'and')
    .replace(/\s+/g, ' ')
    .replace(/nct of /, '')
    .trim();
}

/** Helper to get data for a state by its GeoJSON ST_NM */
export function getStateByGeoName(geoName: string): StateData | undefined {
  const norm = normaliseGeoName(geoName);
  return STATE_DATA.find(s =>
    normaliseGeoName(s.geoName) === norm ||
    normaliseGeoName(s.name) === norm
  );
}

/** Helper to get data for a state by its AC ST_NAME (uppercase) */
export function getStateByACName(acName: string): StateData | undefined {
  return STATE_DATA.find(s =>
    s.acStateName.toLowerCase() === acName.toLowerCase() ||
    s.name.toLowerCase() === acName.toLowerCase()
  );
}

/** Get result for a specific year */
export function getResult(state: StateData, year: 2014 | 2019 | 2024): YearResult | undefined {
  return state.results.find(r => r.year === year);
}

/** Compute seat swing between two years */
export function ndaSwing(state: StateData, fromYear: 2014 | 2019 | 2024, toYear: 2014 | 2019 | 2024): number {
  const from = getResult(state, fromYear);
  const to = getResult(state, toYear);
  if (!from || !to) return 0;
  return to.nda - from.nda;
}

/** National totals for any year from state-level data */
export function computeNational(year: 2014 | 2019 | 2024) {
  const totals = STATE_DATA.reduce(
    (acc, s) => {
      const r = getResult(s, year);
      if (r) {
        acc.nda += r.nda;
        acc.india += r.india;
        acc.others += r.others;
        acc.seats += r.totalSeats;
      }
      return acc;
    },
    { nda: 0, india: 0, others: 0, seats: 0 }
  );
  return totals;
}

