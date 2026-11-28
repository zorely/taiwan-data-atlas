// Taiwan in numbers — the figures behind Taiwan Data Atlas.
//
// Every figure below is a published official statistic, rounded for display.
// Sources are listed in full on the About page (#/about) and in dossier
// notes; the headline sources are:
//   - Directorate-General of Budget, Accounting and Statistics (DGBAS),
//     Executive Yuan — national accounts, prices, labour
//   - Central Bank of the Republic of China (Taiwan), Annual Reports
//     2024 and 2025
//   - Ministry of Finance, Department of Statistics — customs trade
//   - Ministry of the Interior — household registration population
//   - National Development Council — population projections
// Figures are shown as published; where a series was revised after first
// release (for example 2024 real GDP growth), the revised figure is used.

export const SITE = {
  name: 'Taiwan Data Atlas',
  tagline: 'Taiwan in numbers',
  updated: '26 November 2026',
  latestYear: 2025,
};

// Real GDP growth, % year on year (DGBAS national accounts, revised).
export const gdpGrowth = [
  { year: 2016, value: 1.5 },
  { year: 2017, value: 3.3 },
  { year: 2018, value: 2.8 },
  { year: 2019, value: 3.1 },
  { year: 2020, value: 3.4 },
  { year: 2021, value: 6.7 },
  { year: 2022, value: 2.7 },
  { year: 2023, value: 1.1 },
  { year: 2024, value: 5.3 },
  { year: 2025, value: 8.7 },
];

// GDP per capita, current US$ (DGBAS / IMF WEO).
export const gdpPerCapita = [
  { year: 2021, value: 33239 },
  { year: 2022, value: 32909 },
  { year: 2023, value: 32339 },
  { year: 2024, value: 34238 },
  { year: 2025, value: 39515 },
];

// Consumer price index, annual change % (DGBAS).
export const cpi = [
  { year: 2016, value: 1.4 },
  { year: 2017, value: 0.6 },
  { year: 2018, value: 1.4 },
  { year: 2019, value: 0.6 },
  { year: 2020, value: -0.2 },
  { year: 2021, value: 2.0 },
  { year: 2022, value: 3.0 },
  { year: 2023, value: 2.5 },
  { year: 2024, value: 2.2 },
  { year: 2025, value: 1.7 },
];

// Unemployment rate, annual average % (DGBAS).
export const unemployment = [
  { year: 2016, value: 3.9 },
  { year: 2017, value: 3.8 },
  { year: 2018, value: 3.7 },
  { year: 2019, value: 3.7 },
  { year: 2020, value: 3.9 },
  { year: 2021, value: 4.0 },
  { year: 2022, value: 3.7 },
  { year: 2023, value: 3.5 },
  { year: 2024, value: 3.4 },
  { year: 2025, value: 3.4 },
];

// Exports and imports of goods, US$ billion (Ministry of Finance, customs).
export const trade = [
  { year: 2016, exports: 280.3, imports: 230.6 },
  { year: 2017, exports: 317.4, imports: 259.5 },
  { year: 2018, exports: 334.0, imports: 285.7 },
  { year: 2019, exports: 329.2, imports: 285.8 },
  { year: 2020, exports: 345.1, imports: 285.3 },
  { year: 2021, exports: 446.4, imports: 382.5 },
  { year: 2022, exports: 479.5, imports: 428.1 },
  { year: 2023, exports: 432.5, imports: 358.7 },
  { year: 2024, exports: 474.9, imports: 394.5 },
  { year: 2025, exports: 640.8, imports: 483.6 },
];

// Top export markets, 2025, US$ billion and share (Ministry of Finance).
export const exportMarkets2025 = [
  { market: 'United States', value: 198.3, share: 30.9 },
  { market: 'China and Hong Kong', value: 170.5, share: 26.6 },
  { market: 'ASEAN', value: 119.2, share: 18.6 },
  { market: 'Europe', value: 41.0, share: 6.4 },
  { market: 'Japan', value: 28.3, share: 4.4 },
  { market: 'South Korea', value: 21.9, share: 3.4 },
];

// Top export products, 2025, US$ billion (Ministry of Finance).
export const exportProducts2025 = [
  { product: 'Information, communication and audio-video products', value: 251.2 },
  { product: 'Parts of electronic products', value: 222.9 },
  { product: 'Machinery', value: 25.6 },
  { product: 'Optical and precision instruments', value: 12.2 },
  { product: 'Plastics and articles thereof', value: 11.4 },
  { product: 'Base metals and articles thereof', value: 21.3 },
];

