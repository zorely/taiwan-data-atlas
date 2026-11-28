// Page templates for Taiwan Data Atlas. Each view returns HTML built from the
// site's own data; charts are mounted into [data-chart] slots by main.js
// after the HTML lands, and every control on a page is wired up there too.

import {
  SITE, indicators, releases, gdpGrowth, gdpPerCapita, cpi, unemployment,
  trade, exportMarkets2025, exportProducts2025, population, births,
  ageStructure2025, counties,
} from './data.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

function kpiCards(list) {
  return `<div class="kpis">${list.map((k) => `
    <a class="kpi" href="${k.page}">
      <span class="kpi-name">${escape(k.name)}</span>
      <span class="kpi-value">${escape(k.value)}</span>
      <span class="kpi-meta">${escape(k.year)} · ${escape(k.change)}</span>
    </a>`).join('')}</div>`;
}

function exploreCard(href, title, text) {
  return `<a class="explore" href="${href}"><strong>${escape(title)}</strong><span>${escape(text)}</span></a>`;
}

export function home(state) {
  const q = (state.search || '').trim().toLowerCase();
  const found = q
    ? indicators.filter((k) => (k.name + ' ' + k.value + ' ' + k.year).toLowerCase().includes(q))
    : indicators;
  return `
  <section class="hero">
    <p class="eyebrow">Official statistics · Updated ${escape(SITE.updated)}</p>
    <h1>Taiwan in numbers</h1>
    <p class="lede">Population, economy, prices and trade for Taiwan — the headline
    figures, the ten-year series behind them, and the sources they come from.
    Every figure on this site is a published official statistic.</p>
  </section>
  ${kpiCards(indicators.slice(0, 4))}
  <section class="panel">
    <div class="panel-head">
      <h2>Real GDP growth, 2016–2025</h2>
      <p class="source">DGBAS national accounts · % year on year</p>
    </div>
    <div class="chart" data-chart="gdp-growth"></div>
    <p class="note">Growth hit 8.7% in 2025, the fastest in nearly fifteen years, on
    AI-driven export demand. The 2024 figure shown here is the revised
    5.3%; the first estimate published in early 2025 was 4.6%.</p>
  </section>
  <section class="panel">
    <h2>Find an indicator</h2>
    <label class="search-label" for="q">Search ${indicators.length} headline indicators</label>
    <input id="q" class="search" type="search" placeholder="Try “exports”, “births” or “wage”…" value="${escape(state.search || '')}" autocomplete="off">
    <table class="table" id="indicator-table">
      <thead><tr><th>Indicator</th><th>Latest</th><th>Period</th><th>Change</th></tr></thead>
      <tbody>${found.map((k) => `<tr>
        <td><a href="${k.page}">${escape(k.name)}</a></td>
        <td><strong>${escape(k.value)}</strong></td>
        <td>${escape(k.year)}</td>
        <td>${escape(k.change)}</td>
      </tr>`).join('') || `<tr><td colspan="4">No indicator matches “${escape(state.search)}”.</td></tr>`}</tbody>
    </table>
  </section>
  <section class="panel">
    <h2>Latest releases</h2>
    <ul class="releases">${releases.map((r) => `<li>
      <span class="rel-date">${escape(r.date)}</span>
      <span class="rel-title">${escape(r.title)}</span>
      <span class="rel-source">${escape(r.source)}</span>
    </li>`).join('')}</ul>
  </section>
  <section class="explore-grid">
    ${exploreCard('#/population', 'Population', '23.30 million people, a record-low 107,812 births in 2025, and one in five residents aged 65 or over.')}
    ${exploreCard('#/economy', 'Economy', 'GDP growth of 8.7% in 2025, GDP per capita of US$39,515, and unemployment at 3.35%.')}
    ${exploreCard('#/prices', 'Prices & wages', 'CPI up 1.66% in 2025, average monthly earnings of NT$57,834, and the minimum wage.')}
    ${exploreCard('#/trade', 'Trade', 'Record exports of US$640.8 billion in 2025, led by ICT goods and the United States.')}
  </section>`;
}

