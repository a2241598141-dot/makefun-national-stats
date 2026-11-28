// HTML for every NationLens page, built from the data. Every figure shown
// here comes from data.js, and every value is escaped before it goes into
// the page. Pages are plain strings; main.js puts them on screen and then
// wires up the controls and draws the charts.

import { DATA_YEAR, LIFE_YEAR, METRICS, REGIONS, all, atlasAverage, atlasTotal, bySlug, rankOf, topBy } from './data.js';
import { escapeHtml, fmt, fmtCompact, fmtMetric } from './format.js';

function metricOptions(selected) {
  return METRICS.map(
    (m) => `<option value="${m.key}"${m.key === selected ? ' selected' : ''}>${escapeHtml(m.label)}</option>`,
  ).join('');
}

function countryOptions(selected) {
  return all
    .map((c) => `<option value="${c.slug}"${c.slug === selected ? ' selected' : ''}>${escapeHtml(c.name)}</option>`)
    .join('');
}

function statCard(label, value, sub) {
  return `<div class="card"><div class="card-label">${escapeHtml(label)}</div><div class="card-value">${value}</div><div class="card-sub">${escapeHtml(sub)}</div></div>`;
}

// ---- Home: atlas totals, a top-10 chart, search, filter, sort, table ----

export function home(state) {
  const totalPop = atlasTotal('pop');
  const totalGdp = atlasTotal('gdp');
  const longestLife = topBy('life', 1)[0];
  const chips = ['All', ...REGIONS]
    .map(
      (r) =>
        `<button class="chip${state.region === r ? ' active' : ''}" data-region="${escapeHtml(r)}" type="button">${escapeHtml(r)}</button>`,
    )
    .join('');
  return `
<section class="hero">
  <p class="kicker">National statistics, side by side · ${DATA_YEAR}</p>
  <h1>How do countries compare?</h1>
  <p class="lede">NationLens puts 32 countries on one page: how many people live there, how much they produce, how long they live, and what that costs the planet. Search, filter and sort the table, or open any country for the full picture.</p>
  <div class="totals">
    ${statCard('Countries in this atlas', String(all.length), 'Across six world regions')}
    ${statCard('People covered', `${fmt(totalPop)} million`, 'About 72% of everyone alive')}
    ${statCard('Combined GDP', fmtCompact(totalGdp), `Nominal, ${DATA_YEAR}, US dollars`)}
    ${statCard('Longest life expectancy', `${fmt(longestLife.life, 1)} years`, `${escapeHtml(longestLife.name)}, ${LIFE_YEAR}`)}
  </div>
</section>
<section class="panel">
  <div class="panel-head">
    <h2>Top 10 by <span id="chartMetricName">${escapeHtml(METRICS.find((m) => m.key === state.metric).label)}</span></h2>
    <label class="inline-label">Metric
      <select id="metric">${metricOptions(state.metric)}</select>
    </label>
  </div>
  <canvas id="topChart" aria-label="Bar chart of the ten highest countries for the chosen metric"></canvas>
  <p class="fine">Figures for ${DATA_YEAR} unless noted. Sources: World Bank, United Nations, UNDP and IMF — see <a href="#/about">Sources &amp; method</a>.</p>
</section>
<section class="panel">
  <div class="panel-head">
    <h2>All countries</h2>
    <label class="inline-label">Sort by
      <select id="sort">
        <option value="pop"${state.sort === 'pop' ? ' selected' : ''}>Population</option>
        <option value="gdp"${state.sort === 'gdp' ? ' selected' : ''}>GDP</option>
        <option value="gdpPerCapita"${state.sort === 'gdpPerCapita' ? ' selected' : ''}>GDP per person</option>
        <option value="life"${state.sort === 'life' ? ' selected' : ''}>Life expectancy</option>
        <option value="name"${state.sort === 'name' ? ' selected' : ''}>Name (A–Z)</option>
      </select>
    </label>
  </div>
  <div class="controls">
    <label class="search-label">Search
      <input id="search" type="search" placeholder="Country or capital…" value="${escapeHtml(state.query)}" autocomplete="off">
    </label>
    <div class="chips" role="group" aria-label="Filter by region">${chips}</div>
  </div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>#</th><th>Country</th><th>Region</th><th class="num">Population</th><th class="num">GDP</th><th class="num">GDP / person</th><th class="num">Life exp.</th></tr></thead>
      <tbody id="rows"></tbody>
    </table>
  </div>
  <p class="fine" id="rowCount"></p>
</section>`;
}

