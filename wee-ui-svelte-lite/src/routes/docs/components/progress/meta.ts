import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Progress',
	slug: 'progress',
	description: 'A linear bar showing completion or ongoing activity, built on Bits UI Progress.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'progress',
	source: 'src/lib/components/ui/Progress.svelte',
	importName: 'Progress',
	bitsUi: 'https://bits-ui.com/docs/components/progress',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'value',
			type: 'number | null',
			default: '0',
			description: 'Current progress value. Pass null for an indeterminate bar.'
		},
		{
			name: 'max',
			type: 'number',
			default: '100',
			description: 'Maximum value representing completion.'
		},
		{
			name: 'indeterminate',
			type: 'boolean',
			default: 'false',
			description: 'Shows a sliding animation when the total duration or amount is unknown.'
		},
		{
			name: 'color',
			type: "'primary' | 'mint' | 'amber' | 'coral' | 'sky'",
			default: "'primary'",
			description: 'Fill color of the progress bar.'
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			description: 'Height of the track.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label shown above the track and linked with aria-labelledby.'
		},
		{
			name: 'showValue',
			type: 'boolean',
			default: 'false',
			description: 'Displays the rounded percentage above the track in tabular numerals.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name when no visible label is rendered.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer wrapper, merged with cn().'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'indeterminate' | 'loading' | 'loaded'",
			description: 'Set by Bits UI on the track based on value and max.'
		},
		{
			name: 'data-value',
			type: 'number | undefined',
			description: 'Current numeric value, omitted when indeterminate.'
		},
		{
			name: 'data-max',
			type: 'number',
			description: 'Maximum value of the progress bar.'
		},
		{
			name: 'data-indeterminate',
			type: '"" | undefined',
			description: 'Present on the track while the bar is indeterminate.'
		}
	],
	a11y: {
		aria: [
			'Renders Bits UI Progress.Root with role="progressbar", aria-valuemin="0" and aria-valuemax set to max.',
			'Sets aria-valuenow to the clamped value when determinate, and omits it when indeterminate.',
			'Always pass label (linked via aria-labelledby) or aria-label so screen readers announce what is progressing.'
		],
		focus:
			'Progress is not focusable. When prefers-reduced-motion is enabled, the sliding animation pauses on a static bar.'
	},
	tokens: [
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-mint',
		'pop-amber',
		'pop-coral',
		'pop-sky'
	],
	related: ['spinner', 'skeleton', 'alert']
};
