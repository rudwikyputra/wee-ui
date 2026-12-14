# Pemisahan Repo Komersial `wee-ui-pro` & Strategi Rilis Sprint 2–3

Tanggal: 2026-12-14 · Diputuskan secara otonom (AFK mode) · Status: Diterima

## Konteks

Setelah Sprint 1 (`wee-ui-svelte-lite`) dan Sprint 2 (`wee-ui-svelte-pro`) selesai diverifikasi secara fungsional maupun di browser, dibutuhkan keputusan mengenai:
1. Di mana source code komersial `wee-ui-svelte-pro` harus disimpan dan dirilis.
2. Bagaimana struktur integrasi Sprint 3 di `wee-svelte-boilerplate`.

## Asumsi

- `rudwikyputra/wee-ui` berstatus **public** dan berlisensi **MIT** untuk `wee-ui-svelte-lite`.
- `wee-ui-svelte-pro` ditujukan untuk dijual secara komersial (Gumroad / Polar.sh) dengan lisensi Personal & Team, sehingga source code dan private `jsrepo` registry-nya tidak boleh terekspos di repo publik.
- `rudwikyputra/wee-svelte-boilerplate` adalah repo pondasi backend (SvelteKit + Drizzle ORM MySQL + Better-Auth + RBAC) yang siap menerima layer UI dari Wee UI.

## Keputusan

1. **Repo Private Terpisah (`rudwikyputra/wee-ui-pro`)**:
   - Membuat repository GitHub **private** baru bernama `rudwikyputra/wee-ui-pro` dan merilis tag `v0.1.0` di sana.
   - Menghapus folder untracked `wee-ui-svelte-pro/` dari working tree `rudwikyputra/wee-ui` agar repo publik tetap bersih dan murni MIT (`wee-ui-svelte-lite` + dokumentasi).
2. **Standarisasi `wee-svelte-boilerplate` (Sprint 3)**:
   - Meng-upgrade `wee-svelte-boilerplate` dari Tailwind CSS v3 ke **Tailwind CSS v4** (`@tailwindcss/vite`) dan menyematkan design system Wee UI (`styles.css`, `Plus Jakarta Sans`, `JetBrains Mono`) secara self-contained.
   - Menghubungkan UI Auth, RBAC Sidebar/Route Guard, User/Role CRUD, Audit Log, dan Billing/Subscription flow secara end-to-end dengan **Better-Auth** dan **Drizzle ORM** (dengan fallback/seed yang aman agar aplikasi tetap bisa dirender & diuji meski tanpa koneksi MySQL aktif saat UI preview).

## Akibat

- Pembeli Pro nantinya cukup diundang ke repo private `rudwikyputra/wee-ui-pro` (atau diberikan akses ke private `jsrepo` registry).
- Seluruh keputusan dan hasil QA browser dicatat untuk ditinjau bersama.
