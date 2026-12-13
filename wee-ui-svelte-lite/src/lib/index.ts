export * from '#lib/components/ui/index.ts';
export * from '#lib/components/blocks/index.ts';

export { default as AppSidebar } from '#lib/components/layout/AppSidebar.svelte';
export { default as TopNavbar } from '#lib/components/layout/TopNavbar.svelte';
export type { NavbarNotification } from '#lib/components/layout/TopNavbar.svelte';
export { default as ThemeSwitcher } from '#lib/components/layout/ThemeSwitcher.svelte';
export { default as UserMenu } from '#lib/components/layout/UserMenu.svelte';
export type { UserProfile } from '#lib/components/layout/UserMenu.svelte';

export { cn } from '#lib/utils/cn.ts';
export { theme } from '#lib/stores/theme.svelte.ts';
export type { ThemeMode } from '#lib/stores/theme.svelte.ts';
