import { createVNode, render } from 'vue';
import type { VueComponentDescriptor } from './registry';
import type { SchemaNode, RenderContext } from './types';

export function renderVueComponent(
    def: VueComponentDescriptor,
    node: SchemaNode,
    parent: HTMLElement,
    ctx: RenderContext
): HTMLElement {
    const container = document.createElement('div');
    parent.appendChild(container);

    const vnode = createVNode(def.component, {
        ...(node.props || {}),
        __ctx: ctx,
    });

    render(vnode, container);

    (container as any).__vueUnmount = () => render(null, container);
    return container;
}