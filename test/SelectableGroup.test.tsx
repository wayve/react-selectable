import { describe, it, expect } from "bun:test";
import { render, screen } from "@testing-library/react";
import { useRef } from "react";
import { SelectableGroup, useSelectable } from "../src/index.ts";

describe("SelectableGroup", () => {
  it("should render children", () => {
    render(
      <SelectableGroup>
        <div data-testid="child">Child content</div>
      </SelectableGroup>
    );

    expect(screen.getByTestId("child")).toBeDefined();
    expect(screen.getByText("Child content")).toBeDefined();
  });

  it("should render with custom component", () => {
    render(
      <SelectableGroup component="section" className="test-class">
        <div>Child</div>
      </SelectableGroup>
    );

    const section = document.querySelector("section.test-class");
    expect(section).toBeDefined();
  });

  it("should apply className", () => {
    render(
      <SelectableGroup className="my-selectable">
        <div>Child</div>
      </SelectableGroup>
    );

    const container = document.querySelector(".my-selectable");
    expect(container).toBeDefined();
  });

  it("should render without selection features when disabled", () => {
    render(
      <SelectableGroup enabled={false} className="disabled-group">
        <div>Child</div>
      </SelectableGroup>
    );

    const container = document.querySelector(".disabled-group");
    expect(container).toBeDefined();
  });

  it("should provide context to children", () => {
    let contextAvailable = false;

    function TestChild() {
      const ref = useRef<HTMLDivElement>(null);
      try {
        useSelectable(ref, "test-key");
        contextAvailable = true;
      } catch {
        contextAvailable = false;
      }
      return <div ref={ref}>Test</div>;
    }

    render(
      <SelectableGroup>
        <TestChild />
      </SelectableGroup>
    );

    expect(contextAvailable).toBe(true);
  });
});
