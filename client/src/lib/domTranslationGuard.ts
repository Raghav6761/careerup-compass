/**
 * DOM guard for browser page-translation (Google Translate, Brave, Edge, etc.).
 *
 * Translators wrap and relocate text nodes (e.g. into <font> tags). React's
 * reconciler then calls removeChild / insertBefore against a DOM that no longer
 * matches its virtual tree, and the browser throws:
 *   "Failed to execute 'removeChild' on 'Node': The node to be removed is not a
 *    child of this node."
 * — which white-screens the app on the next re-render.
 *
 * This patches the two methods to no-op (instead of throwing) when the parent no
 * longer matches — exactly the case the translator creates. Normal React
 * operations (parent matches) call through untouched, so page translation keeps
 * working fully while the crash is prevented. The standard mitigation for this
 * long-standing React + browser-translation interaction.
 *
 * Call once, before React renders.
 */
let installed = false;

export function installDomTranslationGuard(): void {
  if (installed) return;
  if (typeof Node !== "function" || !Node.prototype) return;
  installed = true;

  const realRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      // Node was relocated by the translator — skip rather than throw.
      return child;
    }
    return realRemoveChild.call(this, child) as T;
  };

  const realInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    this: Node,
    newNode: T,
    referenceNode: Node | null,
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      // Reference node was relocated by the translator — skip rather than throw.
      return newNode;
    }
    return realInsertBefore.call(this, newNode, referenceNode) as T;
  };
}
