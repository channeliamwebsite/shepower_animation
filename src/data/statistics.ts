export interface StatisticMetric {
  id: string;
  value: number;
  suffix: string;
  padZero?: boolean;
  label: string;
  context: string;
  sourceNote: string;
}

export const statistics: StatisticMetric[] = [
  {
    id: 'editions',
    value: 4,
    suffix: '',
    padZero: true,
    label: 'Summit Editions',
    context: 'She Power 1.0, 2.0, 3.0 & 2025 Kochi Summit completed since inception',
    sourceNote: 'Verified Channeliam Archive (2020–2025)',
  },
  {
    id: 'speakers',
    value: 15,
    suffix: '+',
    label: 'Verified Speakers',
    context: 'Founders, cabinet ministers, cyber experts & medical directors featured',
    sourceNote: 'Documented She Power Faculty Roster',
  },
  {
    id: 'roadshow-cities',
    value: 3,
    suffix: '',
    padZero: true,
    label: 'Roadshow Hub Cities',
    context: 'Kozhikode, Thrissur & Thiruvananthapuram leading into Kochi Summit 2027',
    sourceNote: '2027 Statewide Movement Route',
  },
  {
    id: 'founded-year',
    value: 2019,
    suffix: '',
    label: 'Year Initiated',
    context: 'Established by Channeliam with U.S. Department of State collaboration',
    sourceNote: 'Inaugural Year of Inception',
  },
];
