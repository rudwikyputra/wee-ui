<script lang="ts">
	import CodeBlock from '#lib/components/ui/CodeBlock.svelte';

	const code = `export function greet(name: string) {
	return \`Hello, \${name}!\`;
}`;
</script>

<CodeBlock class="w-full max-w-md" {code} title="src/lib/greet.ts" />
