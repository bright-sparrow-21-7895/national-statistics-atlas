// National Statistics Atlas — router and page rendering.
// Hash routes: #/ overview, #/rankings table + chart builder, #/trends,
// #/country/<CODE> detail, #/about sources and method.

import { COUNTRIES, INDICATORS, POP_TREND, POP_TREND_YEARS, SOURCE_NAME, RETRIEVED, countryByCode, formatValue, rankOf } from './data.js';
import { barChart, lineChart } from './charts.js';

const view = document.getElementById('view');
const PALETTE = ['#0e7c66', '#1d6fb8', '#c2540a', '#7a4fb0', '#b03a5b'];

function ind(key) { return INDICATORS.find((i) => i.key === key); }

function headlineCards() {
  const totalPop = COUNTRIES.reduce((s, c) => s + c.pop.v, 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + c.gdp.v, 0);
  const longest = COUNTRIES.slice().sort((a, b) => b.life.v - a.life.v)[0];
  const richest = COUNTRIES.slice().sort((a, b) => b.gdppc.v - a.gdppc.v)[0];
  const card = (big, label, sub) =>
    `<div class="kpi"><div class="kpi-big">${big}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div></div>`;
  return '<section class="kpi-row">' +
    card((totalPop / 1e9).toFixed(2) + ' bn', 'People in the 20 atlas countries', 'Population, 2024') +
    card('$' + (totalGdp / 1000).toFixed(1) + ' tn', 'Combined GDP of the 20', 'Current US$, 2024') +
    card(longest.life.v.toFixed(1) + ' yrs', 'Longest life expectancy', `${longest.name}, 2024`) +
    card('$' + richest.gdppc.v.toLocaleString('en-US'), 'Highest GDP per capita', `${richest.name}, 2024`) +
    '</section>';
}

function topBars(key, n) {
  const meta = ind(key);
  const rows = COUNTRIES.filter((c) => c[key]).slice().sort((a, b) => b[key].v - a[key].v).slice(0, n)
    .map((c, i) => ({ label: c.name, value: c[key].v, text: formatValue(meta, c[key]), color: PALETTE[i % PALETTE.length] }));
  return barChart(rows, { title: 'Top ' + n + ' by ' + meta.label });
}

function renderHome() {
  document.title = 'National Statistics Atlas — real country figures, sourced';
  view.innerHTML = `
    <section class="hero">
      <h1>A country in numbers, without the guesswork</h1>
      <p class="lede">Population, output, jobs, prices and lifespans for 20 countries — every figure a real
      published statistic, labelled with its source and the year it describes. Pick a country, compare the
      rankings, or watch 25 years of population change.</p>
      <div class="hero-actions">
        <a class="btn" href="#/rankings">Compare all 20 countries</a>
        <a class="btn btn-ghost" href="#/trends">See the trends</a>
      </div>
    </section>
    ${headlineCards()}
    <section class="panel">
      <h2>Largest economies, 2024</h2>
      <p class="panel-note">GDP in current US dollars. Source: ${SOURCE_NAME}.</p>
      ${topBars('gdp', 10)}
    </section>
    <section class="panel">
      <h2>Richest per person, 2024</h2>
      <p class="panel-note">GDP per capita in current US dollars. Source: ${SOURCE_NAME}.</p>
      ${topBars('gdppc', 10)}
    </section>
    <section class="panel">
      <h2>Country pages</h2>
      <div class="country-grid">
        ${COUNTRIES.map((c) => `<a class="country-card" href="#/country/${c.code}">
          <span class="country-name">${c.name}</span>
          <span class="country-meta">${c.region} · pop. ${formatValue(ind('pop'), c.pop)}</span>
        </a>`).join('')}
      </div>
    </section>`;
}

