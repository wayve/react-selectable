import { useEffect, type RefObject } from "react";
import { useSelectableContext } from "./SelectableContext";
import type { SelectableKey, SelectableElement, UseSelectableOptions } from "./types";

/**
 * Hook to make an element selectable within a SelectableGroup.
 * Works with both HTML and SVG elements.
 *
 * @param ref - Ref to the DOM element that should be selectable
 * @param selectableKey - Unique key to identify this selectable item
 * @param options - Optional configuration
 *
 * @example
 * ```tsx
 * // HTML element
 * function MyItem({ id }: { id: string }) {
 *   const ref = useRef<HTMLDivElement>(null);
 *   useSelectable(ref, id);
 *   return <div ref={ref}>Selectable content</div>;
 * }
 *
 * // SVG element
 * function MySVGItem({ id }: { id: string }) {
 *   const ref = useRef<SVGRectElement>(null);
 *   useSelectable(ref, id);
 *   return <rect ref={ref} x={0} y={0} width={100} height={50} />;
 * }
 * ```
 */
export function useSelectable<T extends SelectableElement>(
  ref: RefObject<T | null>,
  selectableKey: SelectableKey,
  options: UseSelectableOptions = {}
): void {
  const { register, unregister } = useSelectableContext();
  const { disabled = false } = options;

  useEffect(() => {
    const node = ref.current;
    if (!node || disabled) return;

    register(selectableKey, node);

    return () => {
      unregister(selectableKey);
    };
  }, [ref, selectableKey, register, unregister, disabled]);
}

export default useSelectable;
