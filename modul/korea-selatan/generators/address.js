/**
 * Korean address generator.
 * - Pick city (province + district)
 * - Pick street from pool
 * - House number 1-999
 * - Postal code = 5 digits, first 2 from district's postalPrefix, last 3 random
 */
const path = require("path");
const { pick, randInt, pad } = require("../../../lib/utils");

const citiesData = require(path.join(__dirname, "../data/cities.json"));
const streetsData = require(path.join(__dirname, "../data/streets.json"));

/**
 * Generate Korean address.
 * @returns {Object}
 */
function generateAddress() {
  // Pick state (province) uniform
  const cityGroup = pick(citiesData.cities);
  // Pick district within state
  const district = pick(cityGroup.districts);
  // Pick street
  const street = pick(streetsData.streetNames);
  // House number
  const houseNumber = randInt(1, 999);

  // Postal code: 2-digit prefix + 3-digit random
  const postalCode = district.postalPrefix + pad(randInt(0, 999), 3);

  return {
    street: {
      hangul: street.hangul + " " + houseNumber,
      english: street.english + " " + houseNumber,
    },
    city: {
      hangul: district.hangul,
      english: district.english,
    },
    state: {
      hangul: cityGroup.stateHangul,
      english: cityGroup.stateEnglish,
    },
    postalCode,
  };
}

module.exports = { generateAddress };
