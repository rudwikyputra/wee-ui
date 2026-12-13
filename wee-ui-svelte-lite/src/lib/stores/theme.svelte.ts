export type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'wee-ui-theme';

class ThemeState {
	mode = $state<ThemeMode>('system');
	resolved = $state<'light' | 'dark'>('light');

	init() {
		if (typeof window === 'undefined') return () => {};

		const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
		if (stored === 'light' || stored === 'dark' || stored === 'system') {
			this.mode = stored;
		}

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const apply = () => {
			const isDark = this.mode === 'dark' || (this.mode === 'system' && mediaQuery.matches);
			this.resolved = isDark ? 'dark' : 'light';
			document.documentElement.classList.toggle('dark', isDark);
		};

		apply();

		const onMediaChange = () => {
			if (this.mode === 'system') apply();
		};
		mediaQuery.addEventListener('change', onMediaChange);

		return () => {
			mediaQuery.removeEventListener('change', onMediaChange);
		};
	}

	set(next: ThemeMode) {
		this.mode = next;
		if (typeof window === 'undefined') return;

		localStorage.setItem(STORAGE_KEY, next);
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		const isDark = next === 'dark' || (next === 'system' && prefersDark);
		this.resolved = isDark ? 'dark' : 'light';
		document.documentElement.classList.toggle('dark', isDark);
	}

	toggle() {
		this.set(this.resolved === 'dark' ? 'light' : 'dark');
	}
}

export const theme = new ThemeState();
