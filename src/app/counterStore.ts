type Listener = (value: number) => void;

let value = 0;
const listeners: Listener[] = [];

export const counterStore = {
    getValue(): number {
        return value;
    },

    subscribe(listener: Listener): () => void {
        listeners.push(listener);
        listener(value);
        return () => {
            const idx = listeners.indexOf(listener);
            if (idx >= 0) listeners.splice(idx, 1);
        };
    },

    increment(delta: number = 1) {
        value += delta;
        for (const l of listeners) l(value);
    },
};