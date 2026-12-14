import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Toast',
	slug: 'toast',
	description:
		'Transient feedback notifications powered by a Svelte 5 runes store and Svelte transitions.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'toast',
	source: 'src/lib/components/ui/Toast.svelte',
	importName: 'Toast',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'position',
			type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
			default: "'bottom-right'",
			description:
				'Default corner or edge where toasts stack. Individual toasts can override this via options.position.'
		},
		{
			name: 'maxVisible',
			type: 'number',
			default: '5',
			description: 'Maximum number of visible toasts kept in each position stack.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes merged onto each toast stack container with cn().'
		}
	],
	dataAttributes: [
		{
			name: 'data-variant',
			type: "'default' | 'success' | 'error' | 'warning' | 'info' | 'loading'",
			description: 'Set on each toast item to reflect its visual status.'
		},
		{
			name: 'data-position',
			type: 'ToastPosition',
			description: 'Set on each stack container and toast item for its active position.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description:
					'Moves focus to an action or dismiss button inside a visible toast and pauses its timer.'
			},
			{
				keys: ['Enter'],
				description: 'Activates the focused action or dismiss button.'
			},
			{
				keys: ['Esc'],
				description: 'Dismisses the currently focused toast.'
			}
		],
		aria: [
			'Default, success, info, and loading toasts use role="status" and aria-live="polite".',
			'Error and warning toasts use role="alert" and aria-live="assertive".',
			'Each toast sets aria-atomic="true" and labels its close button "Dismiss notification".'
		],
		focus:
			'Toasts do not steal focus when shown. Hovering or focusing inside a toast pauses its auto-dismiss timer until the pointer leaves and focus exits.'
	},
	tokens: [
		'surface',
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
	related: ['alert', 'spinner', 'progress']
};
