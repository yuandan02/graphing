import fs from "node:fs";

const source = new URL("./public/data/catalog.json", import.meta.url);
const output = new URL("./catalog-data.js", import.meta.url);
const catalog = JSON.parse(fs.readFileSync(source, "utf8"));
fs.writeFileSync(output, `window.__YD_CATALOG__=${JSON.stringify(catalog)};\n`);
console.log(`catalog-data.js: ${catalog.indicator_count} indicators, ${catalog.chart_count} charts`);
