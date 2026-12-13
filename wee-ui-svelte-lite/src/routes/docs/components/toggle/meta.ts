import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Toggle',
	slug: 'toggle',
	description:
		'A two-state pressable button and grouped toggle bar for toolbars and view switchers, built on Bits UI Toggle.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'toggle',
	source: 'src/lib/components/ui/Toggle.svelte',
	importName: 'Toggle',
	bitsUi: 'https://bits-ui.com/docs/components/toggle',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'pressed',
			type: 'boolean',
			default: 'false',
			description: 'Pressed state of the toggle. Bindable: use bind:pressed.'
		},
		{
			name: 'variant',
			type: "'default' | 'outline'",
			default: "'default'",
			description: 'Visual style: borderless toolbar toggle or bordered surface button.'
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'icon'",
			default: "'md'",
			description: "Button height and padding. Use 'icon' for square icon-only toggles."
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Prevents toggling and dims the button.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: "Accessible name required for icon-only toggles (size 'icon')."
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the button, merged with cn().'
		},
		{
			name: '...rest',
			type: 'HTMLButtonAttributes',
			description: 'Any other button attribute, such as id, name, or title.'
		}
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'Button label and icons.'
		}
	],
	events: [
		{
			name: 'onPressedChange',
			type: '(pressed: boolean) => void',
			description: 'Called when the pressed state changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'on' | 'off'",
			description: 'Set by Bits UI on Toggle and each ToggleGroup item.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present when the toggle, group, or item is disabled.'
		},
		{
			name: 'data-orientation',
			type: "'horizontal' | 'vertical'",
			description: 'Set by Bits UI on ToggleGroup root and items.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus to a Toggle or into and out of a ToggleGroup.' },
			{ keys: ['Space'], description: 'Toggles the pressed state of the focused button.' },
			{ keys: ['Enter'], description: 'Toggles the pressed state of the focused button.' },
			{ keys: ['→'], description: 'Moves focus to the next item inside a ToggleGroup.' },
			{ keys: ['←'], description: 'Moves focus to the previous item inside a ToggleGroup.' },
			{ keys: ['Home'], description: 'Moves focus to the first enabled item in a ToggleGroup.' },
			{ keys: ['End'], description: 'Moves focus to the last enabled item in a ToggleGroup.' }
		],
		aria: [
			'Toggle renders a native <button> with aria-pressed synced to its pressed state.',
			'ToggleGroup sets role="group" on the root; single groups give items role="radio" with aria-checked, while multiple groups keep button semantics with aria-pressed.',
			'Icon-only toggles and icon-only ToggleGroup items need an aria-label (or item.ariaLabel).'
		],
		focus:
			'A 2px primary focus ring appears on keyboard focus (focus-visible), and ToggleGroup uses roving tabindex across items.'
	},
	tokens: [
		'background',
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary'
	],
	related: ['button', 'switch', 'checkbox']
};
