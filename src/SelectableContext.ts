import { createContext, useContext } from "react";
import type { SelectableContextValue } from "./types.ts";

/**
 * React Context for sharing selection registration between
 * SelectableGroup and selectable items
 */
export const SelectableContext = createContext<SelectableContextValue | null>(
  null
);

SelectableContext.displayName = "SelectableContext";

/**
 * Hook to access the selectable context.
 * Must be used within a SelectableGroup component.
 *
 * @throws Error if used outside of a SelectableGroup
 * @returns The selectable context value
 */
export function useSelectableContext(): SelectableContextValue {
  const context = useContext(SelectableContext);
  if (!context) {
    throw new Error(
      "useSelectableContext must be used within a SelectableGroup. " +
        "Make sure your component is wrapped in a <SelectableGroup> component."
    );
  }
  return context;
}