export function populationPage(state) {
  const rows = [...counties].sort((a, b) => {
    const dir = state.countyDir === 'asc' ? 1 : -1;
    return state.countySort === 'name'
      ? a.name.localeCompare(b.name) * dir
      : (a.population - b.population) * dir;
  });
  const arrow = (key) => (state.countySort === key ? (state.countyDir === 'asc' ? ' ↑' : ' ↓') : '');
  return `
  <p class="crumb"><a href="#/">Home</a> / Population</p>
  <h1>Population</h1>
  <p class="lede">Taiwan's population fell for a second straight year in 2025, to
  23,299,132 people. Births hit a record low for the tenth year in a row,
  while the share aged 65 and over passed one fifth.</p>
  ${kpiCards([
    { name: 'Total population', value: '23.30 million', year: 'end 2025', change: '−101,088 on 2024', page: '#/population' },
    { name: 'Live births', value: '107,812', year: '2025', change: 'record low; TFR 0.72', page: '#/population' },
    { name: 'Deaths', value: '202,107', year: '2024', change: 'crude death rate 8.63‰', page: '#/population' },
    { name: 'Aged 65 and over', value: '20.06%', year: 'end 2025', change: 'a super-aged society', page: '#/population' },
  ])}
  <section class="panel">
    <div class="panel-head"><h2>Age structure, end 2025</h2>
    <p class="source">Ministry of the Interior · household registration</p></div>
    <div class="chart" data-chart="age-share"></div>
    <p class="note">At the end of 2025, 2,681,890 people were aged 0–14 (11.51%),
    15,944,087 were aged 15–64 (68.43%), and 4,673,155 were aged 65 or over
    (20.06%). Taiwan passed the 20% threshold that marks a super-aged
    society during 2025.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Live births, 2016–2025</h2>
    <p class="source">Ministry of the Interior</p></div>
    <div class="controls">
      <button type="button" data-births-type="bar" class="${state.birthsType === 'bar' ? 'active' : ''}">Bars</button>
      <button type="button" data-births-type="line" class="${state.birthsType === 'line' ? 'active' : ''}">Line</button>
    </div>
    <div class="chart" data-chart="births"></div>
    <p class="note">Births fell from 208,440 in 2016 to 107,812 in 2025 — a fifth fewer
    than 2024 alone. The total fertility rate was 0.72 in 2025, against
    2.1 needed to replace the population.</p>
  </section>
  <section class="panel">
    <h2>Total population, 2016–2025</h2>
    <div class="chart" data-chart="population"></div>
    <p class="note">The population peaked at 23.60 million at the end of 2019, fell
    through the pandemic years, rebounded in 2023 as overseas residents
    restored household registration, and has fallen since: 23.40 million
    at end 2024, 23.30 million at end 2025.</p>
  </section>
  <section class="panel">
    <h2>Largest municipalities</h2>
    <p class="hint">Click a column heading to sort the table.</p>
    <table class="table sortable">
      <thead><tr>
        <th><button type="button" data-sort="name">Municipality${arrow('name')}</button></th>
        <th><button type="button" data-sort="population">Population (millions)${arrow('population')}</button></th>
        <th>Note</th>
      </tr></thead>
      <tbody>${rows.map((c) => `<tr><td>${escape(c.name)}</td><td><strong>${c.population.toFixed(2)}</strong></td><td>${escape(c.note)}</td></tr>`).join('')}</tbody>
    </table>
    <p class="note">Household-registered population at end 2024, rounded. New Taipei
    City is the largest municipality; Taipei City is the capital.</p>
  </section>
  <section class="panel">
    <h2>How long do people live?</h2>
    <p>Life expectancy at birth in 2023 was <strong>80.2 years</strong> —
    76.9 years for men and 83.7 years for women (Ministry of the Interior).
    It has risen by more than five years since 2000, even as births fall.</p>
  </section>`;
}

