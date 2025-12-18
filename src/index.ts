// Components
export { SelectableGroup } from "./SelectableGroup";
export { createSelectable, type SelectableProps } from "./createSelectable";

// Hooks
export { useSelectable } from "./useSelectable";
export { useSelectableContext } from "./SelectableContext";

// Context (for advanced usage)
export { SelectableContext } from "./SelectableContext";

// Utils (for backwards compatibility and advanced usage)
export { isNodeIn } from "./utils/isNodeIn";
export { isNodeInRoot } from "./utils/nodeInRoot";
export { doObjectsCollide } from "./utils/doObjectsCollide";
export { getBoundsForNode } from "./utils/getBoundsForNode";
export { mergeRefs } from "./utils/mergeRefs";

// Types
export type {
  SelectableGroupProps,
  SelectableKey,
  SelectableContextValue,
  UseSelectableOptions,
  SelectableElement,
} from "./types";

export type { NodeBounds } from "./utils/getBoundsForNode";
export type { BoundsObject } from "./utils/doObjectsCollide";
