// @vitest-environment node
import { expect, it } from "vitest";
import { years } from "./harvest";

it("values every harvest at one Sprig and every share at a hundredth of it", () => {
  expect(years.map(({ power }) => power)).toEqual([1, 10, 100]);
  for (const { harvest, price, power } of years) {
    expect(price * harvest).toBeCloseTo(1, 8);
    expect(price * power).toBeCloseTo(0.01, 8);
  }
});