export function economyPage(state) {
  const range = state.gdpRange === 'recent' ? gdpGrowth.slice(-5) : gdpGrowth;
  const rangeLabel = state.gdpRange === 'recent' ? '2021–2025' : '2016–2025';
  return `
  <p class="crumb"><a href="#/">Home</a> / Economy</p>
  <h1>Economy</h1>
  <p class="lede">An export-led economy of US$921 billion (2025, IMF). Real growth
  reached 8.7% in 2025 on AI-related demand, GDP per capita reached
  US$39,515, and unemployment averaged 3.35% — the lowest since 2001.</p>
  ${kpiCards([
    { name: 'Real GDP growth', value: '+8.68%', year: '2025', change: 'vs +5.27% in 2024', page: '#/economy' },
    { name: 'GDP per capita', value: 'US$39,515', year: '2025', change: 'vs US$34,238 in 2024', page: '#/economy' },
    { name: 'Unemployment rate', value: '3.35%', year: '2025 average', change: 'lowest since 2001', page: '#/economy' },
    { name: 'Labour force participation', value: '59.43%', year: '2025 average', change: '+0.15 pp on 2024', page: '#/economy' },
  ])}
  <section class="panel">
    <div class="panel-head"><h2>Real GDP growth, ${rangeLabel}</h2>
    <p class="source">DGBAS national accounts · % year on year</p></div>
    <div class="controls">
      <button type="button" data-gdp-range="all" class="${state.gdpRange === 'all' ? 'active' : ''}">2016–2025</button>
      <button type="button" data-gdp-range="recent" class="${state.gdpRange === 'recent' ? 'active' : ''}">2021–2025</button>
      <span class="sep"></span>
      <button type="button" data-gdp-type="bar" class="${state.gdpType === 'bar' ? 'active' : ''}">Bars</button>
      <button type="button" data-gdp-type="line" class="${state.gdpType === 'line' ? 'active' : ''}">Line</button>
    </div>
    <div class="chart" data-chart="gdp-main"></div>
    <p class="note">The 2021 peak (6.7%) was the post-pandemic export boom; 2023
    slowed to 1.1% as global demand cooled; 2024 recovered to 5.3% and
    2025 accelerated to 8.7% as AI servers, chips and related equipment
    drove exports.</p>
  </section>
  <section class="panel">
    <h2>GDP per capita, 2021–2025</h2>
    <div class="chart" data-chart="gdp-pc"></div>
    <p class="note">GDP per person in current US dollars (DGBAS / IMF). It dipped in
    2022–2023 as the New Taiwan dollar weakened, then rose to US$39,515
    in 2025 — up 15.4% on the year.</p>
  </section>
  <section class="panel">
    <h2>Unemployment, 2016–2025</h2>
    <div class="chart" data-chart="unemployment"></div>
    <p class="note">Annual average unemployment (DGBAS). It peaked at 4.0% in 2021,
    then fell every year to 3.35% in 2025, the lowest since 2001. The
    December 2025 rate was 3.30%.</p>
  </section>
  <section class="panel">
    <h2>At a glance</h2>
    <dl class="facts">
      <div><dt>Nominal GDP, 2025</dt><dd>US$921 billion (IMF)</dd></div>
      <div><dt>Nominal GDP, 2024</dt><dd>NT$25.74 trillion (US$801.5 bn)</dd></div>
      <div><dt>Current account, 2025</dt><dd>20.0% of GDP (IMF)</dd></div>
      <div><dt>Government debt, 2025</dt><dd>23.6% of GDP (IMF)</dd></div>
      <div><dt>Employed persons, 2024</dt><dd>11.60 million</dd></div>
      <div><dt>Policy rate</dt><dd>2.00% (Central Bank, year-end 2025)</dd></div>
    </dl>
  </section>`;
}