export function tableRows(list) {
  if (list.length === 0) {
    return `<tr><td colspan="7">No country matches. Try a different search, or clear the region filter.</td></tr>`;
  }
  return list
    .map(
      (c, i) => `<tr>
  <td>${i + 1}</td>
  <td><a href="#/country/${c.slug}">${escapeHtml(c.name)}</a><br><span class="muted">Capital: ${escapeHtml(c.capital)}</span></td>
  <td>${escapeHtml(c.region)}</td>
  <td class="num">${fmt(c.pop, 1)} m</td>
  <td class="num">$${fmt(c.gdp)} bn</td>
  <td class="num">$${fmt(c.gdpPerCapita)}</td>
  <td class="num">${fmt(c.life, 1)} yrs</td>
</tr>`,
    )
    .join('');
}

export function filterCountries(state) {
  const q = state.query.trim().toLowerCase();
  let list = all.filter(
    (c) =>
      (state.region === 'All' || c.region === state.region) &&
      (q === '' || c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q)),
  );
  if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else list = [...list].sort((a, b) => b[state.sort] - a[state.sort]);
  return list;
}

// ---- Country detail ----

export function countryDetail(slug) {
  const c = bySlug(slug);
  if (!c) return missing();
  const avgGdpPc = atlasAverage('gdpPerCapita');
  const leader = topBy('gdpPerCapita', 1)[0];
  const sameRegion = all.filter((x) => x.region === c.region && x.slug !== c.slug);
  const other = leader.slug === c.slug ? topBy('gdpPerCapita', 2)[1] : leader;
  const rows = [
    ['Population', `${fmt(c.pop, 1)} million people`, `World Bank, ${DATA_YEAR}`, `Rank #${rankOf(c, 'pop')} of ${all.length} in this atlas`],
    ['GDP', `$${fmt(c.gdp)} billion`, `IMF / World Bank, ${DATA_YEAR}`, `Rank #${rankOf(c, 'gdp')} of ${all.length} in this atlas`],
    ['GDP per person', `$${fmt(c.gdpPerCapita)}`, `Worked out from GDP and population, ${DATA_YEAR}`, `Atlas average: $${fmt(avgGdpPc)}`],
    ['Life expectancy', `${fmt(c.life, 1)} years`, `UN / World Bank, ${LIFE_YEAR}`, `Rank #${rankOf(c, 'life')} of ${all.length} in this atlas`],
    ['Unemployment', `${fmt(c.unemp, 1)}% of the labour force`, `World Bank / ILO, ${DATA_YEAR}`, `Lower is better; atlas average ${fmt(atlasAverage('unemp'), 1)}%`],
    ['Land area', `${fmt(c.area)} sq km`, `World Bank, ${DATA_YEAR}`, `About ${fmt((c.area / 148940000) * 100, 1)}% of the world’s land`],
    ['Population density', `${fmt(c.density)} people per sq km`, `Worked out from population and area, ${DATA_YEAR}`, `Atlas average: ${fmt(atlasAverage('density'))} per sq km`],
    ['CO2 emissions', `${fmt(c.co2, 1)} tonnes per person`, `Global Carbon Budget, ${LIFE_YEAR}`, `Atlas average: ${fmt(atlasAverage('co2'), 1)} tonnes`],
    ['Human Development Index', fmt(c.hdi, 3), `UNDP, ${LIFE_YEAR}`, `0 to 1 scale; 0.800 and above counts as very high`],
  ];
  return `
<p class="crumbs"><a href="#/">&larr; All countries</a> · <a href="#/about">Sources &amp; method</a></p>
<header class="country-head">
  <p class="kicker">${escapeHtml(c.region)} · Capital ${escapeHtml(c.capital)}</p>
  <h1>${escapeHtml(c.name)}</h1>
  <p class="lede">${escapeHtml(c.note)}</p>
</header>
<div class="totals">
  ${statCard('Population', `${fmt(c.pop, 1)} m`, `Rank #${rankOf(c, 'pop')} of ${all.length}`)}
  ${statCard('GDP', `$${fmt(c.gdp)} bn`, `Rank #${rankOf(c, 'gdp')} of ${all.length}`)}
  ${statCard('GDP per person', `$${fmt(c.gdpPerCapita)}`, `Atlas average $${fmt(avgGdpPc)}`)}
  ${statCard('Life expectancy', `${fmt(c.life, 1)} yrs`, `Rank #${rankOf(c, 'life')} of ${all.length}`)}
  ${statCard('Unemployment', `${fmt(c.unemp, 1)}%`, 'Share of the labour force')}
  ${statCard('CO2 per person', `${fmt(c.co2, 1)} t`, `Atlas average ${fmt(atlasAverage('co2'), 1)} t`)}
  ${statCard('Density', `${fmt(c.density)} /km²`, `${fmt(c.area)} sq km of land`)}
  ${statCard('HDI', fmt(c.hdi, 3), '0 to 1 scale, UNDP')}
</div>
<section class="panel">
  <div class="panel-head"><h2>GDP per person, against the atlas</h2></div>
  <canvas id="vsChart" aria-label="Bar chart comparing this country's GDP per person with the atlas average and the highest country"></canvas>
  <p class="fine">The atlas average is weighted by population. The highest GDP per person in this atlas is ${escapeHtml(leader.name)} at $${fmt(leader.gdpPerCapita)}.</p>
</section>
<section class="panel">
  <div class="panel-head"><h2>Every figure, with its source</h2></div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Measure</th><th>Figure</th><th>Source and year</th><th>What it means here</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${escapeHtml(r[0])}</td><td class="num"><strong>${escapeHtml(r[1])}</strong></td><td>${escapeHtml(r[2])}</td><td>${escapeHtml(r[3])}</td></tr>`).join('')}</tbody>
    </table>
  </div>
</section>
<section class="panel">
  <div class="panel-head"><h2>More in ${escapeHtml(c.region)}</h2></div>
  <p>${sameRegion.map((x) => `<a class="pill" href="#/country/${x.slug}">${escapeHtml(x.name)}</a>`).join(' ')}</p>
  <p><a class="button" href="#/compare/${c.slug}-vs-${other.slug}">Compare ${escapeHtml(c.name)} with ${escapeHtml(other.name)} &rarr;</a></p>
</section>`;
}

