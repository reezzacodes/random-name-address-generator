#!/usr/bin/env node
/**
 * CLI entry — random data generator.
 *
 * Usage:
 *   node index.js                                  # 1 KR record, random gender
 *   node index.js --country korea-selatan --count 5
 *   node index.js --country korea-selatan --gender male
 *   node index.js --country korea-selatan --count 10 --output output/kr.json
 *   node index.js --list                           # list available countries
 */
const fs = require("fs");
const path = require("path");
const { generate } = require("./lib/generator");
const { listCountries } = require("./lib/countries");

function parseArgs(argv) {
  const opts = { country: "korea-selatan", count: 1, gender: "random", output: null, list: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--country" || a === "-c") opts.country = argv[++i];
    else if (a === "--count" || a === "-n") opts.count = parseInt(argv[++i], 10);
    else if (a === "--gender" || a === "-g") opts.gender = argv[++i];
    else if (a === "--output" || a === "-o") opts.output = argv[++i];
    else if (a === "--list" || a === "-l") opts.list = true;
    else if (a === "--help" || a === "-h") { printHelp(); process.exit(0); }
  }
  return opts;
}

function printHelp() {
  console.log(`
Random Name & Address Generator

Usage:
  node index.js [options]

Options:
  --country, -c <slug>    Country slug (default: korea-selatan)
  --count,   -n <num>     How many records to generate (default: 1)
  --gender,  -g <type>    'male' | 'female' | 'random' (default: random)
  --output,  -o <path>    Write to JSON file (default: print to stdout)
  --list,    -l           List available countries
  --help,    -h           Show this help
`);
}

function main() {
  const opts = parseArgs(process.argv);

  if (opts.list) {
    console.log("Available countries:");
    listCountries().forEach(c => console.log("  - " + c));
    return;
  }

  const records = generate({
    country: opts.country,
    count: opts.count,
    gender: opts.gender,
  });

  const json = JSON.stringify(records, null, 2);

  if (opts.output) {
    const outPath = path.resolve(opts.output);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, json, "utf8");
    console.log(`✅ ${records.length} record(s) written to ${outPath}`);
  } else {
    console.log(json);
  }
}

if (require.main === module) {
  try {
    main();
  } catch (e) {
    console.error("❌ Error:", e.message);
    process.exit(1);
  }
}

module.exports = { generate, listCountries };
