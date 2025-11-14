import { defineComponent, h } from 'vue';
import PrimeButton from 'primevue/button';

export const PrimeVueButton = defineComponent({
    name: 'PrimeVueButton',
    props: {
        label: { type: String, required: true },
        severity: { type: String, required: false },
        icon: { type: String, required: false },
        outlined: { type: Boolean, default: false },
        command: { type: String, required: false },
        __ctx: { type: Object, required: false },
    },
    setup(props) {
        const onClick = () => {
            const ctx = props.__ctx as any;
            if (props.command && ctx?.onCommand) {
                ctx.onCommand(props.command, {
                    source: 'primevue',
                    label: props.label,
                });
            }
        };

        return () =>
            h(PrimeButton as any, {
                label: props.label,
                severity: props.severity,
                icon: props.icon,
                outlined: props.outlined,
                onClick,
            });
    },
});