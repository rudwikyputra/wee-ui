<script lang="ts">
	import Separator from '#lib/components/ui/Separator.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
</script>

<Card class="w-full max-w-sm space-y-4">
	<Button variant="outline" class="w-full">Continue with GitHub</Button>
	<Separator label="or continue with email" />
	<Input type="email" placeholder="you@example.com" aria-label="Email" />
	<Button class="w-full">Send sign-in link</Button>
</Card>
