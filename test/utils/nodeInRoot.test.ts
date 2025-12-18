import { describe, it, expect } from "bun:test";
import { isNodeInRoot } from "../../src/utils/nodeInRoot.ts";

describe("isNodeInRoot", () => {
  it("should return false if root is null", () => {
    const div = document.createElement("div");
    expect(isNodeInRoot(div, null)).toBe(false);
  });

  it("should return true if node is the root", () => {
    const div = document.createElement("div");
    expect(isNodeInRoot(div, div)).toBe(true);
  });

  it("should return true if node is a child of root", () => {
    const root = document.createElement("div");
    const child = document.createElement("span");
    root.appendChild(child);

    expect(isNodeInRoot(child, root)).toBe(true);
  });

  it("should return true if node is a deep descendant of root", () => {
    const root = document.createElement("div");
    const child = document.createElement("div");
    const grandchild = document.createElement("span");

    root.appendChild(child);
    child.appendChild(grandchild);

    expect(isNodeInRoot(grandchild, root)).toBe(true);
  });

  it("should return false if node is not in root", () => {
    const root = document.createElement("div");
    const other = document.createElement("div");

    expect(isNodeInRoot(other, root)).toBe(false);
  });

  it("should return false for null node", () => {
    const root = document.createElement("div");
    expect(isNodeInRoot(null, root)).toBe(false);
  });
});
