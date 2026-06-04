/**
 * Korea Selatan (South Korea) random data generator module.
 * Composes name + address + phone into single output matching project schema.
 */
const path = require("path");
const { generateName } = require("./generators/name");
const { generateAddress } = require("./generators/address");
const { generatePhone } = require("./generators/phone");
const meta = require(path.join(__dirname, "meta.json"));

/**
 * Generate one full random Korean identity record.
 * @param {Object} [opts]
 * @param {"male"|"female"|"random"} [opts.gender]
 * @returns {Object}
 */
function generate(opts = {}) {
  const name = generateName({ gender: opts.gender });
  const address = generateAddress();
  const phone = generatePhone();

  return {
    gender: name.gender,
    firstName: name.firstName,
    lastName: name.lastName,
    fullName: name.fullName,
    street: address.street,
    city: address.city,
    state: address.state,
    postalCode: address.postalCode,
    phone: phone.phone,
    phoneIntl: phone.phoneIntl,
    countryCallingCode: phone.countryCallingCode,
    country: meta.countryName,
    countryCode: meta.countryCode,
  };
}

module.exports = {
  generate,
  meta,
};