export function pricesPage() {
  return `
  <p class="crumb"><a href="#/">Home</a> / Prices &amp; wages</p>
  <h1>Prices &amp; wages</h1>
  <p class="lede">Consumer prices rose 1.66% in 2025 — the slowest since 2021 — while
  average monthly earnings reached NT$57,834, up 2.21% in real terms.</p>
  ${kpiCards([
    { name: 'Consumer prices (CPI)', value: '+1.66%', year: '2025', change: 'vs +2.18% in 2024', page: '#/prices' },
    { name: 'Core CPI', value: '+1.66%', year: '2025', change: 'excl. fruit, vegetables, energy', page: '#/prices' },
    { name: 'Average monthly earnings', value: 'NT$57,834', year: '2025', change: '+2.21% in real terms', page: '#/prices' },
    { name: 'Minimum monthly wage', value: 'NT$28,590', year: '2025', change: 'NT$29,500 from 2026', page: '#/prices' },
  ])}
  <section class="panel">
    <div class="panel-head"><h2>Consumer price index, 2016–2025</h2>
    <p class="source">DGBAS · annual change %</p></div>
    <div class="chart" data-chart="cpi"></div>
    <p class="note">Inflation ran above 2% from 2021 to 2024, peaking at 2.95% in
    2022, then eased to 1.66% in 2025 as fruit and vegetable prices
    moderated and fuel prices fell. It was the first reading below 2%
    since 2021.</p>
  </section>
  <section class="panel">
    <h2>What people earn</h2>
    <table class="table">
      <thead><tr><th>Measure</th><th>Value</th><th>Period</th></tr></thead>
      <tbody>
        <tr><td>Average monthly total earnings (nonfarm)</td><td><strong>NT$57,834</strong></td><td>2025</td></tr>
        <tr><td>Average monthly total earnings (nonfarm)</td><td><strong>NT$56,566</strong></td><td>2024</td></tr>
        <tr><td>Median annual total earnings</td><td><strong>NT$546,000</strong></td><td>2024</td></tr>
        <tr><td>Minimum monthly wage</td><td><strong>NT$28,590</strong></td><td>2025</td></tr>
        <tr><td>Minimum monthly wage</td><td><strong>NT$29,500</strong></td><td>from Jan 2026</td></tr>
        <tr><td>Minimum hourly wage</td><td><strong>NT$190</strong></td><td>2025 (NT$196 from 2026)</td></tr>
      </tbody>
    </table>
    <p class="note">Total earnings include bonuses and overtime, not just regular pay.
    Real earnings — after inflation — grew 2.21% in 2025, the fastest
    since 2019. Sources: DGBAS; Ministry of Labor.</p>
  </section>`;
}

export function tradePage() {
  return `
  <p class="crumb"><a href="#/">Home</a> / Trade</p>
  <h1>Trade</h1>
  <p class="lede">2025 was a record year: exports of US$640.8 billion (+34.9%) and
  imports of US$483.6 billion (+22.6%), for a record surplus of
  US$157.1 billion — driven by AI servers, chips and ICT goods.</p>
  ${kpiCards([
    { name: 'Exports of goods', value: 'US$640.8 bn', year: '2025', change: '+34.9% — a record', page: '#/trade' },
    { name: 'Imports of goods', value: 'US$483.6 bn', year: '2025', change: '+22.6% — a record', page: '#/trade' },
    { name: 'Trade surplus', value: 'US$157.1 bn', year: '2025', change: '+95.0% on 2024', page: '#/trade' },
    { name: 'Current account surplus', value: 'US$113.8 bn', year: '2024', change: '14.3% of GDP', page: '#/trade' },
  ])}
  <section class="panel">
    <div class="panel-head"><h2>Exports and imports, 2016–2025</h2>
    <p class="source">Ministry of Finance, customs · US$ billion</p></div>
    <div class="chart" data-chart="trade"></div>
    <p class="note">Exports passed US$600 billion for the first time in 2025, jumping
    from US$474.9 billion in 2024. Monthly exports topped US$60 billion
    for three straight months, and December 2025 alone was US$62.5
    billion — the 26th straight month of growth.</p>
  </section>
  <section class="panel">
    <h2>Where the goods go — top export markets, 2025</h2>
    <table class="table">
      <thead><tr><th>Market</th><th>Exports (US$ bn)</th><th>Share</th></tr></thead>
      <tbody>${exportMarkets2025.map((m) => `<tr><td>${escape(m.market)}</td><td><strong>${m.value.toFixed(1)}</strong></td><td>${m.share.toFixed(1)}%</td></tr>`).join('')}</tbody>
    </table>
    <p class="note">The United States overtook China and Hong Kong as Taiwan's largest
    export market in 2025 — the first time in 26 years — with exports
    of US$198.3 billion, up 78.0%. Exports to China and Hong Kong were
    US$170.5 billion (26.6%); ASEAN took 18.6%.</p>
  </section>
  <section class="panel">
    <h2>What Taiwan sells — top export products, 2025</h2>
    <table class="table">
      <thead><tr><th>Product</th><th>Exports (US$ bn)</th></tr></thead>
      <tbody>${exportProducts2025.map((p) => `<tr><td>${escape(p.product)}</td><td><strong>${p.value.toFixed(1)}</strong></td></tr>`).join('')}</tbody>
    </table>
    <p class="note">ICT products rose 89.5% to US$251.2 billion; parts of electronic
    products (mostly semiconductors) rose 25.8% to US$222.9 billion.
    Together the two categories were about three quarters of exports.</p>
  </section>`;
}

