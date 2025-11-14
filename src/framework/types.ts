export interface SchemaNode {
    type: string;
    key?: string;
    props?: Record<string, any>;
    children?: SchemaNode[];
}

export interface RenderContext {
    onCommand?: (command: string, payload?: any) => void;
}