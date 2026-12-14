import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Alert',
	slug: 'alert',
	description:
		'A contextual banner for status updates, warnings and errors, with optional actions and dismissal.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'alert',
	source: 'src/lib/components/ui/Alert.svelte',
	importName: 'Alert',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'variant',
			type: "'info' | 'success' | 'warning' | 'danger'",
			default: "'info'",
			description:
				'Visual tone and live-region role. Sky for info, mint for success, amber for warning, coral for danger.'
		},
		{
			name: 'title',
			type: 'string',
			description: 'Optional heading shown above the message.'
		},
		{
			name: 'dismissible',
			type: 'boolean',
			default: 'false',
			description: 'Shows a close button in the top-right corner.'
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'true',
			description: 'Whether the alert is visible. Bindable: use bind:open.'
		},
		{
			name: 'onDismiss',
			type: '() => void',
			description: 'Called when the user clicks the dismiss button.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Any other attribute on the root element, such as role or id.'
		}
	],
	snippets: [
		{ name: 'children', type: 'Snippet', description: 'Message body.' },
		{ name: 'icon', type: 'Snippet', description: 'Replaces the default variant icon.' },
		{
			name: 'action',
			type: 'Snippet',
			description: 'Action buttons or links rendered below the message.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus to links, action buttons, or the dismiss button.'
			},
			{ keys: ['Enter'], description: 'Activates the dismiss button when focused.' },
			{ keys: ['Space'], description: 'Activates the dismiss button when focused.' }
		],
		aria: [
			'Uses role="status" for info and success variants, and role="alert" for warning and danger.',
			'Override the role through ...rest when appropriate, for example role="region" for static banners.',
			'Default and custom icons sit inside an aria-hidden wrapper, and the dismiss button is labelled "Dismiss alert".'
		],
		focus:
			'Alerts never steal focus when shown. When dismissible is true, the close button sits in natural tab order with a 2px keyboard focus ring.'
	},
	tokens: ['foreground', 'muted-foreground', 'pop-sky', 'pop-mint', 'pop-amber', 'pop-coral'],
	related: ['toast', 'badge', 'alert-dialog']
};
