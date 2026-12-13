# Wee UI

> **Tiny footprint, big personality.**

Dashboard UI kit & SaaS boilerplate modern untuk SvelteKit (Svelte 5 Runes) dan Tailwind CSS v4 dengan karakter **Playful Minimalism**.

## Packages & Roadmap

- [`wee-ui-svelte-lite/`](./wee-ui-svelte-lite) *(MIT License — Siap Pakai)*:
  Pondasi open-source berisi design system (`src/app.css`), 8 komponen inti `ui/`, app shell (`AppSidebar`, `TopNavbar`, `ThemeSwitcher`, `UserMenu`), `CommandPalette`, visualisasi **LayerChart v2** (`KpiSparkline`, `RevenueChart`), halaman **Overview Dashboard** (`/`), dan **Components Showcase** (`/components`).
- `wee-ui-svelte-pro/` *(Segera Hadir — Commercial)*:
  `DataTablePro`, halaman lengkap `/customers`, `/billing`, `/settings`, dan `(auth)` dengan validasi **Zod**.
- **Fase 2**: Full-Stack SaaS Boilerplate (integrasi Drizzle ORM, Better-Auth, RBAC, dan billing).

## Quick Start (`wee-ui-svelte-lite`)

```bash
cd wee-ui-svelte-lite
bun install   # atau npm install / pnpm install
bun run dev
```

Lihat dokumentasi lengkap dan panduan pemakaian di project lain pada [wee-ui-svelte-lite/README.md](./wee-ui-svelte-lite/README.md).
