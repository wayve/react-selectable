import { isNodeIn } from "./isNodeIn";

/**
 * Checks if a node is contained within a root element
 * @param node - The node to check
 * @param root - The root element to check against
 * @returns Whether the node is inside the root element
 */
export function isNodeInRoot(node: Node | null, root: Node | null): boolean {
  if (!root) return false;
  return isNodeIn(node, (currentNode) => currentNode === root);
}

export default isNodeInRoot;
