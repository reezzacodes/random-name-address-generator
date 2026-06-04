# Random Name & Address Generator

Modular random data generator (name, address, phone) per-country. Built in Node.js, zero dependencies.

Each country lives in its own module under `modul/<country-slug>/` with isolated data (JSON) and generators (JS). Adding a new country = drop a new folder + register in `lib/countries.js`. No core changes needed.

## Features

- 🇰🇷 **South Korea** module — first/last names (gender-tagged), addresses with realistic postal codes, mobile phone numbers
- 🌐 **Bilingual output** — Hangul + English (Revised Romanization 2000 standard)
- ⚖️ **Census-weighted surnames** — Kim ~21%, Lee ~15%, Park ~8% matches real distribution
- 📮 **Realistic postal codes** — prefix-accurate per district (Seoul Gangnam = 06xxx, Busan = 47-49xxx)
- 📱 **Valid phone format** — Korean mobile `010-XXXX-XXXX`, middle range 2000-9999 (legitimate allocation)
- 🎯 **Gender-aware** — Korean first names tagged male/female from KOSIS 2023 baby name stats
- 📦 **Zero dependencies** — pure Node.js, no `npm install` overhead
- 🔌 **Modular** — drop new countries as separate folders without touching core

## Quick Start

```bash
# Clone and run — no install needed
git clone https://github.com/reezzacodes/random-name-address-generator.git
cd random-name-address-generator

# Generate 1 random Korean record
node index.js

# Generate 10 records, write to file
node index.js --count 10 --output output/kr-batch.json

# Generate male only
node index.js --gender male

# List available countries
node index.js --list
```

## CLI Options

| Flag | Short | Default | Description |
|---|---|---|---|
| `--country` | `-c` | `korea-selatan` | Country slug |
| `--count` | `-n` | `1` | How many records to generate |
| `--gender` | `-g` | `random` | `male`, `female`, or `random` |
| `--output` | `-o` | — | Write JSON to file instead of stdout |
| `--list` | `-l` | — | List available countries |
| `--help` | `-h` | — | Show help |

## Output Schema

```json
{
  "gender": "male",
  "firstName": { "hangul": "지훈", "english": "Jihoon" },
  "lastName":  { "hangul": "김",   "english": "Kim" },
  "fullName":  { "hangul": "김지훈", "english": "Kim Jihoon" },
  "street":    { "hangul": "마포대로 366", "english": "Mapo-daero 366" },
  "city":      { "hangul": "고양시",       "english": "Goyang-si" },
  "state":     { "hangul": "경기도",       "english": "Gyeonggi-do" },
  "postalCode": "10323",
  "phone": "010-2409-0838",
  "phoneIntl": "+82 10-2409-0838",
  "countryCallingCode": "+82",
  "country": "South Korea",
  "countryCode": "KR"
}
```

## Programmatic Usage

```javascript
const { generate } = require("./lib/generator");

// Generate 5 female Korean records
const records = generate({
  country: "korea-selatan",
  count: 5,
  gender: "female",
});

console.log(records);
```

Or call the country module directly:

```javascript
const kr = require("./modul/korea-selatan");

const person = kr.generate({ gender: "male" });
console.log(person.fullName.english); // → "Park Donghyun"
console.log(person.phoneIntl);        // → "+82 10-2076-2107"
```

## Project Structure

```
random-name-address-generator/
├── index.js                      # CLI entry
├── package.json
├── README.md
├── LICENSE
├── .gitignore
├── lib/
│   ├── countries.js              # Country registry (slug → module)
│   ├── generator.js              # Orchestrator
│   └── utils.js                  # Shared helpers (pick, weighted, randInt, pad)
├── modul/
│   └── korea-selatan/
│       ├── index.js              # Module entry — exports generate()
│       ├── meta.json             # Country code, calling code, currency
│       ├── data/
│       │   ├── first-names.json  # 40 male + 40 female names (gender-tagged)
│       │   ├── last-names.json   # 30 surnames weighted by census
│       │   ├── cities.json       # 8 provinces, 50+ districts, postal prefixes
│       │   ├── streets.json      # 33 real street names
│       │   └── phone-prefixes.json
│       └── generators/
│           ├── name.js
│           ├── address.js
│           └── phone.js
└── output/                       # Generated files (gitignored except .gitkeep)
```

## Adding a New Country

1. Create `modul/<slug>/` directory matching the structure of `korea-selatan/`
2. Build data files in `modul/<slug>/data/` (names, cities, streets, phone prefixes)
3. Build generators in `modul/<slug>/generators/` exporting `generateName()`, `generateAddress()`, `generatePhone()`
4. Create `modul/<slug>/index.js` composing them into the standard output schema
5. Register the module in `lib/countries.js`:

```javascript
const countries = {
  "korea-selatan": require("../modul/korea-selatan"),
  "indonesia":     require("../modul/indonesia"),    // ← add here
};
```

## Data Sources & Realism Notes

- **Korean surnames** — Statistics Korea (KOSIS) census 2015, top 30 covering ~88% of population
- **Korean first names** — KOSIS 2023 most-registered baby names by year + gender
- **Hangul → English** — Revised Romanization of Korean (Ministry of Culture 2000)
- **Postal codes** — 5-digit format introduced August 2015. Prefix-accurate per district from Korea Post zone map
- **Phone numbers** — Mobile `010-XXXX-XXXX` per KCC numbering plan; middle 2000-9999 avoids unassigned 0xxx/1xxx ranges

## Use Cases

- 🧪 Test data for forms, APIs, databases
- 🎨 UI mockups with realistic placeholder data
- 📊 Load testing with bulk fake records
- 🌍 Localization testing (Hangul + English representation)

## License

MIT — see [LICENSE](./LICENSE)

## Author

Reezza ([@reezzacodes](https://github.com/reezzacodes))
