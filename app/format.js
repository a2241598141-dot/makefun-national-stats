// Number formatting for NationLens: one place where every figure is
// turned into readable text, so the table, the cards and the charts agree.

export function fmt(value, decimals = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtCompact(value) {
  if (value >= 1000) return `${fmt(value / 1000, 2)} trillion`;
  return `${fmt(value)} billion`;
}

export function fmtMetric(c, key) {
  if (key === 'pop') return `${fmt(c.pop, 1)} m`;
  if (key === 'gdp') return `$${fmt(c.gdp)} bn`;
  if (key === 'gdpPerCapita') return `$${fmt(c.gdpPerCapita)}`;
  if (key === 'life') return `${fmt(c.life, 1)} yrs`;
  if (key === 'unemp') return `${fmt(c.unemp, 1)}%`;
  if (key === 'density') return `${fmt(c.density)} /km²`;
  if (key === 'co2') return `${fmt(c.co2, 1)} t`;
  if (key === 'hdi') return fmt(c.hdi, 3);
  return String(c[key]);
}

export function fmtAxis(value, key) {
  if (key === 'gdp') return `$${fmt(value)}bn`;
  if (key === 'gdpPerCapita') return `$${fmt(value)}`;
  if (key === 'pop') return `${fmt(value, 0)}m`;
  if (key === 'life') return `${fmt(value, 0)}y`;
  if (key === 'unemp') return `${fmt(value, 0)}%`;
  if (key === 'density') return fmt(value);
  if (key === 'co2') return `${fmt(value, 1)}t`;
  if (key === 'hdi') return fmt(value, 2);
  return fmt(value);
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
