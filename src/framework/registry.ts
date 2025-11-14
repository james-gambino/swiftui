import type { SchemaNode, RenderContext } from './types';

export type FrameworkKind = 'core' | 'react' | 'vue';

export interface CoreComponent {
    kind: 'core';
    render: (node: SchemaNode, ctx: RenderContext) => HTMLElement;
}

export interface ReactComponentDescriptor {
    kind: 'react';
    component: any; // React.ComponentType<any>
}

export interface VueComponentDescriptor {
    kind: 'vue';
    component: any; // Vue-component
}

export type AnyComponent =
    | CoreComponent
    | ReactComponentDescriptor
    | VueComponentDescriptor;

const registry = new Map<string, AnyComponent>();

export function registerComponent(name: string, def: AnyComponent) {
    registry.set(name, def);
}

export function resolveComponent(name: string): AnyComponent | undefined {
    return registry.get(name);
}