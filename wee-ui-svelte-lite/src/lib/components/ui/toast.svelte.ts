import { untrack } from 'svelte';

export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading';

export type ToastPosition =
	'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export type ToastAction = {
	label: string;
	onClick: () => void;
};

export type ToastOptions = {
	id?: string;
	description?: string;
	duration?: number;
	action?: ToastAction;
	position?: ToastPosition;
	dismissible?: boolean;
};

export type ToastPromiseMessages<T> = {
	loading: string;
	success: string | ((data: T) => string);
	error: string | ((err: unknown) => string);
	description?: string;
	position?: ToastPosition;
};

export type ToastRecord = {
	id: string;
	title: string;
	description?: string;
	variant: ToastVariant;
	duration: number;
	action?: ToastAction;
	position?: ToastPosition;
	dismissible: boolean;
};

const DEFAULT_DURATION = 4000;

type TimerEntry = {
	timeoutId?: ReturnType<typeof setTimeout>;
	remaining: number;
	startedAt: number;
	paused: boolean;
};

class ToastStore {
	items = $state<ToastRecord[]>([]);
	activeHostId = $state<string | null>(null);

	private hostOrder: string[] = [];
	private timers = new Map<string, TimerEntry>();
	private idSeq = 0;

	private nextId(): string {
		if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
			return crypto.randomUUID();
		}
		this.idSeq += 1;
		return `wee-toast-${this.idSeq}`;
	}

	private clearTimer(id: string): void {
		const entry = this.timers.get(id);
		if (entry?.timeoutId !== undefined && typeof window !== 'undefined') {
			clearTimeout(entry.timeoutId);
		}
		this.timers.delete(id);
	}

	private scheduleTimer(id: string, duration: number): void {
		this.clearTimer(id);
		if (typeof window === 'undefined' || duration <= 0 || !Number.isFinite(duration)) {
			return;
		}

		const entry: TimerEntry = {
			remaining: duration,
			startedAt: Date.now(),
			paused: false
		};
		entry.timeoutId = setTimeout(() => {
			this.dismiss(id);
		}, duration);
		this.timers.set(id, entry);
	}

	upsert(title: string, variant: ToastVariant, opts?: ToastOptions): string {
		const id = opts?.id ?? this.nextId();
		const defaultDuration = variant === 'loading' ? 0 : DEFAULT_DURATION;
		const duration = opts?.duration ?? defaultDuration;
		const current = untrack(() => this.items);
		const existingIndex = current.findIndex((item) => item.id === id);

		const record: ToastRecord = {
			id,
			title,
			description: opts?.description,
			variant,
			duration,
			action: opts?.action,
			position: opts?.position,
			dismissible: opts?.dismissible ?? true
		};

		if (existingIndex !== -1) {
			const existing = current[existingIndex];
			if (opts?.position === undefined && existing?.position !== undefined) {
				record.position = existing.position;
			}
			this.items[existingIndex] = record;
		} else {
			this.items.push(record);
		}

		this.scheduleTimer(id, duration);
		return id;
	}

	dismiss(id?: string): void {
		if (id === undefined) {
			if (typeof window !== 'undefined') {
				for (const entry of this.timers.values()) {
					if (entry.timeoutId !== undefined) {
						clearTimeout(entry.timeoutId);
					}
				}
			}
			this.timers.clear();
			this.items = [];
			return;
		}

		this.clearTimer(id);
		this.items = untrack(() => this.items).filter((item) => item.id !== id);
	}

	pause(id: string): void {
		const entry = this.timers.get(id);
		if (!entry || entry.paused) return;

		if (entry.timeoutId !== undefined && typeof window !== 'undefined') {
			clearTimeout(entry.timeoutId);
			entry.timeoutId = undefined;
		}
		const elapsed = Date.now() - entry.startedAt;
		entry.remaining = Math.max(0, entry.remaining - elapsed);
		entry.paused = true;
	}

	resume(id: string): void {
		const entry = this.timers.get(id);
		if (!entry || !entry.paused || typeof window === 'undefined') return;

		entry.paused = false;
		entry.startedAt = Date.now();
		if (entry.remaining <= 0) {
			this.dismiss(id);
			return;
		}
		entry.timeoutId = setTimeout(() => {
			this.dismiss(id);
		}, entry.remaining);
	}

	promise<T>(
		promiseOrFn: Promise<T> | (() => Promise<T>),
		messages: ToastPromiseMessages<T>
	): Promise<T> {
		const id = this.upsert(messages.loading, 'loading', {
			description: messages.description,
			position: messages.position,
			duration: 0
		});

		let promise: Promise<T>;
		try {
			promise = typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn;
		} catch (err) {
			promise = Promise.reject(err);
		}

		promise.then(
			(data) => {
				const title =
					typeof messages.success === 'function' ? messages.success(data) : messages.success;
				this.upsert(title, 'success', {
					id,
					description: messages.description,
					position: messages.position
				});
			},
			(err) => {
				const title = typeof messages.error === 'function' ? messages.error(err) : messages.error;
				this.upsert(title, 'error', {
					id,
					description: messages.description,
					position: messages.position
				});
			}
		);

		return promise;
	}

	registerHost(hostId: string): void {
		if (!this.hostOrder.includes(hostId)) {
			this.hostOrder.push(hostId);
		}
		const next = this.hostOrder[0] ?? null;
		if (untrack(() => this.activeHostId) !== next) {
			this.activeHostId = next;
		}
	}

	unregisterHost(hostId: string): void {
		this.hostOrder = this.hostOrder.filter((id) => id !== hostId);
		const next = this.hostOrder[0] ?? null;
		if (untrack(() => this.activeHostId) !== next) {
			this.activeHostId = next;
		}
	}
}

const store = new ToastStore();

export type ToastApi = {
	(title: string, opts?: ToastOptions): string;
	success: (title: string, opts?: ToastOptions) => string;
	error: (title: string, opts?: ToastOptions) => string;
	warning: (title: string, opts?: ToastOptions) => string;
	info: (title: string, opts?: ToastOptions) => string;
	loading: (title: string, opts?: ToastOptions) => string;
	promise: <T>(
		promiseOrFn: Promise<T> | (() => Promise<T>),
		messages: ToastPromiseMessages<T>
	) => Promise<T>;
	dismiss: (id?: string) => void;
	pause: (id: string) => void;
	resume: (id: string) => void;
};

function createToast(title: string, opts?: ToastOptions): string {
	return store.upsert(title, 'default', opts);
}

export const toast: ToastApi = Object.assign(createToast, {
	success: (title: string, opts?: ToastOptions) => store.upsert(title, 'success', opts),
	error: (title: string, opts?: ToastOptions) => store.upsert(title, 'error', opts),
	warning: (title: string, opts?: ToastOptions) => store.upsert(title, 'warning', opts),
	info: (title: string, opts?: ToastOptions) => store.upsert(title, 'info', opts),
	loading: (title: string, opts?: ToastOptions) => store.upsert(title, 'loading', opts),
	promise: <T>(promiseOrFn: Promise<T> | (() => Promise<T>), messages: ToastPromiseMessages<T>) =>
		store.promise(promiseOrFn, messages),
	dismiss: (id?: string) => store.dismiss(id),
	pause: (id: string) => store.pause(id),
	resume: (id: string) => store.resume(id)
});

export function registerToastHost(hostId: string): void {
	store.registerHost(hostId);
}

export function unregisterToastHost(hostId: string): void {
	store.unregisterHost(hostId);
}

export function isToastHostActive(hostId: string): boolean {
	return store.activeHostId === hostId;
}

export function getToasts(): ToastRecord[] {
	return store.items;
}
