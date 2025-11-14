import type {CoreComponent} from "../framework/registry.ts";
import type {RenderContext, SchemaNode} from "../framework/types.ts";
import {counterStore} from "../app/counterStore.ts";

export const CounterLabel: CoreComponent = {
    kind: 'core',
    render(node: SchemaNode, _ctx: RenderContext): HTMLElement {
        const el = document.createElement('div');
        el.style.fontSize = '18px';
        el.style.fontWeight = '600';
        el.style.marginBottom = '8px';

        const prefix = node.props?.prefix ?? 'Clicks: ';

        counterStore.subscribe((value) => {
            el.textContent = `${prefix}${value}`;
        });

        return el;
    },
};