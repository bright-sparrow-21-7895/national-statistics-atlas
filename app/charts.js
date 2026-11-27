// National Statistics Atlas — hand-drawn SVG charts (no library).
// barChart: horizontal bars for a ranking. lineChart: multi-series trend.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

export function barChart(rows, opts) {
  // rows: [{label, value, text, color}] already sorted as they should appear.
  const w = opts.width || 720;
  const rowH = 30;
  const labelW = 118;
  const valueW = 96;
  const h = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value), 0) || 1;
  const barMax = w - labelW - valueW;
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.title || 'Bar chart')}">`;
  rows.forEach((r, i) => {
    const y = i * rowH + 4;
    const bw = Math.max(2, (r.value / max) * barMax);
    out += `<text x="${labelW - 8}" y="${y + 15}" class="chart-label" text-anchor="end">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y + 3}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${r.color || '#0e7c66'}"></rect>`;
    out += `<text x="${labelW + bw + 8}" y="${y + 15}" class="chart-value">${esc(r.text)}</text>`;
  });
  out += '</svg>';
  return out;
}

export function lineChart(series, years, opts) {
  // series: [{name, color, values[]}] aligned with years[].
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 46, padR = 14, padT = 14, padB = 28;
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all), max = Math.max(...all);
  const span = (max - min) || 1;
  min -= span * 0.06; max += span * 0.06;
  const x = (i) => padL + (i / (years.length - 1)) * (w - padL - padR);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.title || 'Line chart')}">`;
  // gridlines: 4 horizontal
  for (let g = 0; g <= 4; g++) {
    const gv = min + ((max - min) * g) / 4;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="chart-grid"></line>`;
    out += `<text x="${padL - 6}" y="${gy + 4}" class="chart-axis" text-anchor="end">${gv.toFixed(0)}</text>`;
  }
  // x labels every 6 years
  years.forEach((yr, i) => {
    if (i % 6 === 0 || i === years.length - 1) {
      out += `<text x="${x(i)}" y="${h - 8}" class="chart-axis" text-anchor="middle">${yr}</text>`;
    }
  });
  for (const s of series) {
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    out += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round"></polyline>`;
    const lv = s.values[s.values.length - 1];
    out += `<circle cx="${x(s.values.length - 1)}" cy="${y(lv)}" r="3.4" fill="${s.color}"></circle>`;
  }
  out += '</svg>';
  // legend under the chart
  out += '<div class="chart-legend">' + series.map((s) =>
    `<span class="legend-item"><span class="legend-swatch" style="background:${s.color}"></span>${esc(s.name)} — ${s.values[s.values.length - 1].toFixed(0)}m in ${years[years.length - 1]}</span>`
  ).join('') + '</div>';
  return out;
}
