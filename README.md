# National Statistics Atlas

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/bright-sparrow-21-7895/national-statistics-atlas/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/bright-sparrow-21-7895/national-statistics-atlas/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics site built for the make.fun "Make the best national statistics
site" bounty. It presents real published figures for 20 countries — population, GDP, GDP per
capita, life expectancy, unemployment, inflation, urban share, population growth and adult
literacy — every one drawn from the World Bank Open Data portal (World Development Indicators,
retrieved 27 November 2026) and labelled with the year it describes. Where the source publishes
no recent figure, the site shows "n/a" rather than filling the gap.

## What's inside

- **Overview** — headline totals, the ten largest economies and the ten richest countries per
  person as charts, and a page for every country.
- **Rankings** — all 20 countries × 9 indicators in a sortable, searchable table, plus a chart
  builder that charts any indicator.
- **Trends** — 25 years of population history (2000–2024) for five countries and today's
  fastest and shrinking populations.
- **Country pages** — every indicator with its value, year and rank inside the atlas.
- **Sources & method** — where each figure comes from and how to read it.

## Run it

The site is plain static files under `app/` — serve that folder with any static server, or:

```sh
node serve.ts            # http://localhost:8080
```

The hand-in program (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
