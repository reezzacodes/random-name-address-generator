/**
 * Main generator orchestrator.
 * Given a country slug + options, returns N random records.
 */
const { getCountry } = require("./countries");

/**
 * Generate N records for given country.
 * @param {Object} opts
 * @param {string} opts.country — slug like "korea-selatan"
 * @param {number} [opts.count=1] — how many records
 * @param {"male"|"female"|"random"} [opts.gender] — passed to country module
 * @returns {Array<Object>}
 */
function generate(opts) {
  const { country, count = 1, gender } = opts;
  const mod = getCountry(country);
  const records = [];
  for (let i = 0; i < count; i++) {
    records.push(mod.generate({ gender }));
  }
  return records;
}

module.exports = { generate };
