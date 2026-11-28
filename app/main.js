// NationLens: hash router and page wiring. Routes:
//
//   #/                          home: totals, top-10 chart, searchable table
//   #/country/<slug>            one country's full profile
//   #/compare/<a>-vs-<b>        two countries head to head
//   #/about                     sources and method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { METRICS, all, atlasAverage, bySlug, topBy } from './data.js';
import { drawBarChart, drawCompareChart } from './charts.js';
import { about, comparePage, countryDetail, filterCountries, home, missing, tableRows } from './views.js';

const app = document.getElementById('app');

const state = { metric: 'pop', sort: 'pop', region: 'All', query: '' };

function drawTopChart() {
  const canvas = document.getElementById('topChart');
  if (!canvas) return;
  const rows = topBy(state.metric, 10).map((c) => ({
    label: c.name,
    value: c[state.metric],
  }));
  drawBarChart(canvas, rows, state.metric);
}

function refreshTable() {
  const body = document.getElementById('rows');
  const count = document.getElementById('rowCount');
  if (!body) return;
  const list = filterCountries(state);
  body.innerHTML = tableRows(list);
  if (count) count.textContent = `Showing ${list.length} of ${all.length} countries. Figures for 2024 unless noted.`;
}

function wireHome() {
  const search = document.getElementById('search');
  const sort = document.getElementById('sort');
  const metric = document.getElementById('metric');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      refreshTable();
    });
  }
  if (sort) {
    sort.addEventListener('change', () => {
      state.sort = sort.value;
      refreshTable();
    });
  }
  if (metric) {
    metric.addEventListener('change', () => {
      state.metric = metric.value;
      const name = document.getElementById('chartMetricName');
      const found = METRICS.find((m) => m.key === state.metric);
      if (name && found) name.textContent = found.label;
      drawTopChart();
    });
  }
  document.querySelectorAll('[data-region]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.region = chip.getAttribute('data-region');
      document.querySelectorAll('[data-region]').forEach((other) => {
        other.classList.toggle('active', other === chip);
      });
      refreshTable();
    });
  });
  drawTopChart();
  refreshTable();
}

function wireCountry(slug) {
  const c = bySlug(slug);
  const canvas = document.getElementById('vsChart');
  if (!c || !canvas) return;
  const leader = topBy('gdpPerCapita', 1)[0];
  drawBarChart(
    canvas,
    [
      { label: c.name, value: c.gdpPerCapita, bold: true },
      { label: 'Atlas average', value: atlasAverage('gdpPerCapita') },
      { label: leader.name, value: leader.gdpPerCapita },
    ],
    'gdpPerCapita',
  );
}

function wireCompare(aSlug, bSlug) {
  const a = bySlug(aSlug);
  const b = bySlug(bSlug);
  const selectA = document.getElementById('countryA');
  const selectB = document.getElementById('countryB');
  const swap = document.getElementById('swap');
  const canvas = document.getElementById('compareChart');
  if (a && b && canvas) {
    drawCompareChart(canvas, [{ label: 'GDP per person', a: a.gdpPerCapita, b: b.gdpPerCapita }], 'gdpPerCapita', a.name, b.name);
  }
  const go = () => {
    if (!selectA || !selectB) return;
    location.hash = `#/compare/${selectA.value}-vs-${selectB.value}`;
  };
  if (selectA) selectA.addEventListener('change', go);
  if (selectB) selectB.addEventListener('change', go);
  if (swap) {
    swap.addEventListener('click', () => {
      if (!selectA || !selectB) return;
      location.hash = `#/compare/${selectB.value}-vs-${selectA.value}`;
    });
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const countryMatch = hash.match(/^#\/country\/([^/?#]+)/);
  const compareMatch = hash.match(/^#\/compare\/([^/?#]+)-vs-([^/?#]+)/);
  if (countryMatch) {
    const slug = decodeURIComponent(countryMatch[1]);
    const found = bySlug(slug);
    document.title = `${found ? found.name : 'Not found'} · NationLens`;
    app.innerHTML = countryDetail(slug);
    wireCountry(slug);
  } else if (compareMatch) {
    const a = decodeURIComponent(compareMatch[1]);
    const b = decodeURIComponent(compareMatch[2]);
    document.title = 'Compare countries · NationLens';
    app.innerHTML = comparePage(a, b);
    wireCompare(a, b);
  } else if (hash.startsWith('#/about')) {
    document.title = 'Sources & method · NationLens';
    app.innerHTML = about();
  } else if (hash === '#/' || hash === '' || hash === '#') {
    document.title = 'NationLens · National Statistics Explorer';
    app.innerHTML = home(state);
    wireHome();
  } else {
    document.title = 'Not found · NationLens';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