export function aboutPage() {
  return `
  <p class="crumb"><a href="#/">Home</a> / About &amp; sources</p>
  <h1>About &amp; sources</h1>
  <p class="lede">Taiwan Data Atlas is an independent guide to Taiwan's official
  statistics. It is not a government publication and is not affiliated
  with any statistical agency. It collects the headline figures a visitor
  needs, shows the ten-year series behind them, and names the source of
  every number.</p>
  <section class="panel">
    <h2>How the figures were chosen</h2>
    <p>Each page shows the latest published full-year figure and the
    ten-year series where one exists. Where a figure was revised after
    first release, the revised figure is used and the first estimate is
    noted — for example, real GDP growth for 2024 is shown as 5.3%
    (revised), not the 4.6% first published in early 2025. Values are
    rounded for display; the underlying series are in the downloadable
    data file.</p>
    <p><a class="button" href="data/taiwan-key-indicators.csv" download>Download the key indicators (CSV)</a></p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <ul class="sources">
      <li><strong>Directorate-General of Budget, Accounting and Statistics (DGBAS), Executive Yuan</strong> — national accounts (real GDP growth, GDP per capita), consumer price index, labour force and earnings statistics. Open Government Data License.</li>
      <li><strong>Central Bank of the Republic of China (Taiwan)</strong> — Annual Reports 2024 and 2025: growth, prices, unemployment, earnings and the current account.</li>
      <li><strong>Ministry of Finance, Department of Statistics</strong> — customs trade statistics: exports, imports, markets and products, 2016–2025.</li>
      <li><strong>Ministry of the Interior</strong> — household registration: total population, births, deaths, age structure and municipality populations; life expectancy.</li>
      <li><strong>National Development Council</strong> — population projections (fertility and the long-run outlook).</li>
      <li><strong>International Monetary Fund, World Economic Outlook (October 2026)</strong> — cross-checks for GDP, GDP per capita, inflation, unemployment and government debt.</li>
      <li><strong>Ministry of Labor</strong> — minimum wage rates.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>Notes and definitions</h2>
    <ul class="notes">
      <li>“Real GDP growth” is the year-on-year change in GDP at constant prices.</li>
      <li>GDP per capita is in current US dollars at the year's average exchange rate.</li>
      <li>The unemployment rate is the annual average of the monthly seasonally adjusted series.</li>
      <li>Trade figures are customs statistics for goods only; services are excluded. The trade surplus is exports minus imports of goods.</li>
      <li>Population figures are household-registered residents at year end, and exclude Kinmen and Lienchiang counties from some labour series, as the sources note.</li>
      <li>“Super-aged society” means 20% or more of the population is aged 65 or over; Taiwan passed that threshold during 2025.</li>
    </ul>
  </section>`;
}

export function missing() {
  return `
  <h1>Page not found</h1>
  <p>There is no page at this address. Try one of these:</p>
  <p><a href="#/">Home</a> · <a href="#/population">Population</a> · <a href="#/economy">Economy</a> · <a href="#/prices">Prices &amp; wages</a> · <a href="#/trade">Trade</a> · <a href="#/about">About &amp; sources</a></p>`;
}
