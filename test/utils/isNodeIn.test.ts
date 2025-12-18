import { describe, it, expect } from "bun:test";
import { isNodeIn } from "../../src/utils/isNodeIn.ts";

describe("isNodeIn", () => {
  it("should throw error if predicate is not a function", () => {
    const div = document.createElement("div");
    expect(() => isNodeIn(div, "not a function" as unknown as (node: Node) => boolean)).toThrow(
      "isNodeIn second parameter must be a function"
    );
  });

  it("should return true if node matches predicate", () => {
    const div = document.createElement("div");
    div.id = "test";

    const result = isNodeIn(div, (node) => (node as HTMLElement).id === "test");
    expect(result).toBe(true);
  });

  it("should return true if parent matches predicate", () => {
    const parent = document.createElement("div");
    parent.id = "parent";
    const child = document.createElement("span");
    parent.appendChild(child);

    const result = isNodeIn(child, (node) => (node as HTMLElement).id === "parent");
    expect(result).toBe(true);
  });

  it("should return false if no node in chain matches predicate", () => {
    const div = document.createElement("div");

    const result = isNodeIn(div, (node) => (node as HTMLElement).id === "nonexistent");
    expect(result).toBe(false);
  });

  it("should return false for null node", () => {
    const result = isNodeIn(null, () => true);
    expect(result).toBe(false);
  });

  it("should traverse up the DOM tree", () => {
    const grandparent = document.createElement("div");
    grandparent.id = "grandparent";
    const parent = document.createElement("div");
    const child = document.createElement("div");

    grandparent.appendChild(parent);
    parent.appendChild(child);

    const result = isNodeIn(child, (node) => (node as HTMLElement).id === "grandparent");
    expect(result).toBe(true);
  });
});
