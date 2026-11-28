// NationLens data: 32 countries, one row each.
// Every figure is a rounded estimate for the year named beside it.
// Sources: World Bank World Development Indicators (2024), United Nations
// World Population Prospects (2024), UNDP Human Development Report (2023/24)
// and IMF World Economic Outlook (2024). Population is in millions, GDP is
// nominal GDP in billions of US dollars, life expectancy is in years,
// unemployment is a share of the labour force in percent, area is in square
// kilometres, CO2 is tonnes per person per year, and HDI is the Human
// Development Index on its 0 to 1 scale. GDP per person and population
// density are worked out from these two columns, never stored twice.

export const DATA_YEAR = 2024;
export const LIFE_YEAR = 2023;

export const METRICS = [
  { key: 'pop', label: 'Population', unit: 'million people', decimals: 1 },
  { key: 'gdp', label: 'GDP', unit: 'billion US dollars', decimals: 0 },
  { key: 'gdpPerCapita', label: 'GDP per person', unit: 'US dollars', decimals: 0 },
  { key: 'life', label: 'Life expectancy', unit: 'years', decimals: 1 },
  { key: 'unemp', label: 'Unemployment', unit: 'percent of labour force', decimals: 1 },
  { key: 'density', label: 'Population density', unit: 'people per sq km', decimals: 0 },
  { key: 'co2', label: 'CO2 emissions', unit: 'tonnes per person', decimals: 1 },
  { key: 'hdi', label: 'Human Development Index', unit: '0 to 1 scale', decimals: 3 },
];

export const REGIONS = ['Africa', 'Asia', 'Europe', 'North America', 'Oceania', 'South America'];

