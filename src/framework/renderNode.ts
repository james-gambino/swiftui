import type { SchemaNode, RenderContext } from './types';
import {
    resolveComponent,
    type CoreComponent,
    type ReactComponentDescriptor,
    type VueComponentDescriptor,
} from './registry';
import { renderCoreComponent } from './coreAdapter';
import { renderReactComponent } from './reactAdapter';
import { renderVueComponent } from './vueAdapter';

export function renderNode(
    node: SchemaNode,
    parent: HTMLElement,
    ctx: RenderContext
): HTMLElement {
    const def = resolveComponent(node.type);

    if (!def) {
        const el = document.createElement(node.type || 'div');
        applyProps(el, node.props, ctx);
        parent.appendChild(el);
        node.children?.forEach(child => renderNode(child, el, ctx));
        return el;
    }

    switch (def.kind) {
        case 'core':
            return renderCoreComponent(def as CoreComponent, node, parent, ctx);
        case 'react':
            return renderReactComponent(
                def as ReactComponentDescriptor,
                node,
                parent,
                ctx
            );
        case 'vue':
            return renderVueComponent(
                def as VueComponentDescriptor,
                node,
                parent,
                ctx
            );
    }
}

function applyProps(el: HTMLElement, props: any = {}, ctx: RenderContext) {
    for (const [key, value] of Object.entries(props)) {
        if (key === 'class') {
            el.className = String(value);
        } else if (key === 'text') {
            el.textContent = String(value);
        } else if (key === 'command' && ctx.onCommand) {
            el.addEventListener('click', () => ctx.onCommand!(String(value), props));
        } else if (key.startsWith('on') && typeof value === 'function') {
            const eventName = key.slice(2).toLowerCase();
            el.addEventListener(eventName, value as any);
        } else {
            (el as any)[key] = value;
        }
    }
}