// Numeric labour rates only, shared by the home page and the commercial estimator.
export const serviceRates = [
  { n: "01", low: 10, high: 18 },
  { n: "02", low: 20, high: 35 },
  { n: "03", low: 85, high: 130 },
  { n: "04", low: 5, high: 12 },
  { n: "05", low: 8, high: 14 },
  { n: "06", low: 14, high: 26 },
  { n: "07", low: 5, high: 9 },
  { n: "08", low: 25, high: 40 },
  { n: "09", low: 20, high: 40 },
  { n: "10", low: 12, high: 22 },
];

export function serviceRate(n: string) {
  const rate = serviceRates.find((item) => item.n === n);
  if (!rate) throw new Error(`Unknown service rate: ${n}`);
  return rate;
}
