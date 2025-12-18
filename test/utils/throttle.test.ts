import { describe, it, expect, beforeEach } from "bun:test";
import { throttle } from "../../src/utils/throttle.ts";

describe("throttle", () => {
  beforeEach(() => {
    // Reset any timers
  });

  it("should call the function immediately on first invocation", () => {
    let callCount = 0;
    const fn = () => {
      callCount++;
    };
    const throttled = throttle(fn, 100);

    throttled();
    expect(callCount).toBe(1);
  });

  it("should not call the function again within the wait period", () => {
    let callCount = 0;
    const fn = () => {
      callCount++;
    };
    const throttled = throttle(fn, 100);

    throttled();
    throttled();
    throttled();

    expect(callCount).toBe(1);
  });

  it("should call the function again after the wait period", async () => {
    let callCount = 0;
    const fn = () => {
      callCount++;
    };
    const throttled = throttle(fn, 50);

    throttled();
    expect(callCount).toBe(1);

    await new Promise((resolve) => setTimeout(resolve, 60));

    throttled();
    expect(callCount).toBe(2);
  });

  it("should pass arguments to the throttled function", () => {
    let lastArgs: unknown[] = [];
    const fn = (...args: unknown[]) => {
      lastArgs = args;
    };
    const throttled = throttle(fn, 100);

    throttled("a", "b", "c");
    expect(lastArgs).toEqual(["a", "b", "c"]);
  });

  it("should cancel pending invocations when cancel is called", async () => {
    let callCount = 0;
    const fn = () => {
      callCount++;
    };
    const throttled = throttle(fn, 50);

    throttled();
    expect(callCount).toBe(1);

    // This should schedule a trailing call
    throttled();
    throttled.cancel();

    await new Promise((resolve) => setTimeout(resolve, 60));

    // Should still be 1 because we cancelled
    expect(callCount).toBe(1);
  });

  it("should have a cancel method", () => {
    const fn = () => {};
    const throttled = throttle(fn, 100);

    expect(typeof throttled.cancel).toBe("function");
  });
});
