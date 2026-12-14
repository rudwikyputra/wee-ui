export * from '#lib/components/ui/index.js';
export * from '#lib/components/blocks/index.js';

export { default as AppSidebar } from '#lib/components/layout/AppSidebar.svelte';
export type { SidebarComponentGroup } from '#lib/components/layout/AppSidebar.svelte';
export { default as TopNavbar } from '#lib/components/layout/TopNavbar.svelte';
export type { NavbarNotification } from '#lib/components/layout/TopNavbar.svelte';
export { default as ThemeSwitcher } from '#lib/components/layout/ThemeSwitcher.svelte';
export { default as UserMenu } from '#lib/components/layout/UserMenu.svelte';
export type { UserProfile } from '#lib/components/layout/UserMenu.svelte';
export { default as WeeBrand } from '#lib/components/layout/WeeBrand.svelte';
export type { WeeBrandEdition } from '#lib/components/layout/WeeBrand.svelte';

export { cn } from '#lib/utils/cn.js';
export { theme } from '#lib/stores/theme.svelte.js';
export type { ThemeMode } from '#lib/stores/theme.svelte.js';
