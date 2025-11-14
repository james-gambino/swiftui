import { registerComponent } from '../framework/registry.ts';
import {Stack} from "../components/stack.ts";
import {ShadcnButtonReact} from "../components/ShadcnButtonReact.ts";
import {PrimeVueButton} from "../components/PrimeVueButton.ts";
import {CounterLabel} from "../components/CounterLabel.ts";

registerComponent('Stack', Stack);

registerComponent('ShadcnButton', {
    kind: 'react',
    component: ShadcnButtonReact,
});

registerComponent('PrimeVueButton', {
    kind: 'vue',
    component: PrimeVueButton,
});

registerComponent('CounterLabel', CounterLabel);