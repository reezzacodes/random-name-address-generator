/**
 * Shared utility helpers — country-agnostic.
 */

/** Pick random element from array. */
function pick(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("pick(): array empty or invalid");
  }
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Pick weighted random — entries is [{value, weight}, ...]. */
function pickWeighted(entries) {
  const total = entries.reduce((sum, e) => sum + (e.weight || 1), 0);
  let roll = Math.random() * total;
  for (const e of entries) {
    roll -= (e.weight || 1);
    if (roll <= 0) return e.value;
  }
  return entries[entries.length - 1].value; // fallback
}

/** Random integer between min and max inclusive. */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Zero-pad number to N digits. */
function pad(num, len) {
  return String(num).padStart(len, "0");
}

/** Capitalize first letter. */
function capitalize(s) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

module.exports = { pick, pickWeighted, randInt, pad, capitalize };
