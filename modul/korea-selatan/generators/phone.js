/**
 * Korean phone number generator.
 * - Default mobile (010-XXXX-XXXX)
 * - Mobile middle range: 2000-9999 (avoid 0xxx/1xxx — uncommon in real allocations)
 * - International format: +82 10-XXXX-XXXX (drop leading 0)
 */
const path = require("path");
const { randInt, pad } = require("../../../lib/utils");

const phoneData = require(path.join(__dirname, "../data/phone-prefixes.json"));

/**
 * Generate Korean mobile phone.
 * @returns {Object} { phone, phoneIntl, countryCallingCode }
 */
function generatePhone() {
  const prefix = phoneData.mobile.prefix; // "010"
  const middle = randInt(2000, 9999);
  const last   = randInt(0, 9999);
  const middleStr = pad(middle, 4);
  const lastStr   = pad(last, 4);

  // Local format: 010-XXXX-XXXX
  const phone = `${prefix}-${middleStr}-${lastStr}`;
  // Intl format: +82 10-XXXX-XXXX (drop leading 0)
  const phoneIntl = `+82 ${prefix.slice(1)}-${middleStr}-${lastStr}`;

  return {
    phone,
    phoneIntl,
    countryCallingCode: "+82",
  };
}

module.exports = { generatePhone };
