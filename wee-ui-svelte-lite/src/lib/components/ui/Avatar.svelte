<script lang="ts" module>
	export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
	export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';
</script>

<script lang="ts">
	import { Avatar, type AvatarImageLoadingStatus, type AvatarRootProps } from 'bits-ui';
	import { User } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<
		AvatarRootProps,
		'class' | 'child' | 'children' | 'ref' | 'delayMs' | 'loadingStatus' | 'onLoadingStatusChange'
	> & {
		src?: string;
		alt?: string;
		fallback?: string;
		size?: AvatarSize;
		status?: AvatarStatus;
		delayMs?: number;
		loadingStatus?: AvatarImageLoadingStatus;
		onLoadingStatusChange?: (status: AvatarImageLoadingStatus) => void;
		class?: string;
	};

	let {
		src,
		alt = '',
		fallback,
		size = 'md',
		status,
		delayMs = 0,
		loadingStatus = $bindable<AvatarImageLoadingStatus>('loading'),
		onLoadingStatusChange,
		class: className = '',
		...rest
	}: Props = $props();

	const sizeClasses: Record<AvatarSize, string> = {
		xs: 'h-6 w-6 text-[10px]',
		sm: 'h-8 w-8 text-xs',
		md: 'h-10 w-10 text-sm',
		lg: 'h-12 w-12 text-base',
		xl: 'h-16 w-16 text-lg'
	};

	const iconSizeClasses: Record<AvatarSize, string> = {
		xs: 'h-3 w-3',
		sm: 'h-3.5 w-3.5',
		md: 'h-4 w-4',
		lg: 'h-5 w-5',
		xl: 'h-6 w-6'
	};

	const statusSizeClasses: Record<AvatarSize, string> = {
		xs: 'right-0 bottom-0 h-1.5 w-1.5',
		sm: 'right-0 bottom-0 h-2 w-2',
		md: 'right-0 bottom-0 h-2.5 w-2.5',
		lg: 'right-0 bottom-0 h-3 w-3',
		xl: 'right-0.5 bottom-0.5 h-3.5 w-3.5'
	};

	const statusClasses: Record<AvatarStatus, string> = {
		online: 'bg-pop-mint',
		away: 'bg-pop-amber',
		busy: 'bg-pop-coral',
		offline: 'bg-muted-foreground/60'
	};

	const statusLabels: Record<AvatarStatus, string> = {
		online: 'Online',
		away: 'Away',
		busy: 'Busy',
		offline: 'Offline'
	};

	function deriveInitials(text: string): string {
		const parts = text.trim().split(/\s+/).filter(Boolean);
		if (parts.length === 0) return '';
		if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
		return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
	}

	const resolvedSrc = $derived(src?.trim() ? src : undefined);
	const initials = $derived(fallback !== undefined ? fallback.trim() : deriveInitials(alt));
</script>

<Avatar.Root
	{delayMs}
	bind:loadingStatus
	{onLoadingStatusChange}
	class={cn(
		'relative inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle font-medium text-foreground select-none',
		sizeClasses[size],
		className
	)}
	{...rest}
>
	<Avatar.Image src={resolvedSrc} {alt} class="h-full w-full rounded-[inherit] object-cover" />
	<Avatar.Fallback class="flex h-full w-full items-center justify-center rounded-[inherit]">
		{#if initials}
			<span aria-hidden={Boolean(alt)}>{initials}</span>
			{#if alt}
				<span class="sr-only">{alt}</span>
			{/if}
		{:else}
			<User class={cn('text-muted-foreground', iconSizeClasses[size])} aria-hidden="true" />
			{#if alt}
				<span class="sr-only">{alt}</span>
			{/if}
		{/if}
	</Avatar.Fallback>
	{#if status}
		<span
			class={cn(
				'absolute rounded-full ring-2 ring-surface',
				statusSizeClasses[size],
				statusClasses[status]
			)}
			aria-hidden="true"
		></span>
		<span class="sr-only">{statusLabels[status]}</span>
	{/if}
</Avatar.Root>
