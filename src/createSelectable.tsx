import {
  forwardRef,
  useRef,
  type ComponentType,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type RefAttributes,
} from "react";
import { useSelectable } from "./useSelectable";
import { mergeRefs } from "./utils/mergeRefs";
import type { SelectableKey, SelectableElement } from "./types";

/**
 * Props added by createSelectable HOC
 */
export interface SelectableProps {
  /** Unique key to identify this selectable item */
  selectableKey: SelectableKey;
}

/**
 * Higher-Order Component that makes a component selectable within a SelectableGroup.
 * The wrapped component must accept a ref that provides access to its DOM element.
 * Works with both HTML and SVG elements.
 *
 * @param WrappedComponent - The component to make selectable
 * @returns A new component with selectableKey prop
 *
 * @example
 * ```tsx
 * // HTML element
 * const Album = forwardRef<HTMLDivElement, AlbumProps>(
 *   ({ title, selected }, ref) => (
 *     <div ref={ref} className={selected ? 'selected' : ''}>
 *       {title}
 *     </div>
 *   )
 * );
 * const SelectableAlbum = createSelectable(Album);
 *
 * // SVG element
 * const Circle = forwardRef<SVGCircleElement, CircleProps>(
 *   ({ cx, cy, r }, ref) => <circle ref={ref} cx={cx} cy={cy} r={r} />
 * );
 * const SelectableCircle = createSelectable(Circle);
 * ```
 */
export function createSelectable<
  P extends object,
  E extends SelectableElement = HTMLElement
>(
  WrappedComponent: ComponentType<P> | ForwardRefExoticComponent<P>
): ForwardRefExoticComponent<PropsWithoutRef<P & SelectableProps> & RefAttributes<E>> {
  const SelectableItem = forwardRef<E, P & SelectableProps>(
    ({ selectableKey, ...props }, forwardedRef) => {
      const internalRef = useRef<E>(null);

      useSelectable(internalRef, selectableKey);

      // Cast is needed because TypeScript doesn't know the relationship
      // between WrappedComponent's props and the spread props
      const Component = WrappedComponent as ComponentType<P>;

      return (
        <Component
          ref={mergeRefs(internalRef, forwardedRef)}
          {...(props as P)}
        />
      );
    }
  );

  const wrappedName =
    (WrappedComponent as ComponentType<P>).displayName ||
    (WrappedComponent as ComponentType<P>).name ||
    "Component";
  SelectableItem.displayName = `Selectable(${wrappedName})`;

  return SelectableItem;
}

export default createSelectable;
