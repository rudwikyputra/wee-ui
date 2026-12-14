import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Breadcrumb',
	slug: 'breadcrumb',
	description:
		'A trail of links showing the current page location, with collapsible middle segments and dropdown menus.',
	category: 'navigation',
	tier: 'lite',
	registryItem: 'breadcrumb',
	source: 'src/lib/components/ui/Breadcrumb.svelte',
	importName: 'Breadcrumb',
	bitsUi: 'https://bits-ui.com/docs/components/dropdown-menu',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'items',
			type: 'BreadcrumbItem[]',
			required: true,
			description: 'Trail segments: { label, href?, icon?, ellipsis?, menuItems? }.'
		},
		{
			name: 'separator',
			type: 'string | Snippet',
			default: 'ChevronRight',
			description: 'Custom separator string (such as "/") or Snippet rendered between items.'
		},
		{
			name: 'maxItems',
			type: 'number',
			description:
				'Collapses middle segments into an ellipsis dropdown when items exceed this count (minimum 2).'
		},
		{
			name: 'aria-label',
			type: 'string',
			default: "'Breadcrumb'",
			description: 'Accessible label for the root <nav> landmark.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root <nav> element, merged with cn().'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'On dropdown triggers and menu content when an item uses menuItems or ellipsis.'
		},
		{
			name: 'data-highlighted',
			type: "''",
			description: 'On the currently focused or hovered item inside an open dropdown menu.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus between breadcrumb links and dropdown triggers.' },
			{
				keys: ['Enter'],
				description: 'Follows a link, opens a dropdown menu, or activates the focused menu item.'
			},
			{
				keys: ['Space'],
				description: 'Opens a focused dropdown trigger or activates the focused menu item.'
			},
			{
				keys: ['↓'],
				description: 'Opens the focused dropdown or moves highlight to the next menu item.'
			},
			{ keys: ['↑'], description: 'Moves highlight to the previous item inside an open menu.' },
			{
				keys: ['Esc'],
				description: 'Closes the open dropdown menu and returns focus to the trigger.'
			}
		],
		aria: [
			'Uses a <nav aria-label="Breadcrumb"> landmark containing an ordered list (<ol>).',
			'The last item gets aria-current="page" to mark the active location.',
			'Separators sit inside <li aria-hidden="true"> elements so screen readers skip them.',
			'Ellipsis and dropdown triggers are built with Bits UI DropdownMenu for keyboard and screen reader support.'
		],
		focus:
			'Links and dropdown triggers display a 2px focus-visible ring. Opening a dropdown moves focus into the menu, and pressing Esc returns focus to its trigger.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground', 'primary'],
	related: ['tabs', 'accordion', 'separator']
};
