import { describe, it, expect } from "bun:test";
import { doObjectsCollide } from "../../src/utils/doObjectsCollide.ts";

describe("doObjectsCollide", () => {
  it("should return false when either object is null", () => {
    expect(doObjectsCollide(null, { top: 0, left: 0, width: 10, height: 10 })).toBe(false);
    expect(doObjectsCollide({ top: 0, left: 0, width: 10, height: 10 }, null)).toBe(false);
    expect(doObjectsCollide(null, null)).toBe(false);
  });

  it("should return true when objects overlap", () => {
    const a = { top: 0, left: 0, width: 100, height: 100 };
    const b = { top: 50, left: 50, width: 100, height: 100 };

    expect(doObjectsCollide(a, b)).toBe(true);
  });

  it("should return false when objects do not overlap", () => {
    const a = { top: 0, left: 0, width: 50, height: 50 };
    const b = { top: 100, left: 100, width: 50, height: 50 };

    expect(doObjectsCollide(a, b)).toBe(false);
  });

  it("should return true when objects touch at edges", () => {
    const a = { top: 0, left: 0, width: 50, height: 50 };
    const b = { top: 0, left: 50, width: 50, height: 50 };

    expect(doObjectsCollide(a, b)).toBe(true);
  });

  it("should return false when objects are within tolerance", () => {
    const a = { top: 0, left: 0, width: 50, height: 50 };
    const b = { top: 0, left: 49, width: 50, height: 50 };

    // With tolerance of 10, they should not collide because
    // only 1px overlaps which is less than tolerance
    expect(doObjectsCollide(a, b, 10)).toBe(false);
  });

  it("should handle objects with offsetWidth/offsetHeight", () => {
    const a = { top: 0, left: 0, offsetWidth: 100, offsetHeight: 100 };
    const b = { top: 50, left: 50, offsetWidth: 100, offsetHeight: 100 };

    expect(doObjectsCollide(a, b)).toBe(true);
  });

  it("should return true when one object contains the other", () => {
    const outer = { top: 0, left: 0, width: 200, height: 200 };
    const inner = { top: 50, left: 50, width: 50, height: 50 };

    expect(doObjectsCollide(outer, inner)).toBe(true);
    expect(doObjectsCollide(inner, outer)).toBe(true);
  });

  it("should handle zero-sized objects", () => {
    const a = { top: 50, left: 50, width: 0, height: 0 };
    const b = { top: 0, left: 0, width: 100, height: 100 };

    expect(doObjectsCollide(a, b)).toBe(true);
  });

  it("should handle negative tolerance", () => {
    const a = { top: 0, left: 0, width: 100, height: 100 };
    const b = { top: 50, left: 50, width: 100, height: 100 };

    // Negative tolerance means they must overlap more
    expect(doObjectsCollide(a, b, -10)).toBe(true);
  });
});
