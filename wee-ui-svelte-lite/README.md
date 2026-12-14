# Wee UI — Svelte Lite (`v0.1.0`)

> **Tiny footprint, big personality.**

[![Svelte 5](https://img.shields.io/badge/Svelte-5%20Runes-FF3E00?style=flat-square&logo=svelte&logoColor=white)](https://svelte.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![jsrepo](https://img.shields.io/badge/jsrepo-v3%20Registry-6D28D9?style=flat-square)](https://jsrepo.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](./LICENSE)

Dashboard UI kit & starter boilerplate untuk **SvelteKit 3 (Svelte 5 Runes)** dan **Tailwind CSS v4** dengan karakter **Playful Minimalism**. Dibangun di atas primitif aksesibel **Bits UI v2**, visualisasi data **LayerChart v2**, dan ikon **Lucide Svelte**.

- **Live Demo (Overview):** https://rudwikyputra.github.io/wee-ui/
- **Live Components Showcase:** https://rudwikyputra.github.io/wee-ui/components
- **Hosted `jsrepo` Registry:** `https://rudwikyputra.github.io/wee-ui/r`

---

## Daftar Isi

1. [Fitur Utama](#fitur-utama)
2. [Perbandingan Lite vs Pro](#perbandingan-lite-vs-pro)
3. [Cara Memakai di Project Lain](#cara-memakai-di-project-lain)
   - [Cara A — `jsrepo` Registry CLI (Project Existing)](#cara-a--jsrepo-registry-cli-project-existing)
   - [Cara B — Starter Template (`degit`) untuk Project Baru](#cara-b--starter-template-degit-untuk-project-baru)
   - [Cara C — Manual Copy-Owned Setup](#cara-c--manual-copy-owned-setup)
4. [Katalog Registry (`23` Items)](#katalog-registry-23-items)
5. [Design System & Tokens Reference](#design-system--tokens-reference)
6. [Struktur Direktori & Scripts](#struktur-direktori--scripts)
7. [Build Static & GitHub Pages](#build-static--github-pages)

---

## Fitur Utama

- **Svelte 5 Runes Native:** Menggunakan `$props`, `$state`, `$derived`, `$effect`, `$bindable`, `Snippet`, dan `$props.id()` secara konsisten.
- **Tailwind CSS v4 `@theme`:** Tema **Warm Paper** (light) dan **Deep Charcoal** (dark) dengan anti-FOUC inline script di [src/app.html](./src/app.html) serta sinkronisasi token LayerChart (`.lc-root-container`, `.lc-tooltip-root`).
- **8 Komponen Inti (`ui/`):** `Button`, `Card`, `Badge`, `Input`, `Dialog`, `SlideOverDrawer`, `Table`, `Tabs`.
- **5 Blok Dashboard (`blocks/`):** `KpiSparkline`, `RevenueChart` (`7D`/`30D`/`12M`), `ActivityTimeline`, `RecentTransactions`, dan `CommandPalette` (`Cmd+K` / `Ctrl+K`).
- **App Shell Lengkap (`layout/`):** `AppSidebar` (collapsible `240px` <-> `64px` + mobile drawer), `TopNavbar` (notifikasi interaktif + `⌘K`), `ThemeSwitcher`, dan `UserMenu`.
- **2 Halaman Siap Pakai:** Overview Analytics (`/`) lengkap dengan ekspor CSV, modal buat laporan, dan drawer detail transaksi, serta UI Showcase (`/components`).

---

## Perbandingan Lite vs Pro

| Fitur                                   | `wee-ui-svelte-lite` (MIT) | `wee-ui-svelte-pro` (Commercial) |
| --------------------------------------- | -------------------------- | -------------------------------- |
| Lisensi                                 | MIT (Gratis)               | Personal ($25) / Agency ($199)   |
| Design Tokens & Dark/Light Mode         | ✅ Lengkap                 | ✅ Lengkap                       |
| 8 Core UI Primitives (`ui/`)            | ✅ Lengkap                 | ✅ Lengkap + Extended Variants   |
| Overview Analytics + LayerChart         | ✅ Lengkap                 | ✅ Lengkap                       |
| `/components` Showcase                  | ✅ Lengkap                 | ✅ Lengkap                       |
| `jsrepo` Registry CLI                   | ✅ 23 Items                | ✅ Full Pro Registry             |
| `DataTablePro` (search, sort, bulk bar) | —                          | ✅                               |
| `/customers`, `/billing`, `/settings`   | Preview di sidebar         | ✅ Lengkap + validasi **Zod**    |
| Auth Pages (`/login`, `/register`)      | —                          | ✅ Lengkap + validasi **Zod**    |

---

## Cara Memakai di Project Lain

### Cara 1 — Paket npm (`bun add wee-ui`, seperti `bits-ui`)

Install paket `wee-ui` tanpa menyalin file komponen ke `src/lib/`:

```bash
bun add wee-ui
```

Tambahkan token tema Full Teal Flow & Tailwind `@source` di `src/app.css`:

```css
@import 'tailwindcss';
@import 'wee-ui/styles.css';
```

Lalu langsung import komponen yang dibutuhkan:

```svelte
<script lang="ts">
	import { Button, Card, Dialog } from 'wee-ui';
</script>
```

### Cara 2 — `jsrepo` Registry CLI (Copy-Owned ke `src/lib/`)

Jika ingin menyalin source komponen ke `src/lib/` agar bebas dimodifikasi. `jsrepo` otomatis menyalin file ke `src/lib/`, me-rewrite import antar-komponen, dan menginstal npm dependencies yang dibutuhkan (bisa beberapa komponen sekaligus atau `--all --yes` untuk semua).

#### 1. Init registry di project target

```bash
# Menggunakan hosted registry (GitHub Pages)
bun x jsrepo init https://rudwikyputra.github.io/wee-ui/r

# Atau langsung dari repository GitHub
bun x jsrepo init github/rudwikyputra/wee-ui/wee-ui-svelte-lite
```

_(Saat init, kamu bisa langsung menyertakan `tokens` (`src/app.css`) dan `theme` (`src/lib/stores/theme.svelte.ts`) karena keduanya ditandai `optionally-on-init`.)_

#### 2. Tambahkan komponen atau blok

```bash
# Tambah UI primitives
bun x jsrepo add button card badge input dialog slide-over-drawer table tabs

# Tambah dashboard blocks (otomatis menarik card, badge, cn + layerchart/d3-shape)
bun x jsrepo add kpi-sparkline revenue-chart activity-timeline recent-transactions command-palette

# Tambah layout shell
bun x jsrepo add app-sidebar top-navbar theme-switcher user-menu
```

#### 3. Pasang Font & Anti-FOUC Dark Mode (sekali saja)

Pastikan `src/app.html` memuat script anti-FOUC sebelum `%sveltekit.head%` dan `src/routes/+layout.svelte` memuat Google Fonts `Plus Jakarta Sans` + `JetBrains Mono` serta memanggil `theme.init()`.

> **Catatan TypeScript di SvelteKit 2:** `jsrepo` otomatis mengubah alias `#lib/*` menjadi path relatif antar-komponen. Jika project target menggunakan SvelteKit 2 dengan `allowImportingTsExtensions` nonaktif, ubah import `cn.ts` / `theme.svelte.ts` / `navigation.ts` ke ekstensi `.js` atau tambahkan `"allowImportingTsExtensions": true` di `tsconfig.json`.

#### 4. Cek pembaruan komponen nanti

```bash
bun x jsrepo update
```

#### Uji Lokal Registry (`fs://`)

Jika kamu men-clone monorepo ini secara lokal dan ingin mencoba `jsrepo` tanpa menunggu deploy, tambahkan provider `fs()` di `jsrepo.config.ts` project uji lalu jalankan:

```bash
bun x jsrepo add button kpi-sparkline
```

---

### Cara B — Starter Template (`degit`) untuk Project Baru

```bash
bun x degit rudwikyputra/wee-ui/wee-ui-svelte-lite my-saas-app
cd my-saas-app
bun install   # atau npm install / pnpm install
bun run dev
```

_(Tersedia juga entrypoint barrel `#lib` di `src/lib/index.ts` untuk impor ringkas dari dalam app template.)_

---

### Cara C — Manual Copy-Owned Setup

Jika ingin menyalin file tanpa CLI:

1. Install dependencies di project SvelteKit + Tailwind CSS v4 kamu:
   ```bash
   bun add clsx tailwind-merge lucide-svelte bits-ui
   # Tambahkan jika memakai KpiSparkline / RevenueChart:
   bun add layerchart d3-shape && bun add -d @types/d3-shape
   ```
2. Salin [src/app.css](./src/app.css), [src/app.html](./src/app.html), [src/lib/utils/cn.ts](./src/lib/utils/cn.ts), dan [src/lib/stores/theme.svelte.ts](./src/lib/stores/theme.svelte.ts).
3. Salin komponen dari `src/lib/components/{ui,blocks,layout}/`.
4. Tambahkan `"#lib/*": "./src/lib/*"` di `imports` pada `package.json` project target, atau ubah import `#lib/...` menjadi `$lib/...`.

---

## Katalog Registry (`23` Items)

| Item (`jsrepo add <name>`) | Type     | Add Mode             | Path Tujuan Default                                   | Dependencies Otomatis                                                                            |
| -------------------------- | -------- | -------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `cn`                       | `utils`  | `when-needed`        | `src/lib/utils/cn.ts`                                 | `clsx`, `tailwind-merge`                                                                         |
| `theme`                    | `stores` | `optionally-on-init` | `src/lib/stores/theme.svelte.ts`                      | —                                                                                                |
| `tokens`                   | `styles` | `optionally-on-init` | `src/app.css`                                         | —                                                                                                |
| `navigation`               | `config` | `when-needed`        | `src/lib/config/navigation.ts`                        | —                                                                                                |
| `button`                   | `ui`     | `when-added`         | `src/lib/components/ui/Button.svelte`                 | `cn`                                                                                             |
| `card`                     | `ui`     | `when-added`         | `src/lib/components/ui/Card.svelte`                   | `cn`                                                                                             |
| `badge`                    | `ui`     | `when-added`         | `src/lib/components/ui/Badge.svelte`                  | `cn`                                                                                             |
| `input`                    | `ui`     | `when-added`         | `src/lib/components/ui/Input.svelte`                  | `cn`                                                                                             |
| `dialog`                   | `ui`     | `when-added`         | `src/lib/components/ui/Dialog.svelte`                 | `bits-ui`, `lucide-svelte`, `cn`                                                                 |
| `slide-over-drawer`        | `ui`     | `when-added`         | `src/lib/components/ui/SlideOverDrawer.svelte`        | `bits-ui`, `lucide-svelte`, `cn`                                                                 |
| `table`                    | `ui`     | `when-added`         | `src/lib/components/ui/Table.svelte`                  | `cn`                                                                                             |
| `tabs`                     | `ui`     | `when-added`         | `src/lib/components/ui/Tabs.svelte`                   | `bits-ui`, `cn`                                                                                  |
| `code-block`               | `ui`     | `when-added`         | `src/lib/components/ui/CodeBlock.svelte`              | `lucide-svelte`, `cn`                                                                            |
| `kbd`                      | `ui`     | `when-added`         | `src/lib/components/ui/Kbd.svelte`                    | `cn`                                                                                             |
| `kpi-sparkline`            | `blocks` | `when-added`         | `src/lib/components/blocks/KpiSparkline.svelte`       | `layerchart`, `d3-shape`, `lucide-svelte`, `card`, `badge`, `cn`                                 |
| `revenue-chart`            | `blocks` | `when-added`         | `src/lib/components/blocks/RevenueChart.svelte`       | `layerchart`, `d3-shape`, `bits-ui`, `card`, `badge`, `cn`                                       |
| `activity-timeline`        | `blocks` | `when-added`         | `src/lib/components/blocks/ActivityTimeline.svelte`   | `lucide-svelte`, `card`, `badge`, `cn`                                                           |
| `recent-transactions`      | `blocks` | `when-added`         | `src/lib/components/blocks/RecentTransactions.svelte` | `lucide-svelte`, `card`, `badge`, `cn`                                                           |
| `command-palette`          | `blocks` | `when-added`         | `src/lib/components/blocks/CommandPalette.svelte`     | `bits-ui`, `lucide-svelte`, `badge`, `cn`                                                        |
| `theme-switcher`           | `layout` | `when-added`         | `src/lib/components/layout/ThemeSwitcher.svelte`      | `lucide-svelte`, `theme`, `button`                                                               |
| `user-menu`                | `layout` | `when-added`         | `src/lib/components/layout/UserMenu.svelte`           | `bits-ui`, `lucide-svelte`, `badge`, `theme`, `cn`                                               |
| `app-sidebar`              | `layout` | `when-added`         | `src/lib/components/layout/AppSidebar.svelte`         | `lucide-svelte`, `navigation`, `badge`, `cn`                                                     |
| `top-navbar`               | `layout` | `when-added`         | `src/lib/components/layout/TopNavbar.svelte`          | `bits-ui`, `lucide-svelte`, `navigation`, `badge`, `button`, `theme-switcher`, `user-menu`, `cn` |

---

## Design System & Tokens Reference

### Palet Warna (`src/app.css`)

| Token Tailwind          | CSS Variable         | Light Mode (_Warm Paper_) | Dark Mode (_Deep Charcoal_) |
| ----------------------- | -------------------- | ------------------------- | --------------------------- |
| `bg-background`         | `--background`       | `#FAFAF9`                 | `#0E0E11`                   |
| `bg-surface`            | `--surface`          | `#FFFFFF`                 | `#16161A`                   |
| `bg-surface-subtle`     | `--surface-subtle`   | `#F4F4F2`                 | `#1F1F24`                   |
| `text-foreground`       | `--foreground`       | `#073B3A`                 | `#E6FAF8`                   |
| `text-muted-foreground` | `--muted-foreground` | `#5B7473`                 | `#8DA6A5`                   |
| `border-border`         | `--border`           | `#E4E4E7`                 | `#27272E`                   |
| `bg-primary`            | `--primary`          | `#069494`                 | `#20CFCB`                   |
| `pop-mint`              | `--color-pop-mint`   | `#10B981`                 | `#10B981`                   |
| `pop-amber`             | `--color-pop-amber`  | `#F59E0B`                 | `#F59E0B`                   |
| `pop-coral`             | `--color-pop-coral`  | `#F43F5E`                 | `#F43F5E`                   |
| `pop-sky`               | `--color-pop-sky`    | `#0EA5E9`                 | `#0EA5E9`                   |

### Tipografi & Prinsip Layout

- **UI & Heading:** `Plus Jakarta Sans` / `Outfit` (`tracking-tight` pada heading).
- **Angka KPI, Invoice ID, & Timestamp:** `JetBrains Mono` (`font-mono tabular-nums`).
- **Radius:** `rounded-xl` untuk card & modal, `rounded-lg` untuk button/input/tab, `rounded-full` untuk badge/avatar/status dot.
- **Grid:** Sidebar desktop `240px` (`w-60`) collapsible menjadi `64px` (`w-16`), top navbar `56px` (`h-14`), main padding `24px` (`p-6`).

---

## Struktur Direktori & Scripts

```text
wee-ui-svelte-lite/
├── docs/decisions/          # Architecture Decision Records (ADR)
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── ui/          # 8 komponen dasar + index.ts
│   │   │   ├── blocks/      # 5 blok dashboard + index.ts
│   │   │   └── layout/      # AppSidebar, TopNavbar, ThemeSwitcher, UserMenu
│   │   ├── config/          # navigation.ts
│   │   ├── data/            # mock.ts
│   │   ├── stores/          # theme.svelte.ts
│   │   ├── utils/           # cn.ts
│   │   └── index.ts         # Barrel entrypoint (#lib)
│   ├── routes/
│   │   ├── (app)/           # Shell dashboard, Overview (/), & Components (/components)
│   │   ├── +layout.ts       # prerender = true untuk static output
│   │   └── +layout.svelte   # Fonts, theme init, favicon
│   ├── app.css              # Tailwind v4 @theme & token bridge LayerChart
│   └── app.html             # Anti-FOUC dark mode script
├── static/
│   ├── .nojekyll            # Bypass Jekyll di GitHub Pages
│   └── r/                   # Output distributed registry (dihasilkan oleh jsrepo build)
├── jsrepo.config.ts         # Konfigurasi registry jsrepo v3
├── registry.json            # Manifest repository registry
└── vite.config.ts           # Konfigurasi Vite + SvelteKit 3 + adapter-static
```

### Scripts (`bun` / `npm` / `pnpm` compatible)

```bash
bun run dev             # Jalankan dev server di http://localhost:5173
bun run build           # Build static output ke build/ (hormati env BASE_PATH)
bun run preview         # Preview hasil build
bun run check           # svelte-kit sync && svelte-check
bun run lint            # prettier --check . && eslint .
bun run format          # prettier --write .
bun run verify          # eslint + svelte-check + vite build
bun run registry:build  # Generate registry.json & static/r/ dengan jsrepo
```

---

## Build Static & GitHub Pages

Project ini sudah dikonfigurasi dengan `@sveltejs/adapter-static` (`fallback: '404.html'`, `prerender = true`, `static/.nojekyll`) dan mendukung `BASE_PATH` untuk deployment di subpath GitHub Pages (`https://<user>.github.io/<repo>/`):

```bash
bun run registry:build
BASE_PATH=/wee-ui bun run build
```

Workflow otomatis tersedia di [deploy-pages.yml](../.github/workflows/deploy-pages.yml) yang melakukan:

1. `bun run registry:build` untuk menghasilkan hosted registry di `/r/`
2. `BASE_PATH=${{ steps.pages.outputs.base_path }} bun run build`
3. Upload artifact `wee-ui-svelte-lite/build` dan deploy ke GitHub Pages.

## License

MIT — lihat [LICENSE](./LICENSE).