function renderRankings() {
  document.title = 'Rankings — National Statistics Atlas';
  const state = { sortKey: 'gdp', dir: -1, q: '', chartKey: 'gdppc' };
  view.innerHTML = `
    <section class="page-head">
      <h1>Rankings</h1>
      <p class="lede">All 20 countries, nine indicators. Click a column heading to sort by it;
      figures are for 2024 unless the cell's title says otherwise.</p>
      <label class="search-box">Search <input id="q" type="search" placeholder="Country or region…" autocomplete="off"></label>
    </section>
    <section class="panel">
      <div class="table-wrap"><table class="data-table" id="rank-table"></table></div>
      <p class="panel-note">Source: ${SOURCE_NAME}, retrieved ${RETRIEVED}. Unemployment is the ILO modelled estimate;
      literacy is the most recent published rate (year in the cell tooltip).</p>
    </section>
    <section class="panel">
      <h2>Chart any indicator</h2>
      <label class="picker">Indicator
        <select id="chart-pick">${INDICATORS.map((i) => `<option value="${i.key}">${i.label}</option>`).join('')}</select>
      </label>
      <div id="chart-slot"></div>
    </section>`;

  const table = document.getElementById('rank-table');
  function drawTable() {
    // dir -1 sorts largest first; countries missing the indicator sink to the end.
    const rows = COUNTRIES.filter((c) => (c.name + ' ' + c.region).toLowerCase().includes(state.q.toLowerCase()))
      .slice().sort((a, b) => {
      const av = a[state.sortKey], bv = b[state.sortKey];
      if (!av && !bv) return 0; if (!av) return 1; if (!bv) return -1;
      return state.dir < 0 ? bv.v - av.v : av.v - bv.v;
    });
    const head = '<tr><th class="left">Country</th>' + INDICATORS.map((i) =>
      `<th data-sort="${i.key}" class="${state.sortKey === i.key ? 'sorted' : ''}">${i.label}${state.sortKey === i.key ? (state.dir < 0 ? ' ↓' : ' ↑') : ''}</th>`).join('') + '</tr>';
    const body = rows.map((c) => '<tr><td class="left"><a href="#/country/' + c.code + '">' + c.name + '</a></td>' +
      INDICATORS.map((i) => `<td title="${c[i.key] ? i.label + ', ' + c[i.key].y : 'Not published'}">${formatValue(i, c[i.key])}</td>`).join('') + '</tr>').join('');
    table.innerHTML = head + (body || '<tr><td colspan="10">No country matches that search.</td></tr>');
    table.querySelectorAll('th[data-sort]').forEach((th) => th.addEventListener('click', () => {
      const k = th.getAttribute('data-sort');
      if (state.sortKey === k) state.dir *= -1; else { state.sortKey = k; state.dir = -1; }
      drawTable();
    }));
  }
  function drawChart() {
    const meta = ind(state.chartKey);
    const rows = COUNTRIES.filter((c) => c[state.chartKey]).slice().sort((a, b) => b[state.chartKey].v - a[state.chartKey].v).slice(0, 12)
      .map((c, i) => ({ label: c.name, value: Math.abs(c[state.chartKey].v), text: formatValue(meta, c[state.chartKey]), color: PALETTE[i % PALETTE.length] }));
    document.getElementById('chart-slot').innerHTML =
      `<h3 class="chart-title">Top 12 — ${meta.label}</h3>` + barChart(rows, { title: meta.label });
  }
  document.getElementById('q').addEventListener('input', (e) => { state.q = e.target.value; drawTable(); });
  const pick = document.getElementById('chart-pick');
  pick.value = state.chartKey;
  pick.addEventListener('change', () => { state.chartKey = pick.value; drawChart(); });
  drawTable(); drawChart();
}

function renderTrends() {
  document.title = 'Trends — National Statistics Atlas';
  const series = Object.entries(POP_TREND).map(([code, values], i) => ({
    name: countryByCode(code).name, color: PALETTE[i % PALETTE.length], values,
  }));
  const fastest = COUNTRIES.slice().sort((a, b) => b.growth.v - a.growth.v)[0];
  const shrinking = COUNTRIES.filter((c) => c.growth.v < 0).map((c) => c.name).join(', ');
  view.innerHTML = `
    <section class="page-head">
      <h1>Trends</h1>
      <p class="lede">A quarter-century of population change, and where growth stands today.</p>
    </section>
    <section class="panel">
      <h2>Population 2000–2024, five countries (millions)</h2>
      <p class="panel-note">India passed China in 2023 to become the most populous country in this atlas.
      Source: ${SOURCE_NAME} (SP.POP.TOTL).</p>
      ${lineChart(series, POP_TREND_YEARS, { title: 'Population trend 2000 to 2024' })}
    </section>
    <section class="panel">
      <h2>Growth today</h2>
      <p>Fastest-growing in 2024: <strong>${fastest.name}</strong> at ${fastest.growth.v.toFixed(2)}% a year.
      Already shrinking in 2024: <strong>${shrinking}</strong>. Canada's 2.98% and Australia's 1.98% are
      migration-led; Nigeria's 2.08% is the fastest natural growth in the atlas. Every rate is the World
      Bank's 2024 population growth figure (SP.POP.GROW).</p>
      ${topBars('growth', 10)}
    </section>`;
}

