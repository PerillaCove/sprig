export const supply = 1;
export const shares = 100;
export const savings = supply / shares;

// One full turnover of the Sprig pays for each year's entire harvest.
export const years = [100, 1_000, 10_000].map((harvest, index) => {
  const price = supply / harvest;
  const power = savings / price;
  return { year: index + 1, harvest, price, power };
});

export type Harvest = (typeof years)[number];
