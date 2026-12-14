import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Switch',
	slug: 'switch',
	description:
		'A tactile toggle switch with label and description support, built on Bits UI Switch.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'switch',
	source: 'src/lib/components/ui/Switch.svelte',
	importName: 'Switch',
	bitsUi: 'https://bits-ui.com/docs/components/switch',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'checked',
			type: 'boolean',
			default: 'false',
			description: 'Whether the switch is on. Bindable: use bind:checked.'
		},
		{
			name: 'size',
			type: "'sm' | 'md'",
			default: "'md'",
			description: 'Track and thumb size.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label linked to the switch with <label for>.'
		},
		{
			name: 'description',
			type: 'string',
			description: 'Supporting text under the label, linked via aria-describedby.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Prevents toggling and fades the switch and label.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name. Renders a hidden checkbox input for form submission when set.'
		},
		{
			name: 'value',
			type: 'string',
			default: "'on'",
			description: 'Form value submitted when checked.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Control id. A unique one is generated when you leave it out.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name when no visible label is rendered.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description:
				'Id of an external description element. Combined with description when both are set.'
		},
		{
			name: 'class',
			type: 'string',
			description:
				'Extra classes for the outer wrapper, or for the track when used without a label or description.'
		}
	],
	events: [
		{
			name: 'onCheckedChange',
			type: '(checked: boolean) => void',
			description: 'Called when the checked state changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'checked' | 'unchecked'",
			description: 'Set by Bits UI on both the track and the thumb.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on the track and thumb when disabled.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Space'], description: 'Toggles the switch state.' },
			{ keys: ['Enter'], description: 'Toggles the switch state.' },
			{ keys: ['Tab'], description: 'Moves focus to the next focusable element.' }
		],
		aria: [
			'Bits UI sets role="switch" and keeps aria-checked synced to the state.',
			'When label is set, a real <label for> is linked to the button so clicking the label toggles it.',
			'When description is set, aria-describedby points to the description text.',
			'Always pass either label or aria-label so the switch has an accessible name.'
		],
		focus: 'Shows a 2px focus ring with offset only on keyboard focus (focus-visible).'
	},
	tokens: ['primary', 'border', 'background', 'foreground', 'muted-foreground'],
	related: ['checkbox', 'toggle', 'radio-group']
};
