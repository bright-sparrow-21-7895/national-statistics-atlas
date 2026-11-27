// National Statistics Atlas — country dataset.
// Every figure below is a real published statistic from the World Bank Open Data
// portal (World Development Indicators), retrieved 27 November 2026. Each value
// carries the year it describes; nothing here is estimated or invented by us.
// Indicator codes: pop SP.POP.TOTL, gdp NY.GDP.MKTP.CD (current US$), gdppc
// NY.GDP.PCAP.CD, life SP.DYN.LE00.IN, unemp SL.UEM.TOTL.ZS (ILO modelled),
// infl FP.CPI.TOTL.ZG, urban SP.URB.TOTL.IN.ZS, lit SE.ADT.LITR.ZS (age 15+),
// growth SP.POP.GROW. gdp is stored in billions of US dollars.

export const SOURCE_NAME = 'World Bank Open Data — World Development Indicators';
export const SOURCE_URL_TEXT = 'data.worldbank.org';
export const RETRIEVED = '27 November 2026';

export const INDICATORS = [
  { key: 'pop',    label: 'Population',            unit: 'people',  digits: 0 },
  { key: 'gdp',    label: 'GDP (current US$)',     unit: 'US$ bn',  digits: 0 },
  { key: 'gdppc',  label: 'GDP per capita',        unit: 'US$',     digits: 0 },
  { key: 'life',   label: 'Life expectancy',       unit: 'years',   digits: 1 },
  { key: 'unemp',  label: 'Unemployment',          unit: '%',       digits: 1 },
  { key: 'infl',   label: 'Inflation (CPI)',       unit: '%',       digits: 1 },
  { key: 'urban',  label: 'Urban population',      unit: '%',       digits: 1 },
  { key: 'growth', label: 'Population growth',     unit: '% / yr',  digits: 2 },
  { key: 'lit',    label: 'Adult literacy',        unit: '%',       digits: 1 },
];

