# Wee UI — Svelte Lite

> **Tiny footprint, big personality.**

Dashboard UI kit & starter boilerplate untuk **SvelteKit (Svelte 5 Runes)** dan **Tailwind CSS v4** dengan karakter **Playful Minimalism** — memadukan ketenangan struktur Linear/Raycast dengan sentuhan hangat, warna aksen pop, dan mikro-interaksi tactile.

## Fitur Utama (`wee-ui-svelte-lite` — MIT)

- **Svelte 5 Runes Native** (`$state`, `$derived`, `$effect`, `$props`, `$bindable`, `Snippet`) dengan TypeScript strict.
- **Tailwind CSS v4 Design System** (`src/app.css` `@theme`): mode terang _Warm Paper_ & gelap _Deep Charcoal_, tipografi `Plus Jakarta Sans` + `JetBrains Mono` (`tabular-nums`), dan 4 warna aksen pop (`pop-mint`, `pop-amber`, `pop-coral`, `pop-sky`).
- **8 Komponen Inti (`src/lib/components/ui/`)**: `Button`, `Card`, `Badge`, `Input`, `Dialog`, `SlideOverDrawer`, `Table`, `Tabs` (dibangun di atas **Bits UI v2** + transisi Svelte).
- **5 Blok Dashboard (`src/lib/components/blocks/`)**:
  - `KpiSparkline` & `RevenueChart` dengan **LayerChart v2** (`7D` / `30D` / `12M` switcher, area gradient, tooltip adaptif light/dark).
  - `ActivityTimeline` dengan filter kategori (`All`, `Billing`, `Team`, `System`).
  - `RecentTransactions` dengan filter status + drawer detail transaksi.
  - `CommandPalette` (`Cmd+K` / `Ctrl+K`) dengan pencarian instan & navigasi keyboard.
- **App Shell Lengkap (`src/lib/components/layout/`)**: `AppSidebar` (collapsible `240px` <-> `64px` + mobile drawer), `TopNavbar` (notifikasi interaktif + `⌘K`), `ThemeSwitcher`, dan `UserMenu`.
- **2 Halaman Siap Pakai**:
  - `/` — Analytics Overview Dashboard (KPI, Revenue Chart, Activity Timeline, Transactions, CSV Export, New Report Modal, Transaction Drawer).
  - `/components` — Interactive UI Kit & Design Tokens Showcase.

## Perbandingan Lite vs Pro

| Fitur                                         | `wee-ui-svelte-lite` (MIT) | `wee-ui-svelte-pro` (Commercial) |
| --------------------------------------------- | -------------------------- | -------------------------------- |
| Lisensi                                       | MIT (Gratis)               | Personal / Agency License        |
| Design System & App Shell                     | ✅ Lengkap                 | ✅ Lengkap                       |
| Core UI Primitives (`ui/`)                    | ✅ 8 Komponen              | ✅ Lengkap + Extended Variants   |
| Overview Analytics + LayerChart               | ✅ Lengkap                 | ✅ Lengkap                       |
| Interactive `/components` Showcase            | ✅ Lengkap                 | ✅ Lengkap                       |
| `DataTablePro` (search, sort, bulk bar)       | —                          | ✅                               |
| Halaman `/customers`, `/billing`, `/settings` | Preview di sidebar         | ✅ Lengkap + validasi **Zod**    |
| Halaman Auth (`/login`, `/register`)          | —                          | ✅ Lengkap + validasi **Zod**    |

## Quick Start

Project ini menggunakan **Bun**, namun `package.json` kompatibel penuh dengan **npm** dan **pnpm**.

```bash
# Menggunakan Bun
bun install
bun run dev

# Menggunakan npm
npm install
npm run dev

# Menggunakan pnpm
pnpm install
pnpm dev
```

Buka `http://localhost:5173`.

## Menggunakan Wee UI di Project Lain

### 1. Sebagai Starter Template (Project Baru)

Gunakan subfolder `wee-ui-svelte-lite` sebagai fondasi awal aplikasi SvelteKit baru:

```bash
bun x degit rudwikyputra/wee-ui/wee-ui-svelte-lite my-dashboard
cd my-dashboard
bun install
bun run dev
```

### 2. Copy Komponen ke Project Existing (Gaya `shadcn-svelte`)

Karena seluruh komponen bersifat _source-owned_ tanpa magic runtime tambahan, kamu bisa menyalin komponen yang dibutuhkan langsung ke project SvelteKit lain:

1. **Install peer dependencies** di project target:
   ```bash
   bun add clsx tailwind-merge lucide-svelte bits-ui
   # Tambahkan jika menggunakan KpiSparkline / RevenueChart:
   bun add layerchart d3-shape && bun add -d @types/d3-shape
   ```
2. **Salin design system & helper**:
   - `src/app.css` (token `@theme`, `:root`, `.dark`, dan bridge `.lc-root-container, .lc-tooltip-root`).
   - `src/app.html` (script anti-FOUC dark mode) & link font `Plus Jakarta Sans` + `JetBrains Mono` di `src/routes/+layout.svelte`.
   - `src/lib/utils/cn.ts` dan `src/lib/stores/theme.svelte.ts`.
3. **Salin komponen** dari `src/lib/components/ui/`, `blocks/`, dan `layout/`.
4. **Perhatikan alias import**: Project ini memakai Node subpath imports `#lib/*` (`package.json` -> `"imports": { "#lib/*": "./src/lib/*" }`). Jika project target memakai `$lib/*` standar SvelteKit, tambahkan konfigurasi `imports` yang sama ke `package.json` atau ubah `#lib/...` menjadi `$lib/...` (tanpa ekstensi `.svelte`/`.ts` jika diinginkan).

### 3. Sebagai Shared Library / Internal Package (`@sveltejs/package`)

Jika ingin membagikan komponen ke banyak repo sekaligus sebagai dependency npm/git, bungkus folder `src/lib/` dengan `@sveltejs/package` (entrypoint sudah disiapkan di `src/lib/index.ts`), lalu pada project konsumen yang memakai Tailwind CSS v4 tambahkan directive berikut di CSS agar utility class komponen ikut ter-scan:

```css
@import 'tailwindcss';
@source "../node_modules/wee-ui-svelte";
```

## Struktur Direktori

```text
wee-ui-svelte-lite/
├── docs/decisions/        # Architecture Decision Records (ADR)
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── ui/        # Button, Card, Badge, Input, Dialog, SlideOverDrawer, Table, Tabs
│   │   │   ├── blocks/    # KpiSparkline, RevenueChart, ActivityTimeline, RecentTransactions, CommandPalette
│   │   │   └── layout/    # AppSidebar, TopNavbar, ThemeSwitcher, UserMenu
│   │   ├── config/        # navigation.ts
│   │   ├── data/          # mock.ts
│   │   ├── stores/        # theme.svelte.ts
│   │   ├── utils/         # cn.ts
│   │   └── index.ts       # Barrel entrypoint (#lib)
│   ├── routes/
│   │   ├── (app)/         # Dashboard shell, Overview (/), & Components (/components)
│   │   └── +layout.svelte # Fonts, theme init, favicon
│   └── app.css            # Tailwind v4 @theme & CSS tokens
└── package.json
```

## Available Scripts

```bash
bun run dev       # Jalankan dev server
bun run build     # Production build (SSR + client)
bun run preview   # Preview production build
bun run check     # svelte-kit sync + svelte-check
bun run lint      # prettier --check . && eslint .
bun run format    # prettier --write .
bun run verify    # eslint + svelte-check + vite build
```

## License

MIT — lihat [LICENSE](./LICENSE).
