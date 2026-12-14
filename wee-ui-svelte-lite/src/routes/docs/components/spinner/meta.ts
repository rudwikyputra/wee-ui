import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Spinner',
	slug: 'spinner',
	description:
		'An inline loading indicator with reduced-motion pulse fallback and accessible status text.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'spinner',
	source: 'src/lib/components/ui/Spinner.svelte',
	importName: 'Spinner',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			description: 'Ring dimensions: sm (16px), md (20px), or lg (32px).'
		},
		{
			name: 'label',
			type: 'string',
			default: "'Loading...'",
			description:
				'Status text read by screen readers, or shown beside the ring when showLabel is true.'
		},
		{
			name: 'showLabel',
			type: 'boolean',
			default: 'false',
			description: 'Renders the label visibly beside the spinner instead of visually hiding it.'
		},
		{
			name: 'class',
			type: 'string',
			description:
				'Extra classes on the outer status wrapper (such as text-primary), merged with cn().'
		},
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLSpanElement>',
			description: 'Any other attribute on the status wrapper, such as aria-hidden or id.'
		}
	],
	a11y: {
		aria: [
			'Renders a native wrapper with role="status" and aria-live="polite" so updates announce politely without interrupting.',
			'Includes a visually hidden label ("Loading..." by default) unless showLabel is true or a custom aria-label or aria-labelledby is passed.',
			'Pass aria-hidden="true" when placing a spinner beside visible loading text inside a button to avoid duplicate announcements.'
		],
		focus:
			'Spinner is not focusable. When prefers-reduced-motion is enabled, spinning stops and the ring falls back to a calm pulse.'
	},
	tokens: ['foreground', 'primary', 'primary-foreground', 'muted-foreground'],
	related: ['progress', 'skeleton', 'button']
};
