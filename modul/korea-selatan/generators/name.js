/**
 * Korean name generator.
 * - Last name picked weighted by census frequency
 * - First name picked by gender (or random gender if not specified)
 * - Full name = last + first (Korean order)
 */
const path = require("path");
const { pick, pickWeighted } = require("../../../lib/utils");

const firstNamesData = require(path.join(__dirname, "../data/first-names.json"));
const lastNamesData  = require(path.join(__dirname, "../data/last-names.json"));

/**
 * Generate Korean name.
 * @param {Object} opts
 * @param {"male"|"female"|"random"} [opts.gender="random"]
 * @returns {Object}
 */
function generateName(opts = {}) {
  const gender = opts.gender === "male" || opts.gender === "female"
    ? opts.gender
    : (Math.random() < 0.5 ? "male" : "female");

  // Pick surname weighted
  const surnameEntries = lastNamesData.surnames.map(s => ({
    value: s,
    weight: s.weight,
  }));
  const lastName = pickWeighted(surnameEntries);

  // Pick first name uniform within gender pool
  const firstName = pick(firstNamesData[gender]);

  return {
    gender,
    firstName: {
      hangul: firstName.hangul,
      english: firstName.english,
    },
    lastName: {
      hangul: lastName.hangul,
      english: lastName.english,
    },
    fullName: {
      // Korean order: surname first
      hangul: lastName.hangul + firstName.hangul,
      english: lastName.english + " " + firstName.english,
    },
  };
}

module.exports = { generateName };
