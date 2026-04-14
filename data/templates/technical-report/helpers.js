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
function isEven(n) {
  return n % 2 === 0;
}

function ne(a, b) {
  return a !== b;
}

function math(a, op, b) {
  a = parseFloat(a);
  b = parseFloat(b);
  if (op === '*') return a * b;
  if (op === '/') return a / b;
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  return 0;
}

function groupBy(arr, key) {
  if (!Array.isArray(arr)) return [];
  const groups = arr.reduce((acc, item) => {
    const groupVal = item[key];
    if (!acc[groupVal]) acc[groupVal] = [];
    acc[groupVal].push(item);
    return acc;
  }, {});
  return Object.keys(groups).map((k) => ({
    key: k,
    items: groups[k]
  }));
}
