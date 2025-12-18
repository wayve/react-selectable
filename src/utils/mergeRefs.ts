import type { Ref, MutableRefObject, RefCallback } from "react";

type PossibleRef<T> = Ref<T> | undefined;

/**
 * Sets a ref value, handling both callback refs and ref objects
 */
function setRef<T>(ref: PossibleRef<T>, value: T): void {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref !== null && ref !== undefined) {
    (ref as MutableRefObject<T>).current = value;
  }
}

/**
 * Merges multiple refs into a single ref callback.
 * Useful when you need to pass multiple refs to a single element.
 *
 * @param refs - The refs to merge
 * @returns A callback ref that updates all provided refs
 */
export function mergeRefs<T>(...refs: PossibleRef<T>[]): RefCallback<T> {
  return (value: T) => {
    refs.forEach((ref) => setRef(ref, value));
  };
}

export default mergeRefs;
