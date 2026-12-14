import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Stepper',
	slug: 'stepper',
	description: 'Step-by-step progress indicator for multi-stage flows, horizontal or vertical.',
	category: 'navigation',
	tier: 'lite',
	registryItem: 'stepper',
	source: 'src/lib/components/ui/Stepper.svelte',
	importName: 'Stepper',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'steps',
			type: 'StepperStep[]',
			required: true,
			description: 'The steps: { id?, title, description?, optional?, disabled? }.'
		},
		{
			name: 'currentStep',
			type: 'number',
			default: '0',
			description:
				'Zero-based index of the active step. Values past the last step mark every step completed. Bindable: use bind:currentStep.'
		},
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			default: "'horizontal'",
			description: 'Layout direction. Horizontal stacks vertically on small screens.'
		},
		{
			name: 'clickable',
			type: 'boolean',
			default: 'false',
			description: 'Renders enabled steps as buttons so users can jump between steps.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes on the outer nav element, merged with cn().'
		},
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLElement>',
			description: 'Extra attributes on the nav element, such as aria-label.'
		}
	],
	events: [
		{
			name: 'onStepClick',
			type: '(index: number, step: StepperStep) => void',
			description: 'Called when a clickable step is pressed.'
		}
	],
	dataAttributes: [
		{
			name: 'data-status',
			type: "'completed' | 'active' | 'upcoming'",
			description: 'On each step item.'
		},
		{
			name: 'data-orientation',
			type: "'horizontal' | 'vertical'",
			description: 'On the root nav element.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'On a disabled step item.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus to the next enabled step when clickable is true.'
			},
			{
				keys: ['Shift', 'Tab'],
				description: 'Moves focus to the previous enabled step.'
			},
			{
				keys: ['Enter'],
				description: 'Activates the focused step when clickable is true.'
			},
			{
				keys: ['Space'],
				description: 'Activates the focused step when clickable is true.'
			}
		],
		aria: [
			'Renders an ordered list (<ol>) inside <nav aria-label="Progress"> so screen readers announce the step count and position.',
			'Sets aria-current="step" on the active step item.',
			'Hides decorative checkmarks and connecting tracks with aria-hidden="true".'
		],
		focus:
			'Static steps stay out of the Tab order. When clickable is true, enabled steps render as native buttons with a visible focus ring.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'primary-foreground'
	],
	related: ['tabs', 'breadcrumb', 'accordion']
};