// v = value, y = year the figure describes. lit is null where the World Bank
// publishes no recent adult literacy rate for that country.
export const COUNTRIES = [
  { code: 'IND', name: 'India', region: 'South Asia', pop: { v: 1450935791, y: 2024 }, gdp: { v: 3760.8, y: 2024 }, gdppc: { v: 2592, y: 2024 }, life: { v: 72.2, y: 2024 }, unemp: { v: 4.2, y: 2024 }, infl: { v: 5.0, y: 2024 }, urban: { v: 35.4, y: 2024 }, growth: { v: 0.89, y: 2024 }, lit: { v: 78.2, y: 2024 } },
  { code: 'CHN', name: 'China', region: 'East Asia', pop: { v: 1408975000, y: 2024 }, gdp: { v: 18729.7, y: 2024 }, gdppc: { v: 13293, y: 2024 }, life: { v: 78.0, y: 2024 }, unemp: { v: 4.6, y: 2024 }, infl: { v: 0.2, y: 2024 }, urban: { v: 65.9, y: 2024 }, growth: { v: -0.12, y: 2024 }, lit: { v: 96.7, y: 2020 } },
  { code: 'USA', name: 'United States', region: 'North America', pop: { v: 340003797, y: 2024 }, gdp: { v: 29298.0, y: 2024 }, gdppc: { v: 86170, y: 2024 }, life: { v: 78.9, y: 2024 }, unemp: { v: 4.0, y: 2024 }, infl: { v: 2.9, y: 2024 }, urban: { v: 80.1, y: 2024 }, growth: { v: 0.96, y: 2024 }, lit: null },
  { code: 'IDN', name: 'Indonesia', region: 'South-East Asia', pop: { v: 283487931, y: 2024 }, gdp: { v: 1396.3, y: 2024 }, gdppc: { v: 4925, y: 2024 }, life: { v: 71.3, y: 2024 }, unemp: { v: 3.3, y: 2024 }, infl: { v: 2.2, y: 2024 }, urban: { v: 58.8, y: 2024 }, growth: { v: 0.81, y: 2024 }, lit: { v: 96.0, y: 2020 } },
  { code: 'NGA', name: 'Nigeria', region: 'Africa', pop: { v: 232679478, y: 2024 }, gdp: { v: 252.3, y: 2024 }, gdppc: { v: 1084, y: 2024 }, life: { v: 54.6, y: 2024 }, unemp: { v: 3.0, y: 2024 }, infl: { v: 33.2, y: 2024 }, urban: { v: 63.0, y: 2024 }, growth: { v: 2.08, y: 2024 }, lit: { v: 70.4, y: 2024 } },
  { code: 'BRA', name: 'Brazil', region: 'South America', pop: { v: 211998573, y: 2024 }, gdp: { v: 2185.8, y: 2024 }, gdppc: { v: 10311, y: 2024 }, life: { v: 76.0, y: 2024 }, unemp: { v: 6.8, y: 2024 }, infl: { v: 4.4, y: 2024 }, urban: { v: 87.9, y: 2024 }, growth: { v: 0.41, y: 2024 }, lit: { v: 94.7, y: 2024 } },
  { code: 'RUS', name: 'Russia', region: 'Europe & Central Asia', pop: { v: 143669648, y: 2024 }, gdp: { v: 2186.5, y: 2024 }, gdppc: { v: 14962, y: 2024 }, life: { v: 73.4, y: 2024 }, unemp: { v: 2.4, y: 2024 }, infl: { v: 8.4, y: 2024 }, urban: { v: 75.1, y: 2024 }, growth: { v: -0.11, y: 2024 }, lit: { v: 99.9, y: 2021 } },
  { code: 'MEX', name: 'Mexico', region: 'North America', pop: { v: 130861007, y: 2024 }, gdp: { v: 1830.5, y: 2024 }, gdppc: { v: 13988, y: 2024 }, life: { v: 75.3, y: 2024 }, unemp: { v: 2.7, y: 2024 }, infl: { v: 4.7, y: 2024 }, urban: { v: 79.8, y: 2024 }, growth: { v: 0.86, y: 2024 }, lit: { v: 95.6, y: 2024 } },
  { code: 'JPN', name: 'Japan', region: 'East Asia', pop: { v: 123975371, y: 2024 }, gdp: { v: 4190.0, y: 2024 }, gdppc: { v: 33797, y: 2024 }, life: { v: 84.0, y: 2024 }, unemp: { v: 2.5, y: 2024 }, infl: { v: 2.7, y: 2024 }, urban: { v: 92.2, y: 2024 }, growth: { v: -0.44, y: 2024 }, lit: null },
  { code: 'TUR', name: 'Türkiye', region: 'Europe & Central Asia', pop: { v: 85518661, y: 2024 }, gdp: { v: 1359.1, y: 2024 }, gdppc: { v: 15893, y: 2024 }, life: { v: 77.4, y: 2024 }, unemp: { v: 8.8, y: 2024 }, infl: { v: 58.5, y: 2024 }, urban: { v: 89.3, y: 2024 }, growth: { v: 0.23, y: 2024 }, lit: { v: 97.3, y: 2021 } },
  { code: 'DEU', name: 'Germany', region: 'Europe', pop: { v: 83516593, y: 2024 }, gdp: { v: 4685.6, y: 2024 }, gdppc: { v: 56104, y: 2024 }, life: { v: 80.8, y: 2024 }, unemp: { v: 3.4, y: 2024 }, infl: { v: 2.3, y: 2024 }, urban: { v: 82.0, y: 2024 }, growth: { v: 0.27, y: 2024 }, lit: null },
  { code: 'GBR', name: 'United Kingdom', region: 'Europe', pop: { v: 69281000, y: 2024 }, gdp: { v: 3695.5, y: 2024 }, gdppc: { v: 53341, y: 2024 }, life: { v: 81.4, y: 2024 }, unemp: { v: 4.4, y: 2024 }, infl: { v: 3.3, y: 2024 }, urban: { v: 83.2, y: 2024 }, growth: { v: 1.10, y: 2024 }, lit: null },
  { code: 'FRA', name: 'France', region: 'Europe', pop: { v: 68551653, y: 2024 }, gdp: { v: 3160.4, y: 2024 }, gdppc: { v: 46103, y: 2024 }, life: { v: 83.0, y: 2024 }, unemp: { v: 7.4, y: 2024 }, infl: { v: 2.0, y: 2024 }, urban: { v: 78.8, y: 2024 }, growth: { v: 0.26, y: 2024 }, lit: null },
  { code: 'ZAF', name: 'South Africa', region: 'Africa', pop: { v: 64007187, y: 2024 }, gdp: { v: 401.1, y: 2024 }, gdppc: { v: 6267, y: 2024 }, life: { v: 66.3, y: 2024 }, unemp: { v: 32.3, y: 2024 }, infl: { v: 4.4, y: 2024 }, urban: { v: 63.7, y: 2024 }, growth: { v: 1.25, y: 2024 }, lit: { v: 91.2, y: 2024 } },
  { code: 'ITA', name: 'Italy', region: 'Europe', pop: { v: 58952704, y: 2024 }, gdp: { v: 2383.4, y: 2024 }, gdppc: { v: 40430, y: 2024 }, life: { v: 84.0, y: 2024 }, unemp: { v: 6.5, y: 2024 }, infl: { v: 1.0, y: 2024 }, urban: { v: 69.6, y: 2024 }, growth: { v: -0.05, y: 2024 }, lit: { v: 99.3, y: 2019 } },
  { code: 'KOR', name: 'South Korea', region: 'East Asia', pop: { v: 51751065, y: 2024 }, gdp: { v: 1875.4, y: 2024 }, gdppc: { v: 36239, y: 2024 }, life: { v: 83.6, y: 2024 }, unemp: { v: 2.8, y: 2024 }, infl: { v: 2.3, y: 2024 }, urban: { v: 81.2, y: 2024 }, growth: { v: 0.07, y: 2024 }, lit: null },
  { code: 'ESP', name: 'Spain', region: 'Europe', pop: { v: 48848840, y: 2024 }, gdp: { v: 1725.7, y: 2024 }, gdppc: { v: 35327, y: 2024 }, life: { v: 83.9, y: 2024 }, unemp: { v: 11.4, y: 2024 }, infl: { v: 2.8, y: 2024 }, urban: { v: 80.3, y: 2024 }, growth: { v: 1.02, y: 2024 }, lit: { v: 99.7, y: 2021 } },
  { code: 'ARG', name: 'Argentina', region: 'South America', pop: { v: 45696159, y: 2024 }, gdp: { v: 638.4, y: 2024 }, gdppc: { v: 13970, y: 2024 }, life: { v: 77.5, y: 2024 }, unemp: { v: 7.2, y: 2024 }, infl: { v: 219.9, y: 2024 }, urban: { v: 92.3, y: 2024 }, growth: { v: 0.35, y: 2024 }, lit: { v: 99.1, y: 2020 } },
  { code: 'CAN', name: 'Canada', region: 'North America', pop: { v: 41262329, y: 2024 }, gdp: { v: 2270.1, y: 2024 }, gdppc: { v: 55016, y: 2024 }, life: { v: 82.1, y: 2024 }, unemp: { v: 6.4, y: 2024 }, infl: { v: 2.4, y: 2024 }, urban: { v: 82.7, y: 2024 }, growth: { v: 2.98, y: 2024 }, lit: null },
  { code: 'AUS', name: 'Australia', region: 'Oceania', pop: { v: 27194286, y: 2024 }, gdp: { v: 1757.0, y: 2024 }, gdppc: { v: 64610, y: 2024 }, life: { v: 83.1, y: 2024 }, unemp: { v: 3.9, y: 2024 }, infl: { v: 3.2, y: 2024 }, urban: { v: 87.6, y: 2024 }, growth: { v: 1.98, y: 2024 }, lit: null },
];

