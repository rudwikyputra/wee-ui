<script lang="ts">
	import CopyInput from '#lib/components/ui/CopyInput.svelte';
</script>

<CopyInput
	class="w-full max-w-sm"
	label="Invite link"
	mono={false}
	value="https://app.weeui.dev/invite/team-alpha"
	hint="Share this link with teammates to grant workspace access."
/>
