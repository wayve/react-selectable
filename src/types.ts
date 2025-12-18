import type { CSSProperties, ReactNode, Ref } from "react";

/**
 * Key type for identifying selectable items
 */
export type SelectableKey = string | number;

/**
 * Element type that can be registered as selectable (HTML or SVG elements)
 */
export type SelectableElement = HTMLElement | SVGElement;

/**
 * Context value provided by SelectableGroup to child components
 */
export interface SelectableContextValue {
  /** Register a selectable item with its DOM node */
  register: (key: SelectableKey, node: SelectableElement) => void;
  /** Unregister a selectable item */
  unregister: (key: SelectableKey) => void;
}

/**
 * Props for the SelectableGroup component
 */
export interface SelectableGroupProps {
  /** Child elements */
  children: ReactNode;

  /**
   * Callback fired during selection as items are selected/deselected
   * @param keys - Array of currently selected item keys
   * @param event - The mouse event that triggered the selection
   */
  onSelection?: (keys: SelectableKey[], event: MouseEvent) => void;

  /**
   * Callback fired when selection ends (mouse up)
   * @param keys - Array of selected item keys
   * @param event - The mouse event that ended the selection
   */
  onEndSelection?: (keys: SelectableKey[], event: MouseEvent) => void;

  /**
   * Callback fired when selection begins (mouse down)
   * Return `false` to prevent selection from starting
   * @param event - The mouse event that started the selection
   */
  onBeginSelection?: (event: MouseEvent) => boolean | void;

  /**
   * Callback fired when the selection box starts being dragged
   * @param event - The mouse event
   */
  onBeginDrag?: (event: MouseEvent) => void;

  /**
   * Callback fired when user clicks on empty space (not on a selectable item)
   * @param event - The mouse event
   */
  onNonItemClick?: (event: MouseEvent) => void;

  /**
   * The HTML element type to render as the container
   * @default "div"
   */
  component?: keyof JSX.IntrinsicElements;

  /**
   * Amount of overlap (in pixels) required before an item is considered selected
   * @default 0
   */
  tolerance?: number;

  /**
   * Whether to use fixed positioning for the selection box
   * Useful when the container uses fixed positioning
   * @default false
   */
  fixedPosition?: boolean;

  /**
   * Whether to call preventDefault on mousedown events
   * @default true
   */
  preventDefault?: boolean;

  /**
   * Whether selection is enabled
   * @default true
   */
  enabled?: boolean;

  /**
   * CSS class name for the container element
   */
  className?: string;

  /**
   * CSS class name added to container while selecting
   */
  selectingClassName?: string;

  /**
   * Ref to the selection box element (exposed for custom styling)
   */
  selectboxRef?: Ref<HTMLDivElement>;

  /**
   * CSS class name for the selection box
   */
  selectboxClassName?: string;

  /**
   * Custom styles for the selection box
   */
  selectboxStyle?: CSSProperties;
}

/**
 * Options for the useSelectable hook
 */
export interface UseSelectableOptions {
  /**
   * Whether this item should be excluded from selection
   * @default false
   */
  disabled?: boolean;
}

/**
 * Internal state for the SelectableGroup component
 */
export interface SelectableGroupState {
  isBoxSelecting: boolean;
  boxWidth: number;
  boxHeight: number;
  boxLeft: number;
  boxTop: number;
}

/**
 * Mouse position data tracked during selection
 */
export interface MouseDownData {
  boxLeft: number;
  boxTop: number;
  initialW: number;
  initialH: number;
}

/**
 * Coordinate rectangle
 */
export interface Rect {
  x: number;
  y: number;
}