function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) { renderHome(); return; }
  document.title = c.name + ' — National Statistics Atlas';
  const rows = INDICATORS.map((i) => {
    const cell = c[i.key];
    const r = cell ? rankOf(i.key, c.code) : null;
    return `<tr><td class="left">${i.label}</td><td>${formatValue(i, cell)}</td>
      <td>${cell ? cell.y : '—'}</td><td>${r ? '#' + r + ' of ' + COUNTRIES.filter((x) => x[i.key]).length : '—'}</td></tr>`;
  }).join('');
  view.innerHTML = `
    <section class="page-head">
      <p class="crumb"><a href="#/rankings">← All countries</a></p>
      <h1>${c.name}</h1>
      <p class="lede">${c.region} · population ${formatValue(ind('pop'), c.pop)} (${c.pop.y}) ·
      GDP per capita ${formatValue(ind('gdppc'), c.gdppc)} (${c.gdppc.y})</p>
    </section>
    <section class="panel">
      <table class="data-table detail-table">
        <tr><th class="left">Indicator</th><th>Value</th><th>Year</th><th>Rank in atlas</th></tr>
        ${rows}
      </table>
      <p class="panel-note">Source: ${SOURCE_NAME}, retrieved ${RETRIEVED}. “n/a” means the World Bank
      publishes no recent figure for this indicator and country — we show the gap rather than fill it.</p>
    </section>
    <section class="panel">
      <h2>Compare ${c.name}</h2>
      <p>See ${c.name} against all 20 countries in the <a href="#/rankings">rankings table</a>,
      or read the <a href="#/about">sources and method</a> behind every figure.</p>
    </section>`;
}

function renderAbout() {
  document.title = 'Sources & method — National Statistics Atlas';
  view.innerHTML = `
    <section class="page-head"><h1>Sources &amp; method</h1></section>
    <section class="panel prose">
      <h2>Where the numbers come from</h2>
      <p>Every figure on this site is drawn from one public source: the <strong>${SOURCE_NAME}</strong>
      (data.worldbank.org), retrieved on ${RETRIEVED}. We publish no figure we could not point to in that
      dataset, and each value is labelled with the year it describes. Where the dataset has no recent figure —
      adult literacy for the United States, Japan, Germany and several others — the site shows “n/a”.</p>
      <h2>The indicators</h2>
      <p>Population (SP.POP.TOTL) counts all residents. GDP and GDP per capita (NY.GDP.MKTP.CD, NY.GDP.PCAP.CD)
      are in current US dollars, so exchange-rate moves show in them. Life expectancy (SP.DYN.LE00.IN) is years
      of life expected at birth. Unemployment (SL.UEM.TOTL.ZS) is the ILO modelled estimate, which is why it can
      differ from a country's headline national rate. Inflation (FP.CPI.TOTL.ZG) is annual consumer-price growth.
      Urban share (SP.URB.TOTL.IN.ZS), population growth (SP.POP.GROW) and adult literacy (SE.ADT.LITR.ZS, age 15+)
      complete the set.</p>
      <h2>Reading the site</h2>
      <p>Rankings rank only the 20 countries in this atlas, not the world. The trend chart plots the World Bank's
      annual population series for 2000–2024 in millions. Figures are rounded for display; rankings use the
      published values before rounding.</p>
    </section>`;
}

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-nav') === (parts[0] || 'home') ||
      (parts[0] === 'country' && a.getAttribute('data-nav') === 'rankings'));
  });
  if (parts[0] === 'rankings') renderRankings();
  else if (parts[0] === 'trends') renderTrends();
  else if (parts[0] === 'about') renderAbout();
  else if (parts[0] === 'country' && parts[1]) renderCountry(parts[1].toUpperCase());
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
