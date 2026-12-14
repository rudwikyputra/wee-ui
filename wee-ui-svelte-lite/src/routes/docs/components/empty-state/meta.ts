import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'EmptyState',
	slug: 'empty-state',
	description:
		'A centered placeholder for empty views, filtered lists, and zero-data tables, with an icon badge and optional actions.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'empty-state',
	source: 'src/lib/components/ui/EmptyState.svelte',
	importName: 'EmptyState',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'title',
			type: 'string',
			required: true,
			description: 'Primary message explaining what is empty or missing.'
		},
		{
			name: 'description',
			type: 'string',
			description: 'Optional supporting copy shown below the title.'
		},
		{
			name: 'compact',
			type: 'boolean',
			default: 'false',
			description: 'Tighter padding, icon badge, and type scale for cards and table rows.'
		},
		{
			name: 'bordered',
			type: 'boolean',
			default: 'true',
			description:
				'Draws a dashed hairline border and subtle tinted surface. Set to false inside a Card or Table.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root container, merged with cn().'
		},
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Any other attribute on the root element, such as role, aria-live, or id.'
		}
	],
	snippets: [
		{
			name: 'icon',
			type: 'Snippet',
			description: 'Replaces the default Inbox icon inside the circular badge.'
		},
		{
			name: 'action',
			type: 'Snippet',
			description: 'Primary or secondary buttons rendered below the message.'
		},
		{
			name: 'children',
			type: 'Snippet',
			description: 'Optional custom content rendered between the description and action.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description:
					'Moves focus to any button or link rendered inside the action or children snippet.'
			},
			{
				keys: ['Enter'],
				description: 'Activates the focused action button or link.'
			},
			{
				keys: ['Space'],
				description: 'Activates the focused action button.'
			}
		],
		aria: [
			'Renders a native <div> with no forced landmark role, and hides the decorative icon badge with aria-hidden="true".',
			'Pass role="status" or aria-live="polite" via ...rest when the empty state appears dynamically after searching or filtering.',
			'The title renders as a <p> so dropping EmptyState into a card or table never disrupts the page heading hierarchy.'
		],
		focus:
			'EmptyState itself is not focusable. Any buttons or links placed inside action or children stay in normal document tab order.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground'],
	related: ['card', 'alert', 'button', 'table']
};