// ---- Compare two countries ----

export function comparePage(aSlug, bSlug) {
  const a = bySlug(aSlug) || topBy('gdpPerCapita', 1)[0];
  const b = bySlug(bSlug) || topBy('pop', 1)[0];
  const rows = [
    ['Population', 'pop', 'Higher is more people', false],
    ['GDP', 'gdp', 'Higher is a bigger economy', false],
    ['GDP per person', 'gdpPerCapita', 'Higher is richer on average', false],
    ['Life expectancy', 'life', 'Higher is longer lives', false],
    ['Unemployment', 'unemp', 'Lower is better', true],
    ['Population density', 'density', 'Higher is more crowded', false],
    ['CO2 per person', 'co2', 'Lower is lighter on the climate', true],
    ['Human Development Index', 'hdi', 'Higher is more developed', false],
  ];
  const rowHtml = rows
    .map(([label, key, note, lowerWins]) => {
      const aWins = lowerWins ? a[key] < b[key] : a[key] > b[key];
      const tied = a[key] === b[key];
      return `<tr>
  <td>${escapeHtml(label)}<br><span class="muted">${escapeHtml(note)}</span></td>
  <td class="num${!tied && aWins ? ' winner' : ''}"><strong>${fmtMetric(a, key)}</strong></td>
  <td class="num${!tied && !aWins ? ' winner' : ''}"><strong>${fmtMetric(b, key)}</strong></td>
</tr>`;
    })
    .join('');
  return `
<p class="crumbs"><a href="#/">&larr; All countries</a> · <a href="#/about">Sources &amp; method</a></p>
<h1>Compare countries</h1>
<p class="lede">Pick any two countries in this atlas. The better figure in each row is highlighted; for unemployment and CO2, lower wins.</p>
<div class="compare-pickers">
  <label class="inline-label">First country
    <select id="countryA">${countryOptions(a.slug)}</select>
  </label>
  <button id="swap" type="button" title="Swap the two countries">⇄ Swap</button>
  <label class="inline-label">Second country
    <select id="countryB">${countryOptions(b.slug)}</select>
  </label>
</div>
<section class="panel">
  <div class="panel-head"><h2>GDP per person</h2></div>
  <canvas id="compareChart" aria-label="Bar chart comparing the two countries' GDP per person"></canvas>
</section>
<section class="panel">
  <div class="panel-head"><h2>${escapeHtml(a.name)} vs ${escapeHtml(b.name)}</h2></div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Measure</th><th class="num">${escapeHtml(a.name)}</th><th class="num">${escapeHtml(b.name)}</th></tr></thead>
      <tbody>${rowHtml}</tbody>
    </table>
  </div>
  <p class="fine">${escapeHtml(a.name)}: ${escapeHtml(a.note)} ${escapeHtml(b.name)}: ${escapeHtml(b.note)}</p>
  <p><a href="#/country/${a.slug}">Full profile: ${escapeHtml(a.name)}</a> · <a href="#/country/${b.slug}">Full profile: ${escapeHtml(b.name)}</a></p>
</section>`;
}