export const countries = [
  { slug: 'china', name: 'China', region: 'Asia', capital: 'Beijing', pop: 1408, gdp: 18747, life: 78.6, unemp: 5.1, area: 9596961, co2: 8.0, hdi: 0.788, note: 'The world’s second-largest economy and its largest exporter of manufactured goods.' },
  { slug: 'india', name: 'India', region: 'Asia', capital: 'New Delhi', pop: 1451, gdp: 3889, life: 67.7, unemp: 4.9, area: 3287263, co2: 2.0, hdi: 0.644, note: 'The world’s most populous country, and its fastest-growing large economy.' },
  { slug: 'united-states', name: 'United States', region: 'North America', capital: 'Washington, D.C.', pop: 340, gdp: 29185, life: 78.4, unemp: 4.0, area: 9833517, co2: 13.8, hdi: 0.927, note: 'The world’s largest economy, about a quarter of global GDP.' },
  { slug: 'indonesia', name: 'Indonesia', region: 'Asia', capital: 'Jakarta', pop: 283, gdp: 1402, life: 71.8, unemp: 4.9, area: 1904569, co2: 2.5, hdi: 0.713, note: 'The world’s largest island country, spread across more than 17,000 islands.' },
  { slug: 'pakistan', name: 'Pakistan', region: 'Asia', capital: 'Islamabad', pop: 252, gdp: 373, life: 66.1, unemp: 5.5, area: 881913, co2: 0.9, hdi: 0.544, note: 'The world’s fifth most populous country, with a very young population.' },
  { slug: 'nigeria', name: 'Nigeria', region: 'Africa', capital: 'Abuja', pop: 233, gdp: 187, life: 52.7, unemp: 4.3, area: 923768, co2: 0.6, hdi: 0.548, note: 'Africa’s most populous country and its largest oil producer.' },
  { slug: 'brazil', name: 'Brazil', region: 'South America', capital: 'Brasília', pop: 216, gdp: 2171, life: 75.9, unemp: 6.6, area: 8515767, co2: 2.2, hdi: 0.76, note: 'The largest country in South America, holding most of the Amazon rainforest.' },
  { slug: 'bangladesh', name: 'Bangladesh', region: 'Asia', capital: 'Dhaka', pop: 173, gdp: 451, life: 73.8, unemp: 4.5, area: 147570, co2: 0.6, hdi: 0.67, note: 'One of the world’s most densely settled countries, on a river delta.' },
  { slug: 'russia', name: 'Russia', region: 'Europe', capital: 'Moscow', pop: 144, gdp: 2171, life: 72.5, unemp: 2.5, area: 17098242, co2: 11.1, hdi: 0.821, note: 'The world’s largest country by land area, spanning eleven time zones.' },
  { slug: 'mexico', name: 'Mexico', region: 'North America', capital: 'Mexico City', pop: 130, gdp: 1849, life: 75.0, unemp: 2.7, area: 1964375, co2: 3.5, hdi: 0.789, note: 'The largest Spanish-speaking country, and the United States’ biggest trading partner.' },
  { slug: 'ethiopia', name: 'Ethiopia', region: 'Africa', capital: 'Addis Ababa', pop: 130, gdp: 205, life: 66.0, unemp: 3.5, area: 1104300, co2: 0.1, hdi: 0.492, note: 'Africa’s second most populous country, and one of its fastest-growing economies.' },
  { slug: 'japan', name: 'Japan', region: 'Asia', capital: 'Tokyo', pop: 124, gdp: 4026, life: 84.0, unemp: 2.5, area: 377975, co2: 8.4, hdi: 0.925, note: 'The world’s oldest large population, with the longest life expectancy of any big country.' },
  { slug: 'philippines', name: 'Philippines', region: 'Asia', capital: 'Manila', pop: 116, gdp: 461, life: 72.3, unemp: 3.8, area: 300000, co2: 1.3, hdi: 0.71, note: 'An archipelago of more than 7,600 islands in Southeast Asia.' },
  { slug: 'egypt', name: 'Egypt', region: 'Africa', capital: 'Cairo', pop: 113, gdp: 380, life: 69.7, unemp: 6.6, area: 1002450, co2: 2.2, hdi: 0.754, note: 'The most populous Arab country, home to the Nile delta and the Suez Canal.' },
  { slug: 'vietnam', name: 'Vietnam', region: 'Asia', capital: 'Hanoi', pop: 101, gdp: 476, life: 74.5, unemp: 2.2, area: 331212, co2: 2.6, hdi: 0.726, note: 'A fast-growing manufacturing economy on the South China Sea.' },
  { slug: 'dr-congo', name: 'DR Congo', region: 'Africa', capital: 'Kinshasa', pop: 105, gdp: 74, life: 61.5, unemp: 4.6, area: 2344858, co2: 0.1, hdi: 0.532, note: 'Africa’s second-largest country by area, rich in cobalt and copper.' },
  { slug: 'iran', name: 'Iran', region: 'Asia', capital: 'Tehran', pop: 89, gdp: 402, life: 74.7, unemp: 8.2, area: 1648195, co2: 7.9, hdi: 0.78, note: 'The world’s second-largest holder of natural gas reserves.' },
  { slug: 'turkiye', name: 'Türkiye', region: 'Asia', capital: 'Ankara', pop: 86, gdp: 1322, life: 77.2, unemp: 8.7, area: 783562, co2: 5.1, hdi: 0.855, note: 'A bridge between Europe and Asia, straddling the Bosphorus strait.' },
  { slug: 'germany', name: 'Germany', region: 'Europe', capital: 'Berlin', pop: 84, gdp: 4659, life: 81.7, unemp: 3.4, area: 357588, co2: 7.3, hdi: 0.95, note: 'Europe’s largest economy, led by cars, machinery and chemicals.' },
  { slug: 'thailand', name: 'Thailand', region: 'Asia', capital: 'Bangkok', pop: 72, gdp: 529, life: 76.4, unemp: 1.1, area: 513120, co2: 3.6, hdi: 0.803, note: 'Southeast Asia’s second-largest economy, and one of its most visited countries.' },
  { slug: 'united-kingdom', name: 'United Kingdom', region: 'Europe', capital: 'London', pop: 69, gdp: 3644, life: 81.0, unemp: 4.3, area: 242495, co2: 4.7, hdi: 0.946, note: 'The world’s sixth-largest economy, with London as a global finance centre.' },
  { slug: 'france', name: 'France', region: 'Europe', capital: 'Paris', pop: 68, gdp: 3174, life: 83.4, unemp: 7.4, area: 551695, co2: 4.3, hdi: 0.91, note: 'The world’s most visited country, and Europe’s second-largest economy.' },
  { slug: 'tanzania', name: 'Tanzania', region: 'Africa', capital: 'Dodoma', pop: 66, gdp: 79, life: 66.2, unemp: 2.6, area: 947303, co2: 0.2, hdi: 0.555, note: 'Home to Mount Kilimanjaro, Africa’s highest peak, and the Serengeti.' },
  { slug: 'south-africa', name: 'South Africa', region: 'Africa', capital: 'Pretoria', pop: 63, gdp: 400, life: 64.8, unemp: 32.9, area: 1221037, co2: 7.2, hdi: 0.717, note: 'Africa’s most industrialised economy, with the continent’s highest unemployment.' },
  { slug: 'kenya', name: 'Kenya', region: 'Africa', capital: 'Nairobi', pop: 56, gdp: 121, life: 62.9, unemp: 5.5, area: 580876, co2: 0.3, hdi: 0.601, note: 'East Africa’s largest economy, and a world leader in mobile money.' },
  { slug: 'canada', name: 'Canada', region: 'North America', capital: 'Ottawa', pop: 40, gdp: 2242, life: 82.6, unemp: 6.4, area: 9984670, co2: 14.9, hdi: 0.935, note: 'The world’s second-largest country by area, with the longest coastline.' },
  { slug: 'australia', name: 'Australia', region: 'Oceania', capital: 'Canberra', pop: 27, gdp: 1790, life: 83.3, unemp: 4.0, area: 7692024, co2: 14.5, hdi: 0.946, note: 'The world’s smallest continent and largest island, and a top iron-ore exporter.' },
  { slug: 'netherlands', name: 'Netherlands', region: 'Europe', capital: 'Amsterdam', pop: 18, gdp: 1120, life: 82.0, unemp: 3.7, area: 41543, co2: 7.7, hdi: 0.952, note: 'One of the world’s most densely settled countries, and its second-largest farm exporter.' },
  { slug: 'switzerland', name: 'Switzerland', region: 'Europe', capital: 'Bern', pop: 9, gdp: 936, life: 84.2, unemp: 3.0, area: 41285, co2: 4.0, hdi: 0.97, note: 'The highest GDP per person in this atlas, and the top-ranked country on the HDI.' },
  { slug: 'norway', name: 'Norway', region: 'Europe', capital: 'Oslo', pop: 5.6, gdp: 580, life: 83.2, unemp: 4.0, area: 385207, co2: 7.2, hdi: 0.966, note: 'A leading oil and gas exporter whose sovereign fund is the world’s largest.' },
  { slug: 'singapore', name: 'Singapore', region: 'Asia', capital: 'Singapore', pop: 6.0, gdp: 504, life: 84.0, unemp: 2.8, area: 734, co2: 7.8, hdi: 0.952, note: 'The most densely settled country in this atlas, and one of the world’s busiest ports.' },
  { slug: 'iceland', name: 'Iceland', region: 'Europe', capital: 'Reykjavík', pop: 0.39, gdp: 32, life: 83.3, unemp: 3.6, area: 103000, co2: 9.8, hdi: 0.959, note: 'The smallest country in this atlas, powered almost entirely by geothermal and hydro energy.' },
];

