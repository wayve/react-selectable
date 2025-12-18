/**
 * Checks if a node or any of its ancestors matches a predicate function
 * @param node - The starting node to check
 * @param predicate - A function that returns true if the node matches
 * @returns Whether any node in the ancestor chain matches the predicate
 */
export function isNodeIn(
  node: Node | null,
  predicate: (node: Node) => boolean
): boolean {
  if (typeof predicate !== "function") {
    throw new Error("isNodeIn second parameter must be a function");
  }

  let currentNode: Node | null = node;
  while (currentNode) {
    if (predicate(currentNode)) {
      return true;
    }
    currentNode = currentNode.parentNode;
  }

  return false;
}

export default isNodeIn;
