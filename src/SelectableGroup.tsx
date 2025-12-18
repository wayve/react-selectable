import {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
  type CSSProperties,
  createElement,
} from "react";
import cx from "classnames";
import { SelectableContext } from "./SelectableContext";
import {
  throttle,
  isNodeIn,
  isNodeInRoot,
  getBoundsForNode,
  doObjectsCollide,
  mergeRefs,
} from "./utils/index";
import type {
  SelectableGroupProps,
  SelectableGroupState,
  SelectableKey,
  SelectableElement,
  MouseDownData,
  Rect,
} from "./types";

type RegistryElement = SelectableElement;

const DEFAULT_THROTTLE_MS = 50;

/**
 * SelectableGroup provides a container that enables mouse-drag selection
 * of child components. Child components can register themselves as selectable
 * using the useSelectable hook or createSelectable HOC.
 */
export function SelectableGroup({
  children,
  onSelection,
  onEndSelection,
  onBeginSelection,
  onBeginDrag,
  onNonItemClick,
  component = "div",
  tolerance = 0,
  fixedPosition = false,
  preventDefault = true,
  enabled = true,
  className,
  selectingClassName,
  selectboxRef: externalSelectboxRef,
  selectboxClassName,
  selectboxStyle: externalSelectboxStyle,
}: SelectableGroupProps) {
  const containerRef = useRef<HTMLElement>(null);
  const selectboxRef = useRef<HTMLDivElement>(null);
  const registryRef = useRef<Map<SelectableKey, RegistryElement>>(new Map());
  const mouseDownDataRef = useRef<MouseDownData | null>(null);
  const rectRef = useRef<Rect>({ x: 0, y: 0 });

  const [state, setState] = useState<SelectableGroupState>({
    isBoxSelecting: false,
    boxWidth: 0,
    boxHeight: 0,
    boxLeft: 0,
    boxTop: 0,
  });

  // Registry functions for child components
  const register = useCallback((key: SelectableKey, node: RegistryElement) => {
    registryRef.current.set(key, node);
  }, []);

  const unregister = useCallback((key: SelectableKey) => {
    registryRef.current.delete(key);
  }, []);

  // Get initial coordinates for the container
  const getInitialCoordinates = useCallback((): Rect => {
    if (fixedPosition) {
      return { x: 0, y: 0 };
    }

    const container = containerRef.current;
    if (!container) {
      return { x: 0, y: 0 };
    }

    const elemRect = container.getBoundingClientRect();
    return {
      x: Math.round(elemRect.left),
      y: Math.round(elemRect.top),
    };
  }, [fixedPosition]);

  // Select elements that collide with the selection box
  const selectElements = useCallback(
    (e: MouseEvent, isEnd = false) => {
      const selectbox = selectboxRef.current;
      if (!selectbox) return;

      const currentItems: SelectableKey[] = [];

      registryRef.current.forEach((domNode, key) => {
        if (
          domNode &&
          doObjectsCollide(selectbox, domNode, tolerance) &&
          !currentItems.includes(key)
        ) {
          currentItems.push(key);
        }
      });

      if (isEnd) {
        onEndSelection?.(currentItems, e);
      } else {
        onSelection?.(currentItems, e);
      }
    },
    [tolerance, onSelection, onEndSelection]
  );

  // Create throttled version of selectElements
  const throttledSelectRef = useRef<
    ((e: MouseEvent) => void) & { cancel: () => void } | null
  >(null);

  useEffect(() => {
    throttledSelectRef.current = throttle(
      (e: MouseEvent) => selectElements(e, false),
      DEFAULT_THROTTLE_MS
    );

    return () => {
      throttledSelectRef.current?.cancel();
    };
  }, [selectElements]);

  // Handle mouse move during selection
  const openSelector = useCallback(
    (e: MouseEvent) => {
      const mouseDownData = mouseDownDataRef.current;
      const rect = rectRef.current;

      if (!mouseDownData) return;

      const w = Math.abs(mouseDownData.initialW - e.clientX + rect.x);
      const h = Math.abs(mouseDownData.initialH - e.clientY + rect.y);

      setState((prev) => {
        // Fire onBeginDrag on first move
        if (!prev.isBoxSelecting && onBeginDrag) {
          onBeginDrag(e);
        }

        return {
          isBoxSelecting: true,
          boxWidth: w,
          boxHeight: h,
          boxLeft: Math.min(e.clientX - rect.x, mouseDownData.initialW),
          boxTop: Math.min(e.clientY - rect.y, mouseDownData.initialH),
        };
      });

      throttledSelectRef.current?.(e);
    },
    [onBeginDrag]
  );

  // Handle mouse up
  const mouseUp = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();

      if (!mouseDownDataRef.current) return;

      // Mouse up when not box selecting is a heuristic for a "click"
      if (onNonItemClick && !state.isBoxSelecting) {
        const clickedOnItem = Array.from(registryRef.current.values()).some(
          (domNode) => isNodeInRoot(e.target as Node, domNode)
        );
        if (!clickedOnItem) {
          onNonItemClick(e);
        }
      }

      selectElements(e, true);

      mouseDownDataRef.current = null;
      setState({
        isBoxSelecting: false,
        boxWidth: 0,
        boxHeight: 0,
        boxLeft: 0,
        boxTop: 0,
      });

      window.removeEventListener("mousemove", openSelector);
      window.removeEventListener("mouseup", mouseUp);
    },
    [state.isBoxSelecting, onNonItemClick, selectElements, openSelector]
  );

  // Handle mouse down
  const mouseDown = useCallback(
    (e: MouseEvent) => {
      // Disable if target is controlled by react-dnd or has draggable attribute
      if (isNodeIn(e.target as Node, (node) => !!(node as HTMLElement).draggable)) {
        return;
      }
      if ((e.target as HTMLElement).getAttribute?.("data-draggable")) {
        return;
      }

      // Allow onBeginSelection to cancel selection
      if (onBeginSelection?.(e) === false) {
        return;
      }

      const container = containerRef.current;
      if (!container) return;

      window.addEventListener("mouseup", mouseUp);

      // Right clicks
      if (e.which === 3 || e.button === 2) return;

      // Check if click is within container bounds
      if (!isNodeInRoot(e.target as Node, container)) {
        const offsetData = getBoundsForNode(container);
        const rect = rectRef.current;
        const collides = doObjectsCollide(
          {
            top: offsetData.top,
            left: offsetData.left,
            width: offsetData.width,
            height: offsetData.height,
          },
          {
            top: e.clientY - rect.y,
            left: e.clientX - rect.x,
            width: 0,
            height: 0,
          }
        );
        if (!collides) return;
      }

      rectRef.current = getInitialCoordinates();
      const rect = rectRef.current;

      mouseDownDataRef.current = {
        boxLeft: e.clientX - rect.x,
        boxTop: e.clientY - rect.y,
        initialW: e.clientX - rect.x,
        initialH: e.clientY - rect.y,
      };

      if (preventDefault) {
        e.preventDefault();
      }

      window.addEventListener("mousemove", openSelector);
    },
    [onBeginSelection, preventDefault, getInitialCoordinates, openSelector, mouseUp]
  );

  // Set up mousedown listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled) return;

    container.addEventListener("mousedown", mouseDown);

    return () => {
      container.removeEventListener("mousedown", mouseDown);
    };
  }, [enabled, mouseDown]);

  // Update rect on mount and when fixedPosition changes
  useEffect(() => {
    rectRef.current = getInitialCoordinates();
  }, [getInitialCoordinates]);

  // Context value for children
  const contextValue = useMemo(
    () => ({ register, unregister }),
    [register, unregister]
  );

  // Render without selection if disabled
  if (!enabled) {
    return createElement(
      component,
      { className },
      <SelectableContext.Provider value={contextValue}>
        {children}
      </SelectableContext.Provider>
    );
  }

  // Selection box styles
  const boxStyle: CSSProperties = {
    left: state.boxLeft,
    top: state.boxTop,
    width: state.boxWidth,
    height: state.boxHeight,
    zIndex: 9000,
    position: fixedPosition ? "fixed" : "absolute",
    cursor: "default",
    pointerEvents: "none",
    ...externalSelectboxStyle,
  };

  const defaultSpanStyle: CSSProperties = {
    backgroundColor: "transparent",
    border: "1px dashed #999",
    width: "100%",
    height: "100%",
    float: "left",
  };

  const wrapperStyle: CSSProperties = {
    position: "relative",
    overflow: "visible",
  };

  return createElement(
    component,
    {
      ref: containerRef,
      className: cx(className, state.isBoxSelecting ? selectingClassName : null),
      style: wrapperStyle,
    },
    <SelectableContext.Provider value={contextValue}>
      {state.isBoxSelecting && (
        <div
          ref={mergeRefs(selectboxRef, externalSelectboxRef)}
          className={selectboxClassName}
          style={boxStyle}
        >
          <span style={defaultSpanStyle} />
        </div>
      )}
      {children}
    </SelectableContext.Provider>
  );
}

export default SelectableGroup;
