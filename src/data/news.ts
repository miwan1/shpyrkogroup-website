export type NewsItem = {
  date: string;
  title: string;
  summary: string;
};

/** ISO dates (YYYY-MM-DD) for sorting; display formatted on the page. */
export const news: NewsItem[] = [
  {
    date: '2025-09-12',
    title: 'Beamtime at the Advanced Photon Source',
    summary:
      'Group members collected coherent X-ray scattering data on correlated oxides at APS Sector 8-ID.',
  },
  {
    date: '2025-04-03',
    title: 'Welcome new graduate students',
    summary:
      'The group welcomed incoming graduate researchers joining projects in hard and soft condensed matter.',
  },
  {
    date: '2024-11-18',
    title: 'LCLS experiment on ultrafast dynamics',
    summary:
      'Collaborative free-electron laser measurements probed nonequilibrium transitions in quantum materials.',
  },
  {
    date: '2024-06-20',
    title: 'Alumni appointments',
    summary:
      'Former group members continue faculty and research careers at Cornell, UC Davis, and national labs.',
  },
];
