import { describe, it, expect } from "bun:test";
import { render } from "@testing-library/react";
import { useRef } from "react";
import { SelectableGroup, useSelectable, useSelectableContext } from "../src/index.ts";

describe("useSelectable", () => {
  it("should throw error when used outside SelectableGroup", () => {
    function InvalidComponent() {
      const ref = useRef<HTMLDivElement>(null);
      useSelectable(ref, "key");
      return <div ref={ref}>Test</div>;
    }

    expect(() => render(<InvalidComponent />)).toThrow(
      /useSelectableContext must be used within a SelectableGroup/
    );
  });

  it("should register element with SelectableGroup", () => {
    let registeredKey: string | number | null = null;

    function TestChild() {
      const ref = useRef<HTMLDivElement>(null);
      const context = useSelectableContext();

      // Spy on register
      const originalRegister = context.register;
      context.register = (key, node) => {
        registeredKey = key;
        originalRegister(key, node);
      };

      useSelectable(ref, "my-key");
      return <div ref={ref}>Test</div>;
    }

    render(
      <SelectableGroup>
        <TestChild />
      </SelectableGroup>
    );

    expect(String(registeredKey)).toBe("my-key");
  });

  it("should not register when disabled", () => {
    let registerCalled = false;

    function TestChild() {
      const ref = useRef<HTMLDivElement>(null);
      const context = useSelectableContext();

      const originalRegister = context.register;
      context.register = (key, node) => {
        registerCalled = true;
        originalRegister(key, node);
      };

      useSelectable(ref, "my-key", { disabled: true });
      return <div ref={ref}>Test</div>;
    }

    render(
      <SelectableGroup>
        <TestChild />
      </SelectableGroup>
    );

    expect(registerCalled).toBe(false);
  });

  it("should work with numeric keys", () => {
    let registeredKey: string | number | null = null;

    function TestChild() {
      const ref = useRef<HTMLDivElement>(null);
      const context = useSelectableContext();

      const originalRegister = context.register;
      context.register = (key, node) => {
        registeredKey = key;
        originalRegister(key, node);
      };

      useSelectable(ref, 42);
      return <div ref={ref}>Test</div>;
    }

    render(
      <SelectableGroup>
        <TestChild />
      </SelectableGroup>
    );

    expect(Number(registeredKey)).toBe(42);
  });
});
