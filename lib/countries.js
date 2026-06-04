/**
 * Country registry — maps slug → module.
 * Add new countries here as modul/<slug>/ is created.
 */
const countries = {
  "korea-selatan": require("../modul/korea-selatan"),
  // future: "indonesia": require("../modul/indonesia"),
  // future: "jepang": require("../modul/jepang"),
};

function listCountries() {
  return Object.keys(countries);
}

function getCountry(slug) {
  const mod = countries[slug];
  if (!mod) {
    throw new Error(`Unknown country: '${slug}'. Available: ${listCountries().join(", ")}`);
  }
  return mod;
}

module.exports = { countries, listCountries, getCountry };
