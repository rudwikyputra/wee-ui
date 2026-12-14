import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'File Upload',
	slug: 'file-upload',
	description:
		'A drag-and-drop file dropzone with file list, size formatting, and optional progress.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'file-upload',
	source: 'src/lib/components/ui/FileUpload.svelte',
	importName: 'FileUpload',
	dependencies: ['clsx', 'tailwind-merge', 'lucide-svelte'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'files',
			type: 'File[]',
			default: '[]',
			description: 'Selected files. Bindable: use bind:files.'
		},
		{
			name: 'multiple',
			type: 'boolean',
			default: 'false',
			description: 'Allows selecting and appending multiple files.'
		},
		{
			name: 'accept',
			type: 'string',
			description: 'Comma-separated MIME types or extensions (for example "image/*,.pdf").'
		},
		{
			name: 'maxSize',
			type: 'number',
			description: 'Maximum allowed file size in bytes.'
		},
		{
			name: 'progress',
			type: 'number | Record<string, number>',
			description: 'Optional upload progress (0–100 overall, or per-file keyed by file name).'
		},
		{ name: 'label', type: 'string', description: 'Visible label linked to the file input.' },
		{ name: 'hint', type: 'string', description: 'Help text displayed below the dropzone.' },
		{
			name: 'error',
			type: 'string',
			description: 'Error text. Turns the dropzone border coral and replaces the hint.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Disables file selection.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Input id. A unique one is generated when omitted.'
		},
		{ name: 'name', type: 'string', description: 'Form field name.' },
		{
			name: 'onFilesChange',
			type: '(files: File[]) => void',
			description: 'Called when files are added or removed.'
		},
		{
			name: 'onReject',
			type: '(rejected: { file: File; reason: "size" | "type" }[]) => void',
			description: 'Called when dropped or selected files fail accept or maxSize validation.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the outer wrapper.' }
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus between the dropzone and file remove buttons.' },
			{
				keys: ['Enter', 'Space'],
				description: 'Opens the native file picker when the dropzone is focused.'
			}
		],
		aria: [
			'The dropzone is a native <button> paired with a visually hidden <input type="file">.',
			'Validation errors set aria-invalid and link to the error message via aria-describedby.',
			'Each remove button has an explicit aria-label naming the file.'
		],
		focus: 'The dropzone and remove buttons display a 2px focus ring.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-coral'
	],
	related: ['input', 'progress']
};
