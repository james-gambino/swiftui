import type { CoreComponent } from './registry';
import type { SchemaNode, RenderContext } from './types';
import { renderNode } from './renderNode';

export function renderCoreComponent(
    def: CoreComponent,
    node: SchemaNode,
    parent: HTMLElement,
    ctx: RenderContext
): HTMLElement {
    const el = def.render(node, ctx);
    parent.appendChild(el);
    node.children?.forEach(child => renderNode(child, el, ctx));
    return el;
}