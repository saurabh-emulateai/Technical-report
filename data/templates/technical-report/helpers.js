function toLowerCase(str) {
  return str ? str.toLowerCase() : '';
}

function toUpperCase(str) {
  return str ? str.toUpperCase() : '';
}

function slice(arr, start, end) {
  if (!Array.isArray(arr)) return [];
  return arr.slice(start, end);
}

function multiply(a, b) {
  return parseFloat(a) * parseFloat(b);
}

function divide(a, b) {
  return parseFloat(a) / parseFloat(b);
}

function subtract(a, b) {
  return parseFloat(a) - parseFloat(b);
}

function add(a, b) {
  return parseFloat(a) + parseFloat(b);
}

function eq(a, b) {
  return a === b;
}

function cos(angle) {
  return Math.cos(angle);
}

function sin(angle) {
  return Math.sin(angle);
}

function calculateX(score) {
  const angle = (180 - (1.8 * parseFloat(score))) * (Math.PI / 180);
  return 100 + (80 * Math.cos(angle));
}

function calculateY(score) {
  const angle = (180 - (1.8 * parseFloat(score))) * (Math.PI / 180);
  return 105 - (80 * Math.sin(angle));
}