// Population in millions, 2000-2024, same source (SP.POP.TOTL).
export const POP_TREND_YEARS = [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const POP_TREND = {
  IND: [1057.9, 1077.9, 1097.6, 1116.8, 1136.0, 1154.7, 1172.9, 1190.7, 1207.9, 1225.5, 1243.5, 1261.2, 1278.7, 1295.8, 1312.3, 1328.0, 1343.9, 1359.7, 1374.7, 1389.0, 1402.6, 1414.2, 1425.4, 1438.1, 1450.9],
  CHN: [1262.6, 1271.9, 1280.4, 1288.4, 1296.1, 1303.7, 1311.0, 1317.9, 1324.7, 1331.3, 1337.7, 1345.0, 1354.2, 1363.2, 1371.9, 1379.9, 1387.8, 1396.2, 1402.8, 1407.7, 1411.1, 1412.4, 1412.2, 1410.7, 1409.0],
  USA: [282.2, 285.0, 287.6, 290.1, 292.8, 295.5, 298.4, 301.2, 304.1, 306.8, 309.4, 311.8, 314.3, 316.7, 319.3, 321.8, 324.4, 326.6, 328.5, 330.2, 331.6, 332.1, 334.0, 336.8, 340.0],
  JPN: [126.8, 127.1, 127.4, 127.7, 127.8, 127.8, 127.9, 128.0, 128.1, 128.0, 128.1, 127.8, 127.6, 127.4, 127.3, 127.1, 127.1, 127.0, 126.8, 126.6, 126.3, 125.7, 125.1, 124.5, 124.0],
  DEU: [82.2, 82.3, 82.5, 82.5, 82.5, 82.5, 82.4, 82.3, 82.1, 81.9, 81.8, 80.3, 80.4, 80.6, 81.0, 81.7, 82.3, 82.7, 82.9, 83.1, 83.2, 83.2, 83.2, 83.3, 83.5],
};

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function formatValue(ind, cell) {
  if (!cell) return 'n/a';
  const v = cell.v;
  if (ind.key === 'pop') {
    if (v >= 1e9) return (v / 1e9).toFixed(2) + ' bn';
    if (v >= 1e6) return (v / 1e6).toFixed(1) + ' m';
    return String(v);
  }
  if (ind.key === 'gdp') return '$' + v.toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' bn';
  if (ind.key === 'gdppc') return '$' + v.toLocaleString('en-US');
  return v.toFixed(ind.digits) + (ind.unit === '%' || ind.unit === '% / yr' ? '%' : ' ' + ind.unit);
}

export function rankOf(key, code) {
  const sorted = COUNTRIES.filter((c) => c[key]).slice().sort((a, b) => b[key].v - a[key].v);
  const i = sorted.findIndex((c) => c.code === code);
  return i < 0 ? null : i + 1;
}