// ---- About / sources & method ----

export function about() {
  return `
<p class="crumbs"><a href="#/">&larr; All countries</a></p>
<h1>Sources &amp; method</h1>
<p class="lede">NationLens is a small, offline atlas: every figure lives in its own files, nothing is fetched from the network, and every number below can be checked against the source named beside it.</p>
<section class="panel">
  <h2>Where the numbers come from</h2>
  <ul>
    <li><strong>Population, GDP, unemployment, land area and life expectancy</strong> — World Bank World Development Indicators, ${DATA_YEAR} (life expectancy ${LIFE_YEAR}), with population checked against the United Nations World Population Prospects, ${DATA_YEAR}.</li>
    <li><strong>GDP</strong> — nominal GDP in current US dollars, from the IMF World Economic Outlook, ${DATA_YEAR}, cross-checked with the World Bank.</li>
    <li><strong>Human Development Index</strong> — United Nations Development Programme, Human Development Report ${LIFE_YEAR}/24.</li>
    <li><strong>CO2 emissions per person</strong> — Global Carbon Budget, ${LIFE_YEAR}.</li>
  </ul>
  <h2>How the derived figures are worked out</h2>
  <ul>
    <li><strong>GDP per person</strong> is GDP divided by population.</li>
    <li><strong>Population density</strong> is population divided by land area.</li>
    <li><strong>Atlas average GDP per person</strong> is total GDP divided by total population, so big countries count more. Other atlas averages are plain means across the 32 countries.</li>
  </ul>
  <h2>What to keep in mind</h2>
  <ul>
    <li>Figures are rounded to keep the atlas readable; a country’s exact value may differ by a few percent from the source.</li>
    <li>Unemployment follows each country’s own labour-force survey, so definitions differ a little between countries.</li>
    <li>GDP is nominal, not adjusted for what money buys locally — that is why GDP per person and the HDI are shown together.</li>
    <li>This atlas covers 32 countries, about 72% of the world’s people. It is a starting point for comparison, not a complete world database.</li>
  </ul>
  <h2>How this site works</h2>
  <p>NationLens is a static site: a single page, a stylesheet and a handful of small scripts, with all of its data in its own files. It works offline, on a desktop and on a phone, with no account and no tracking. Use the search and the region filters on the home page, open any country for its full profile, or compare any two countries head to head.</p>
</section>`;
}

export function missing() {
  return `
<h1>Not found</h1>
<p class="lede">There is no country at this address in the atlas.</p>
<p><a href="#/">Back to all countries</a></p>`;
}