// Total population at year end, millions (Ministry of the Interior).
export const population = [
  { year: 2016, value: 23.54 },
  { year: 2017, value: 23.57 },
  { year: 2018, value: 23.59 },
  { year: 2019, value: 23.6 },
  { year: 2020, value: 23.56 },
  { year: 2021, value: 23.38 },
  { year: 2022, value: 23.26 },
  { year: 2023, value: 23.42 },
  { year: 2024, value: 23.4 },
  { year: 2025, value: 23.3 },
];

// Live births per year (Ministry of the Interior).
export const births = [
  { year: 2016, value: 208440 },
  { year: 2017, value: 193844 },
  { year: 2018, value: 181601 },
  { year: 2019, value: 177767 },
  { year: 2020, value: 165249 },
  { year: 2021, value: 153820 },
  { year: 2022, value: 138986 },
  { year: 2023, value: 135571 },
  { year: 2024, value: 134856 },
  { year: 2025, value: 107812 },
];

// Age structure at end of 2025 (Ministry of the Interior).
export const ageStructure2025 = [
  { group: 'Aged 0–14', value: 2681890, share: 11.51 },
  { group: 'Aged 15–64', value: 15944087, share: 68.43 },
  { group: 'Aged 65 and over', value: 4673155, share: 20.06 },
];

// Largest municipalities by household-registered population, end 2024, millions.
export const counties = [
  { name: 'New Taipei City', population: 4.04, note: 'Largest city' },
  { name: 'Taichung City', population: 2.85, note: '' },
  { name: 'Kaohsiung City', population: 2.73, note: '' },
  { name: 'Taipei City', population: 2.5, note: 'Capital' },
  { name: 'Taoyuan City', population: 2.34, note: '' },
  { name: 'Tainan City', population: 1.85, note: '' },
  { name: 'Changhua County', population: 1.24, note: '' },
  { name: 'Pingtung County', population: 0.8, note: '' },
];

// Headline indicators shown on the home page, each with its latest value,
// the year it refers to, and the page that explains it.
export const indicators = [
  { name: 'Total population', value: '23.30 million', year: 'end 2025', change: '−101,088 on 2024', page: '#/population' },
  { name: 'Real GDP growth', value: '+8.68%', year: '2025', change: 'vs +5.27% in 2024', page: '#/economy' },
  { name: 'GDP per capita', value: 'US$39,515', year: '2025', change: 'vs US$34,238 in 2024', page: '#/economy' },
  { name: 'Unemployment rate', value: '3.35%', year: '2025 average', change: 'lowest since 2001', page: '#/economy' },
  { name: 'Consumer prices (CPI)', value: '+1.66%', year: '2025', change: 'vs +2.18% in 2024', page: '#/prices' },
  { name: 'Exports of goods', value: 'US$640.8 bn', year: '2025', change: '+34.9% — a record', page: '#/trade' },
  { name: 'Imports of goods', value: 'US$483.6 bn', year: '2025', change: '+22.6% — a record', page: '#/trade' },
  { name: 'Trade surplus', value: 'US$157.1 bn', year: '2025', change: 'record high', page: '#/trade' },
  { name: 'Live births', value: '107,812', year: '2025', change: 'record low; TFR 0.72', page: '#/population' },
  { name: 'Share aged 65 and over', value: '20.06%', year: 'end 2025', change: 'a super-aged society', page: '#/population' },
  { name: 'Average monthly earnings', value: 'NT$57,834', year: '2025', change: '+2.21% in real terms', page: '#/prices' },
  { name: 'Minimum monthly wage', value: 'NT$28,590', year: '2025', change: 'NT$29,500 from 2026', page: '#/prices' },
  { name: 'Life expectancy at birth', value: '80.2 years', year: '2023', change: '76.9 for men, 83.7 for women', page: '#/population' },
  { name: 'Labour force participation', value: '59.43%', year: '2025 average', change: '+0.15 pp on 2024', page: '#/economy' },
  { name: 'Current account surplus', value: 'US$113.8 bn', year: '2024', change: '14.3% of GDP', page: '#/trade' },
  { name: 'General government debt', value: '23.6% of GDP', year: '2025', change: 'IMF estimate', page: '#/economy' },
];

// Latest statistical releases (what a visitor checks first).
export const releases = [
  { date: 'Jan 2026', title: 'Foreign trade 2025: exports US$640.8 bn, imports US$483.6 bn — both records', source: 'Ministry of Finance' },
  { date: 'Jan 2026', title: 'Population at end 2025: 23,299,132; births 107,812, a record low', source: 'Ministry of the Interior' },
  { date: 'Feb 2026', title: 'National accounts 2025: real GDP growth 8.68%, GDP per capita US$39,515', source: 'DGBAS' },
  { date: 'Jan 2026', title: 'Consumer prices 2025: CPI +1.66%, the lowest since 2021', source: 'DGBAS' },
  { date: 'Jan 2026', title: 'Labour 2025: unemployment averaged 3.35%, the lowest since 2001', source: 'DGBAS' },
];
