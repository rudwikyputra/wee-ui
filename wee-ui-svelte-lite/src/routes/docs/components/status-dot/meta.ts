import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'StatusDot',
	slug: 'status-dot',
	description:
		'A compact live, online, degraded or offline status indicator dot with optional pulse animation and label.',
	category: 'display',
	tier: 'lite',
	registryItem: 'status-dot',
	source: 'src/lib/components/ui/StatusDot.svelte',
	importName: 'StatusDot',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'variant',
			type: "'success' | 'warning' | 'danger' | 'info' | 'neutral'",
			default: "'neutral'",
			description:
				'Status color. Mint for success, amber for warning, coral for danger, sky for info, muted for neutral.'
		},
		{
			name: 'pulse',
			type: 'boolean',
			default: 'false',
			description: 'Adds a subtle ping animation around the dot for live or active states.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Optional text label displayed next to the dot.'
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			description: 'Controls the dot diameter and label text size.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLSpanElement>',
			description: 'Any other attribute on the root element, such as aria-label or title.'
		}
	],
	a11y: {
		aria: [
			'The dot itself is marked aria-hidden="true" so screen readers do not announce decorative shapes.',
			'Always provide a descriptive label or pass an aria-label via ...rest when rendering a standalone dot so status is not conveyed by color alone.'
		]
	},
	tokens: ['foreground', 'muted-foreground', 'pop-mint', 'pop-amber', 'pop-coral', 'pop-sky'],
	related: ['badge', 'alert', 'spinner']
};
