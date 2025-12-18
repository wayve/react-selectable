import { describe, it, expect } from "bun:test";
import { render, screen } from "@testing-library/react";
import { forwardRef } from "react";
import { SelectableGroup, createSelectable } from "../src/index.ts";

describe("createSelectable", () => {
  it("should create a selectable component", () => {
    interface ItemProps {
      title: string;
    }

    const Item = forwardRef<HTMLDivElement, ItemProps>(({ title }, ref) => (
      <div ref={ref} data-testid="item">
        {title}
      </div>
    ));

    const SelectableItem = createSelectable(Item);

    render(
      <SelectableGroup>
        <SelectableItem selectableKey="key-1" title="Test Item" />
      </SelectableGroup>
    );

    expect(screen.getByTestId("item")).toBeDefined();
    expect(screen.getByText("Test Item")).toBeDefined();
  });

  it("should set displayName on wrapped component", () => {
    const MyComponent = forwardRef<HTMLDivElement>((_, ref) => <div ref={ref} />);
    MyComponent.displayName = "MyComponent";

    const SelectableMyComponent = createSelectable(MyComponent);

    expect(SelectableMyComponent.displayName).toBe("Selectable(MyComponent)");
  });

  it("should pass through all props except selectableKey", () => {
    interface ItemProps {
      title: string;
      count: number;
      active: boolean;
    }

    const Item = forwardRef<HTMLDivElement, ItemProps>(({ title, count, active }, ref) => (
      <div ref={ref} data-testid="item">
        {title} - {count} - {active ? "active" : "inactive"}
      </div>
    ));

    const SelectableItem = createSelectable(Item);

    render(
      <SelectableGroup>
        <SelectableItem selectableKey="key-1" title="Hello" count={5} active={true} />
      </SelectableGroup>
    );

    expect(screen.getByText("Hello - 5 - active")).toBeDefined();
  });

  it("should work with function components using forwardRef", () => {
    const FunctionalItem = forwardRef<HTMLDivElement, { label: string }>((props, ref) => (
      <div ref={ref}>{props.label}</div>
    ));

    const SelectableFunctionalItem = createSelectable(FunctionalItem);

    render(
      <SelectableGroup>
        <SelectableFunctionalItem selectableKey="func-key" label="Functional" />
      </SelectableGroup>
    );

    expect(screen.getByText("Functional")).toBeDefined();
  });

  it("should render multiple selectable items", () => {
    const Item = forwardRef<HTMLDivElement, { id: string }>(({ id }, ref) => (
      <div ref={ref} data-testid={`item-${id}`}>
        Item {id}
      </div>
    ));

    const SelectableItem = createSelectable(Item);

    render(
      <SelectableGroup>
        <SelectableItem selectableKey="1" id="1" />
        <SelectableItem selectableKey="2" id="2" />
        <SelectableItem selectableKey="3" id="3" />
      </SelectableGroup>
    );

    expect(screen.getByTestId("item-1")).toBeDefined();
    expect(screen.getByTestId("item-2")).toBeDefined();
    expect(screen.getByTestId("item-3")).toBeDefined();
  });
});
