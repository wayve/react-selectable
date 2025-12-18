import { getBoundsForNode, type NodeBounds } from "./getBoundsForNode";

export interface BoundsObject {
  top?: number;
  left?: number;
  width?: number;
  height?: number;
  offsetWidth?: number;
  offsetHeight?: number;
}

/**
 * Given offsets, widths, and heights of two objects, determine if they collide (overlap).
 */
function coordsCollide(
  aTop: number,
  aLeft: number,
  bTop: number,
  bLeft: number,
  aWidth: number,
  aHeight: number,
  bWidth: number,
  bHeight: number,
  tolerance: number
): boolean {
  const numericTolerance = Number(tolerance) || 0;

  return !(
    // 'a' bottom doesn't touch 'b' top
    (
      aTop + aHeight - numericTolerance < bTop ||
      // 'a' top doesn't touch 'b' bottom
      aTop + numericTolerance > bTop + bHeight ||
      // 'a' right doesn't touch 'b' left
      aLeft + aWidth - numericTolerance < bLeft ||
      // 'a' left doesn't touch 'b' right
      aLeft + numericTolerance > bLeft + bWidth
    )
  );
}

/**
 * Normalizes a bounds object to ensure all properties exist
 */
function normalizeBounds(obj: BoundsObject): NodeBounds {
  return {
    top: obj.top || 0,
    left: obj.left || 0,
    width: obj.width || obj.offsetWidth || 0,
    height: obj.height || obj.offsetHeight || 0,
  };
}

/**
 * Given two objects containing "top", "left", "width" and "height"
 * properties, determine if they collide.
 * @param a - First object (HTMLElement, SVGElement, or bounds object)
 * @param b - Second object (HTMLElement, SVGElement, or bounds object)
 * @param tolerance - Amount of forgiveness before registering a collision
 * @returns Whether the two objects collide
 */
export function doObjectsCollide(
  a: HTMLElement | SVGElement | BoundsObject | null,
  b: HTMLElement | SVGElement | BoundsObject | null,
  tolerance = 0
): boolean {
  if (!a || !b) {
    return false;
  }

  let aObj: NodeBounds;
  let bObj: NodeBounds;

  // Handle HTMLElement/SVGElement
  if (a instanceof HTMLElement || a instanceof SVGElement) {
    aObj = getBoundsForNode(a);
  } else {
    aObj = normalizeBounds(a);
  }

  if (b instanceof HTMLElement || b instanceof SVGElement) {
    bObj = getBoundsForNode(b);
  } else {
    bObj = normalizeBounds(b);
  }

  return coordsCollide(
    aObj.top,
    aObj.left,
    bObj.top,
    bObj.left,
    aObj.width,
    aObj.height,
    bObj.width,
    bObj.height,
    tolerance
  );
}

export default doObjectsCollide;
