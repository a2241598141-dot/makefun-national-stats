// Canvas charts for NationLens: plain Canvas 2D, no library, drawn after
// each page renders. Every chart labels its values, so it reads without
// hovering, and every bar is drawn from the same numbers the table shows.

import { fmtAxis } from './format.js';

const BAR = '#0e7c7b';
const BAR_SOFT = '#7fb8b7';
const BAR_GOLD = '#c98a1b';
const INK = '#22303c';
const MUTED = '#5d6b76';

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 800;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = `${heightCss}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '13px system-ui, sans-serif';
  return { ctx, width };
}

// One horizontal bar per row, longest bar at the top. Rows are
// { label, value, color?, bold? }. Returns nothing; the chart is the canvas.
export function drawBarChart(canvas, rows, metricKey) {
  if (!canvas || rows.length === 0) return;
  const rowH = 30;
  const heightCss = rows.length * rowH + 14;
  const { ctx, width } = setupCanvas(canvas, heightCss);
  const max = Math.max(...rows.map((r) => r.value), 1);
  const labelW = Math.min(150, Math.max(...rows.map((r) => ctx.measureText(r.label).width)) + 8);
  const valueW = 78;
  const barX = labelW + 8;
  const barW = Math.max(40, width - barX - valueW - 8);
  ctx.clearRect(0, 0, width, heightCss);
  rows.forEach((row, i) => {
    const y = 8 + i * rowH;
    const barLen = Math.max(2, (row.value / max) * barW);
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = row.bold ? '600 13px system-ui, sans-serif' : '13px system-ui, sans-serif';
    ctx.fillText(row.label, labelW, y + 11);
    ctx.fillStyle = row.color || BAR;
    ctx.fillRect(barX, y, barLen, 20);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.fillText(fmtAxis(row.value, metricKey), barX + barLen + 6, y + 11);
  });
}

// Paired bars: for each metric, two bars side by side, one per country.
// Groups are { label, a, b } with a/b numbers; names label the legend.
export function drawCompareChart(canvas, groups, metricKey, nameA, nameB) {
  if (!canvas || groups.length === 0) return;
  const rowH = 44;
  const heightCss = groups.length * rowH + 30;
  const { ctx, width } = setupCanvas(canvas, heightCss);
  const max = Math.max(...groups.flatMap((g) => [g.a, g.b]), 1);
  const labelW = 132;
  const valueW = 66;
  const barX = labelW + 8;
  const barW = Math.max(40, width - barX - valueW - 8);
  ctx.clearRect(0, 0, width, heightCss);
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.fillStyle = BAR;
  ctx.fillRect(barX, 0, 14, 10);
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText(nameA, barX + 20, 8);
  const bX = barX + 20 + ctx.measureText(nameA).width + 24;
  ctx.fillStyle = BAR_GOLD;
  ctx.fillRect(bX, 0, 14, 10);
  ctx.fillStyle = INK;
  ctx.fillText(nameB, bX + 20, 8);
  groups.forEach((g, i) => {
    const y = 24 + i * rowH;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillText(g.label, labelW, y + 16);
    ctx.fillStyle = BAR;
    ctx.fillRect(barX, y, Math.max(2, (g.a / max) * barW), 14);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.fillText(fmtAxis(g.a, metricKey), barX + Math.max(2, (g.a / max) * barW) + 6, y + 7);
    ctx.fillStyle = BAR_GOLD;
    ctx.fillRect(barX, y + 18, Math.max(2, (g.b / max) * barW), 14);
    ctx.fillStyle = INK;
    ctx.fillText(fmtAxis(g.b, metricKey), barX + Math.max(2, (g.b / max) * barW) + 6, y + 25);
  });
}

export { BAR, BAR_SOFT, BAR_GOLD, MUTED };
