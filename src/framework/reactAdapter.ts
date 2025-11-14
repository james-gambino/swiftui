import React from 'react';
import ReactDOM from 'react-dom/client';
import type { ReactComponentDescriptor } from './registry';
import type { SchemaNode, RenderContext } from './types';

export function renderReactComponent(
    def: ReactComponentDescriptor,
    node: SchemaNode,
    parent: HTMLElement,
    ctx: RenderContext
): HTMLElement {
    const container = document.createElement('div');
    parent.appendChild(container);

    const props = {
        ...(node.props || {}),
        __ctx: ctx,
    };

    const root = ReactDOM.createRoot(container);
    root.render(React.createElement(def.component, props));

    (container as any).__reactRoot = root;
    return container;
}