const seq = (...fns) => (x) => {
  if (typeof x === 'function') return seq(...fns, x);
  return fns.reduceRight((value, fn) => fn(value), x);
};

module.exports = { seq };
