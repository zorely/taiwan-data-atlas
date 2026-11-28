// Taiwan Data Atlas: hash router, chart mounting and the wiring for every
// control on the site. Routes:
//
//   #/                home — KPIs, GDP chart, indicator search, releases
//   #/population       population, age structure, births, counties
//   #/economy          GDP chart (range + bar/line), GDP per capita, jobs
//   #/prices           CPI chart, earnings and the minimum wage
//   #/trade            exports and imports, markets, products
//   #/about            about, sources, definitions, CSV download
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  gdpGrowth, gdpPerCapita, cpi, unemployment, trade, population, births,
  ageStructure2025,
} from './data.js';
import { barChart, lineChart, groupedBarChart, shareBar } from './charts.js';
import { home, populationPage, economyPage, pricesPage, tradePage, aboutPage, missing } from './views.js';

const app = document.getElementById('app');

const state = {
  search: '',
  gdpRange: 'all',
  gdpType: 'bar',
  birthsType: 'bar',
  countySort: 'population',
  countyDir: 'desc',
};

const TITLES = {
  '/': 'Taiwan Data Atlas — Taiwan in numbers',
  '/population': 'Population | Taiwan Data Atlas',
  '/economy': 'Economy | Taiwan Data Atlas',
  '/prices': 'Prices & wages | Taiwan Data Atlas',
  '/trade': 'Trade | Taiwan Data Atlas',
  '/about': 'About & sources | Taiwan Data Atlas',
};

function mountCharts(route) {
  document.querySelectorAll('[data-chart]').forEach((slot) => {
    const kind = slot.getAttribute('data-chart');
    let svg = null;
    if (kind === 'gdp-growth') {
      svg = barChart(gdpGrowth.map((d) => ({ label: d.year, value: d.value })), {
        label: 'Real GDP growth 2016-2025', unit: '%', color: '#0e7c7b',
      });
    } else if (kind === 'gdp-main') {
      const series = (state.gdpRange === 'recent' ? gdpGrowth.slice(-5) : gdpGrowth)
        .map((d) => ({ label: d.year, value: d.value }));
      svg = state.gdpType === 'line'
        ? lineChart(series, { label: 'Real GDP growth', unit: '%', color: '#0e7c7b' })
        : barChart(series, { label: 'Real GDP growth', unit: '%', color: '#0e7c7b' });
    } else if (kind === 'gdp-pc') {
      svg = lineChart(gdpPerCapita.map((d) => ({ label: d.year, value: d.value })), {
        label: 'GDP per capita 2021-2025', unit: '', decimals: 0, color: '#0e7c7b', ymin: 30000,
      });
    } else if (kind === 'cpi') {
      svg = barChart(cpi.map((d) => ({ label: d.year, value: d.value })), {
        label: 'CPI 2016-2025', unit: '%', color: '#c65d3a', ymin: -1,
      });
    } else if (kind === 'unemployment') {
      svg = lineChart(unemployment.map((d) => ({ label: d.year, value: d.value })), {
        label: 'Unemployment 2016-2025', unit: '%', decimals: 1, color: '#0e7c7b', ymin: 3, ymax: 4.5,
      });
    } else if (kind === 'trade') {
      svg = groupedBarChart(trade.map((d) => ({ label: d.year, a: d.exports, b: d.imports })), {
        label: 'Exports and imports 2016-2025', aLabel: 'Exports', bLabel: 'Imports',
      });
    } else if (kind === 'age-share') {
      svg = shareBar(ageStructure2025, { label: 'Age structure end 2025' });
    } else if (kind === 'births') {
      const series = births.map((d) => ({ label: d.year, value: d.value / 1000 }));
      svg = state.birthsType === 'line'
        ? lineChart(series, { label: 'Live births 2016-2025', unit: 'k', decimals: 0, color: '#c65d3a' })
        : barChart(series, { label: 'Live births 2016-2025', unit: 'k', decimals: 0, color: '#c65d3a' });
    } else if (kind === 'population') {
      svg = lineChart(population.map((d) => ({ label: d.year, value: d.value })), {
        label: 'Total population 2016-2025', unit: 'm', decimals: 2, color: '#0e7c7b', ymin: 23,
      });
    }
    if (svg) {
      slot.replaceChildren(svg);
      slot.classList.add('chart-ready');
    }
  });
}

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#(\/[^?]*)/) || [null, '/'])[1];
  let html;
  if (route === '/') html = home(state);
  else if (route === '/population') html = populationPage(state);
  else if (route === '/economy') html = economyPage(state);
  else if (route === '/prices') html = pricesPage();
  else if (route === '/trade') html = tradePage();
  else if (route === '/about') html = aboutPage();
  else html = missing();
  document.title = TITLES[route] || 'Taiwan Data Atlas — Taiwan in numbers';
  app.innerHTML = html;
  mountCharts(route);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('current', a.getAttribute('href') === '#' + route);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Live search on the home page: filter the indicator table without a
// full re-render, so the input keeps focus while typing.
function onSearchInput(event) {
  state.search = event.target.value;
  const q = state.search.trim().toLowerCase();
  const rows = document.querySelectorAll('#indicator-table tbody tr');
  rows.forEach((row) => {
    const text = row.textContent.toLowerCase();
    row.style.display = !q || text.includes(q) ? '' : 'none';
  });
  const shown = [...rows].filter((r) => r.style.display !== 'none').length;
  let empty = document.getElementById('search-empty');
  if (shown === 0 && !empty) {
    const tbody = document.querySelector('#indicator-table tbody');
    empty = document.createElement('tr');
    empty.id = 'search-empty';
    empty.innerHTML = `<td colspan="4">No indicator matches “${state.search}”.</td>`;
    tbody.appendChild(empty);
  } else if (shown > 0 && empty) {
    empty.remove();
  } else if (empty) {
    empty.firstElementChild.textContent = `No indicator matches “${state.search}”.`;
  }
}

document.addEventListener('input', (event) => {
  if (event.target && event.target.id === 'q') onSearchInput(event);
});

document.addEventListener('click', (event) => {
  const range = event.target.closest('[data-gdp-range]');
  if (range) {
    state.gdpRange = range.getAttribute('data-gdp-range');
    render();
    return;
  }
  const gtype = event.target.closest('[data-gdp-type]');
  if (gtype) {
    state.gdpType = gtype.getAttribute('data-gdp-type');
    render();
    return;
  }
  const btype = event.target.closest('[data-births-type]');
  if (btype) {
    state.birthsType = btype.getAttribute('data-births-type');
    render();
    return;
  }
  const sort = event.target.closest('[data-sort]');
  if (sort) {
    const key = sort.getAttribute('data-sort');
    if (state.countySort === key) {
      state.countyDir = state.countyDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.countySort = key;
      state.countyDir = key === 'name' ? 'asc' : 'desc';
    }
    render();
  }
});

window.addEventListener('hashchange', render);
render();
