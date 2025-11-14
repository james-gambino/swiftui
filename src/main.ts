import './style.css';

import { renderNode } from './framework/renderNode';
import { schema } from './app/schema';
import './app/registerComponents';
import { counterStore } from './app/counterStore';

const root = document.getElementById('app');
if (!root) {
    throw new Error('Root element #app not found');
}

const ctx = {
    onCommand: (cmd: string, payload?: any) => {
        console.log('[COMMAND]', cmd, payload);

        if (
            cmd === 'react.shadcn.click' ||
            cmd === 'primevue.button.click'
        ) {
            counterStore.increment(1);
        }
    },
};

renderNode(schema, root as HTMLElement, ctx);