// Derived figures, worked out once here so every page agrees.
export function enrich(c) {
  return {
    ...c,
    gdpPerCapita: (c.gdp * 1000) / c.pop,
    density: (c.pop * 1000000) / c.area,
  };
}

export const all = countries.map(enrich);

export function bySlug(slug) {
  return all.find((c) => c.slug === slug);
}

export function metricValue(c, key) {
  return c[key];
}

export function atlasAverage(key) {
  if (key === 'gdpPerCapita') {
    const gdp = all.reduce((s, c) => s + c.gdp, 0);
    const pop = all.reduce((s, c) => s + c.pop, 0);
    return (gdp * 1000) / pop;
  }
  if (key === 'density') {
    const pop = all.reduce((s, c) => s + c.pop, 0);
    const area = all.reduce((s, c) => s + c.area, 0);
    return (pop * 1000000) / area;
  }
  return all.reduce((s, c) => s + c[key], 0) / all.length;
}

export function atlasTotal(key) {
  return all.reduce((s, c) => s + c[key], 0);
}

export function topBy(key, n) {
  return [...all].sort((a, b) => b[key] - a[key]).slice(0, n);
}

export function rankOf(country, key) {
  return [...all].sort((a, b) => b[key] - a[key]).findIndex((c) => c.slug === country.slug) + 1;
}
