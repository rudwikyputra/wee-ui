# Wee UI

> **Tiny footprint, big personality.**

[![Svelte 5](https://img.shields.io/badge/Svelte-5%20Runes-FF3E00?style=flat-square&logo=svelte&logoColor=white)](https://svelte.dev)
[![SvelteKit 3](https://img.shields.io/badge/SvelteKit-3-FF3E00?style=flat-square&logo=svelte&logoColor=white)](https://svelte.dev/docs/kit)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Bits UI v2](https://img.shields.io/badge/Bits%20UI-v2-18181B?style=flat-square)](https://bits-ui.com)
[![LayerChart v2](https://img.shields.io/badge/LayerChart-v2-6D28D9?style=flat-square)](https://www.layerchart.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](./wee-ui-svelte-lite/LICENSE)
[![CI](https://github.com/rudwikyputra/wee-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/rudwikyputra/wee-ui/actions/workflows/ci.yml)

Dashboard UI kit & SaaS boilerplate modern untuk **SvelteKit (Svelte 5 Runes)** dan **Tailwind CSS v4** dengan karakter **Playful Minimalism** — memadukan ketenangan struktur ala *Linear* dan *Raycast* dengan sentuhan hangat, warna aksen pop, dan mikro-interaksi *tactile*.

---

## Live Demo & Hosted Registry

- **Analytics Overview Demo:** https://rudwikyputra.github.io/wee-ui/
- **Interactive Components Showcase:** https://rudwikyputra.github.io/wee-ui/components
- **Hosted `jsrepo` Registry:** `https://rudwikyputra.github.io/wee-ui/r`

*(Catatan: GitHub Pages aktif setelah repository `rudwikyputra/wee-ui` diset ke **Public** dan workflow [Deploy GitHub Pages](./.github/workflows/deploy-pages.yml) selesai berjalan.)*

---

## Mengapa Wee UI? ("Playful Minimalism")

- **Layered Surfaces & Hairline Borders:** Kontras halus antar permukaan (`Warm Paper` di light mode, `Deep Charcoal` di dark mode) dengan border `1px` tanpa bayangan berlebihan.
- **Tactile Micro-Interactions:** Tekan tombol dengan respons `active:scale-[0.98]`, sidebar collapsible (`240px` <-> `64px`), transisi `fade`/`scale`/`fly` dari Svelte 5, dan indikator menu aktif bergaya pill.
- **Data-Ready Typography:** `Plus Jakarta Sans` untuk UI & heading (`tracking-tight`), dipadukan `JetBrains Mono` (`tabular-nums`) untuk angka KPI, nominal invoice, dan timestamp agar kolom angka lurus sempurna.
- **100% Source-Owned:** Tarik satuan via **`jsrepo`** ke codebase kamu atau pakai langsung sebagai starter boilerplate — tanpa terkurung library hitam di `node_modules`.

---

## Packages & Roadmap

| Package / Fase | Status | Lisensi | Cakupan |
| --- | --- | --- | --- |
| [`wee-ui-svelte-lite/`](./wee-ui-svelte-lite) | **Siap Pakai (v0.1.0)** | MIT | Design system, App Shell, 8 UI primitives, 5 dashboard blocks, `jsrepo` registry (21 item), Overview (`/`), & Showcase (`/components`) |
| `wee-ui-svelte-pro/` | Segera Hadir | Komersial ($25 / $199) | `DataTablePro` (search, sort, filter pills, bulk bar), `/customers`, `/billing`, `/settings`, & `(auth)` dengan validasi **Zod** |
| **Fase 2 — Full-Stack Boilerplate** | Planned | Komersial | Integrasi Drizzle ORM (MySQL/MariaDB), Better-Auth, RBAC multi-tenant, dan payment flow |

---

## Quick Start

### Opsi 1 — Pakai di Project SvelteKit Existing (`jsrepo` CLI)

Tarik komponen yang kamu butuhkan langsung ke `src/lib/` (dependensi seperti `bits-ui`, `layerchart`, `lucide-svelte`, `clsx`, dan `tailwind-merge` akan terpasang otomatis):

```bash
# Dari hosted GitHub Pages registry (setelah Pages aktif)
bun x jsrepo init https://rudwikyputra.github.io/wee-ui/r

# Atau langsung dari GitHub repo (jika repo bersifat public / akses terautentikasi)
bun x jsrepo init github/rudwikyputra/wee-ui/wee-ui-svelte-lite

# Tambah komponen & blocks secara selektif
bun x jsrepo add button card dialog kpi-sparkline revenue-chart
```

### Opsi 2 — Mulai Project Baru dari Template (`degit`)

```bash
bun x degit rudwikyputra/wee-ui/wee-ui-svelte-lite my-dashboard
cd my-dashboard
bun install   # atau npm install / pnpm install
bun run dev
```

### Opsi 3 — Jalankan Lokal dari Monorepo Ini

```bash
cd wee-ui-svelte-lite
bun install
bun run dev
```

Buka `http://localhost:5173`.

---

## Struktur Repository

```text
wee-ui/
├── .github/workflows/
│   ├── ci.yml                # Lint, jsrepo build, typecheck, & Vite production build
│   └── deploy-pages.yml      # Build static site + hosted jsrepo registry -> GitHub Pages
├── wee-ui-svelte-lite/       # Open-source dashboard UI kit & jsrepo registry (MIT)
│   ├── docs/decisions/       # Architecture Decision Records (ADR)
│   ├── jsrepo.config.ts      # Konfigurasi 21 item registry jsrepo v3
│   ├── registry.json         # Manifest registry untuk GitHub / fs provider
│   ├── LICENSE               # MIT License
│   └── README.md             # Dokumentasi lengkap developer & token reference
└── README.md
```

---

## Dokumentasi Lanjutan

- **[Dokumentasi Lengkap `wee-ui-svelte-lite`](./wee-ui-svelte-lite/README.md)** — Katalog 21 item `jsrepo`, panduan token warna & tipografi, setup manual, dan deployment static.
- **[CLAUDE.md](./wee-ui-svelte-lite/CLAUDE.md)** — Konvensi kode Svelte 5 Runes, `#lib/*`, dan perintah verifikasi.
- **[ADR 0001 — Arsitektur Awal](./wee-ui-svelte-lite/docs/decisions/20261213-0001-arsitektur-awal-wee-ui-lite.md)** — Catatan keputusan arsitektur awal.
