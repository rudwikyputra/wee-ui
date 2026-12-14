<script lang="ts">
	import { File as FileIcon, UploadCloud, X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type RejectedFile = {
		file: File;
		reason: 'size' | 'type';
	};

	type Props = {
		files?: File[];
		multiple?: boolean;
		accept?: string;
		maxSize?: number;
		progress?: number | Record<string, number>;
		label?: string;
		hint?: string;
		error?: string;
		disabled?: boolean;
		id?: string;
		name?: string;
		onFilesChange?: (files: File[]) => void;
		onReject?: (rejected: RejectedFile[]) => void;
		class?: string;
	};

	let {
		files = $bindable<File[]>([]),
		multiple = false,
		accept,
		maxSize,
		progress,
		label,
		hint,
		error,
		disabled = false,
		id,
		name,
		onFilesChange,
		onReject,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const uploadId = $derived(id ?? uid);

	let inputEl = $state<HTMLInputElement | null>(null);
	let isDragging = $state(false);
	let localError = $state('');

	const activeError = $derived(error || localError);
	const messageId = $derived(
		activeError ? `${uploadId}-error` : hint ? `${uploadId}-hint` : undefined
	);

	function formatBytes(bytes: number): string {
		if (bytes === 0) return '0 B';
		const units = ['B', 'KB', 'MB', 'GB'];
		const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
		const value = bytes / 1024 ** idx;
		return `${idx === 0 ? value : value.toFixed(value < 10 ? 1 : 0)} ${units[idx]}`;
	}

	function matchesAccept(file: File, acceptStr: string): boolean {
		const tokens = acceptStr
			.split(',')
			.map((t) => t.trim().toLowerCase())
			.filter(Boolean);
		if (tokens.length === 0) return true;

		const fileName = file.name.toLowerCase();
		const mimeType = file.type.toLowerCase();

		return tokens.some((token) => {
			if (token.startsWith('.')) return fileName.endsWith(token);
			if (token.endsWith('/*')) return mimeType.startsWith(token.slice(0, -1));
			return mimeType === token;
		});
	}

	function processFiles(fileList: FileList | null) {
		if (!fileList || fileList.length === 0 || disabled) return;

		const incoming = Array.from(fileList);
		const accepted: File[] = [];
		const rejected: RejectedFile[] = [];

		for (const file of incoming) {
			if (accept && !matchesAccept(file, accept)) {
				rejected.push({ file, reason: 'type' });
				continue;
			}
			if (maxSize !== undefined && file.size > maxSize) {
				rejected.push({ file, reason: 'size' });
				continue;
			}
			accepted.push(file);
		}

		if (rejected.length > 0) {
			const first = rejected[0];
			if (first.reason === 'size' && maxSize !== undefined) {
				localError = `${first.file.name} exceeds the ${formatBytes(maxSize)} limit.`;
			} else {
				localError = `${first.file.name} is not an accepted file type.`;
			}
			onReject?.(rejected);
		} else {
			localError = '';
		}

		if (accepted.length > 0) {
			if (multiple) {
				const existingKeys = new Set(files.map((f) => `${f.name}-${f.size}-${f.lastModified}`));
				const uniqueNew = accepted.filter(
					(f) => !existingKeys.has(`${f.name}-${f.size}-${f.lastModified}`)
				);
				files = [...files, ...uniqueNew];
			} else {
				files = [accepted[0]];
			}
			onFilesChange?.(files);
		}
	}

	function handleInputChange(e: Event) {
		const target = e.currentTarget as HTMLInputElement;
		processFiles(target.files);
		target.value = '';
	}

	function handleDragOver(e: DragEvent) {
		e.preventDefault();
		if (!disabled) isDragging = true;
	}

	function handleDragLeave(e: DragEvent) {
		e.preventDefault();
		isDragging = false;
	}

	function handleDrop(e: DragEvent) {
		e.preventDefault();
		isDragging = false;
		if (disabled) return;
		processFiles(e.dataTransfer?.files ?? null);
	}

	function removeFile(index: number) {
		if (disabled) return;
		files = files.filter((_, i) => i !== index);
		localError = '';
		onFilesChange?.(files);
	}

	function getFileProgress(file: File): number | undefined {
		if (typeof progress !== 'object' || progress === null) return undefined;
		const val = progress[file.name];
		return typeof val === 'number' ? Math.max(0, Math.min(100, val)) : undefined;
	}

	const overallProgress = $derived(
		typeof progress === 'number' ? Math.max(0, Math.min(100, progress)) : undefined
	);
</script>

<div class={cn('space-y-2', className)}>
	{#if label}
		<label for={uploadId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}

	<input
		bind:this={inputEl}
		id={uploadId}
		type="file"
		{accept}
		{multiple}
		{disabled}
		{name}
		aria-invalid={activeError ? true : undefined}
		class="sr-only"
		onchange={handleInputChange}
	/>

	<button
		type="button"
		{disabled}
		aria-describedby={messageId}
		onclick={() => inputEl?.click()}
		ondragenter={handleDragOver}
		ondragover={handleDragOver}
		ondragleave={handleDragLeave}
		ondrop={handleDrop}
		class={cn(
			'flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition-all duration-150 focus:ring-2 focus:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50',
			isDragging
				? 'border-primary bg-primary/5 ring-2 ring-primary/25'
				: activeError
					? 'border-pop-coral bg-surface hover:bg-surface-subtle/60 focus:border-pop-coral focus:ring-pop-coral/25'
					: 'border-border bg-surface hover:border-primary/60 hover:bg-surface-subtle/60 focus:border-primary focus:ring-primary/25'
		)}
	>
		<span
			class={cn(
				'flex h-10 w-10 items-center justify-center rounded-full transition-colors',
				isDragging ? 'bg-primary/15 text-primary' : 'bg-surface-subtle text-muted-foreground'
			)}
		>
			<UploadCloud class="h-5 w-5" />
		</span>
		<div class="space-y-0.5">
			<p class="text-sm text-foreground">
				<span class="font-medium text-primary">Click to upload</span>
				<span class="text-muted-foreground"> or drag and drop</span>
			</p>
			{#if accept || maxSize !== undefined}
				<p class="text-xs text-muted-foreground">
					{#if accept}{accept}{/if}
					{#if accept && maxSize !== undefined}
						<span aria-hidden="true"> · </span>
					{/if}
					{#if maxSize !== undefined}
						Max <span class="font-mono tabular-nums">{formatBytes(maxSize)}</span>
					{/if}
				</p>
			{/if}
		</div>
	</button>

	{#if overallProgress !== undefined && files.length > 0}
		<div class="space-y-1">
			<div class="flex items-center justify-between text-xs text-muted-foreground">
				<span>Uploading...</span>
				<span class="font-mono tabular-nums">{Math.round(overallProgress)}%</span>
			</div>
			<div class="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
				<div
					class="h-full rounded-full bg-primary transition-all duration-200"
					style={`width: ${overallProgress}%`}
				></div>
			</div>
		</div>
	{/if}

	{#if files.length > 0}
		<ul class="space-y-2" aria-label="Selected files">
			{#each files as file, index (`${file.name}-${file.size}-${file.lastModified}-${index}`)}
				{@const fileProgress = getFileProgress(file)}
				<li
					class="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
				>
					<span
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-subtle text-muted-foreground"
					>
						<FileIcon class="h-4 w-4" />
					</span>
					<div class="min-w-0 flex-1 space-y-1">
						<div class="flex items-center justify-between gap-2">
							<p class="truncate text-xs font-medium text-foreground">{file.name}</p>
							<span class="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
								{formatBytes(file.size)}
							</span>
						</div>
						{#if fileProgress !== undefined}
							<div class="flex items-center gap-2">
								<div class="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-subtle">
									<div
										class="h-full rounded-full bg-primary transition-all duration-200"
										style={`width: ${fileProgress}%`}
									></div>
								</div>
								<span class="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
									{Math.round(fileProgress)}%
								</span>
							</div>
						{/if}
					</div>
					<button
						type="button"
						{disabled}
						aria-label={`Remove ${file.name}`}
						onclick={() => removeFile(index)}
						class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus:ring-2 focus:ring-primary/25 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
					>
						<X class="h-4 w-4" />
					</button>
				</li>
			{/each}
		</ul>
	{/if}

	{#if activeError}
		<p id={messageId} class="text-xs text-pop-coral">{activeError}</p>
	{:else if hint}
		<p id={messageId} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
