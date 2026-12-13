<script lang="ts">
	import CodeBlock from '#lib/components/ui/CodeBlock.svelte';
	// In this docs site, `?highlight` returns { code, html } highlighted at build time.
	import kbd from '#lib/components/ui/Kbd.svelte?highlight';
</script>

<CodeBlock class="w-full" code={kbd.code} html={kbd.html} title="Kbd.svelte" />
