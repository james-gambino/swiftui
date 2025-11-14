import type {CoreComponent} from "../framework/registry.ts";
import type {RenderContext, SchemaNode} from "../framework/types.ts";

export const Stack: CoreComponent = {
    kind: 'core',
    render(node: SchemaNode, _ctx: RenderContext): HTMLElement {
        const el = document.createElement('div');
        el.style.display = 'flex';
        el.style.flexDirection = node.props?.direction ?? 'column';
        el.style.gap = (node.props?.gap ?? 0) + 'px';
        if (node.props?.class) el.className = node.props.class;
        return el;
    },
};