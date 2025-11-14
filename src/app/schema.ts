import type { SchemaNode } from '../framework/types';

export const schema: SchemaNode = {
    type: 'Stack',
    props: {
        gap: 16,
        class: 'p-4',
    },
    children: [
        {
            type: 'CounterLabel',
            props: {
                prefix: 'Кликов: ',
            },
        },
        {
            type: 'ShadcnButton',
            props: {
                label: 'React / shadcn-style',
                variant: 'outline',
                size: 'sm',
                command: 'react.shadcn.click',
            },
        },
        {
            type: 'PrimeVueButton',
            props: {
                label: 'PrimeVue button',
                severity: 'success',
                icon: 'pi pi-check',
                outlined: true,
                command: 'primevue.button.click',
            },
        },
    ],
};