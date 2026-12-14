import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Slider',
	slug: 'slider',
	description:
		'A single-value or multi-thumb range slider with step ticks and vertical orientation, built on Bits UI Slider.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'slider',
	source: 'src/lib/components/ui/Slider.svelte',
	importName: 'Slider',
	bitsUi: 'https://bits-ui.com/docs/components/slider',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'type',
			type: "'single' | 'multiple'",
			default: "'single'",
			description: 'Single thumb or multi-thumb range mode.'
		},
		{
			name: 'value',
			type: 'number | number[]',
			default: 'min / [min, max]',
			description:
				'Current value for single mode, or an array of thumb values for multiple mode. Bindable: use bind:value.'
		},
		{
			name: 'min',
			type: 'number',
			default: '0',
			description: 'Minimum selectable value.'
		},
		{
			name: 'max',
			type: 'number',
			default: '100',
			description: 'Maximum selectable value.'
		},
		{
			name: 'step',
			type: 'number',
			default: '1',
			description: 'Step increment for dragging and keyboard navigation.'
		},
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			default: "'horizontal'",
			description: 'Layout axis and arrow-key direction.'
		},
		{
			name: 'showTicks',
			type: 'boolean',
			default: 'false',
			description: 'Renders evenly spaced tick marks along the track for each step.'
		},
		{
			name: 'showValue',
			type: 'boolean',
			default: 'false',
			description: 'Displays the formatted current value or range in monospace tabular digits.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label rendered next to the slider and linked to its thumb(s).'
		},
		{
			name: 'formatValue',
			type: '(val: number) => string',
			description: 'Formats each numeric value shown when showValue is enabled.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Prevents interaction and dims the slider.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Root element id. A unique one is generated when left out.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name for the slider thumb(s) when no visible label is set.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'Id of an element describing the slider.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer wrapper, merged with cn().'
		}
	],
	events: [
		{
			name: 'onValueChange',
			type: '(value: number | number[]) => void',
			description: 'Called continuously as the slider value updates.'
		},
		{
			name: 'onValueCommit',
			type: '(value: number | number[]) => void',
			description: 'Called when dragging ends or a keyboard adjustment completes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-orientation',
			type: "'horizontal' | 'vertical'",
			description: 'Set by Bits UI on the root, range, thumbs and ticks.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on the root, range, thumbs and ticks when disabled.'
		},
		{
			name: 'data-active',
			type: "''",
			description: 'Present on the thumb currently being dragged.'
		},
		{
			name: 'data-value',
			type: 'number',
			description: 'Current numeric value on each thumb and tick.'
		},
		{
			name: 'data-bounded',
			type: "''",
			description: 'Present on ticks that lie within the active selection.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus into and out of the slider thumb(s).' },
			{ keys: ['→'], description: 'Increases the value by one step in horizontal mode.' },
			{ keys: ['←'], description: 'Decreases the value by one step in horizontal mode.' },
			{ keys: ['↑'], description: 'Increases the value by one step.' },
			{ keys: ['↓'], description: 'Decreases the value by one step.' },
			{ keys: ['Home'], description: 'Jumps the focused thumb to the minimum value.' },
			{ keys: ['End'], description: 'Jumps the focused thumb to the maximum value.' }
		],
		aria: [
			'Bits UI applies role="slider", aria-valuemin, aria-valuemax, aria-valuenow and aria-orientation to each thumb.',
			'When label is set, single-thumb sliders link with aria-labelledby and multi-thumb sliders label each thumb as minimum or maximum.',
			'Always provide either label or aria-label so screen readers announce what the slider controls.'
		],
		focus:
			'Each enabled thumb sits in the Tab order and displays a 2px primary ring on keyboard focus (focus-visible).'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'background'
	],
	related: ['input', 'select', 'switch']
};
