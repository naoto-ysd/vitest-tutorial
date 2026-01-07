import { expect, test } from "vitest"
import { isZero } from "./is-zero"

test("if the function is passed 0, it should return true", () => {
  const result = isZero(0)
  expect(result).toBe(true)
});

test("if the function is passed 1, it should return false", () => {
  const result = isZero(1)
  expect(result).toBe(false)
});



