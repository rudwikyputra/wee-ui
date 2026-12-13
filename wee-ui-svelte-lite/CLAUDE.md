# CLAUDE.md

**Wee UI (`wee-ui-svelte-lite`)** — Dashboard UI kit & boilerplate modern dengan karakter **Playful Minimalism**.
Stack: SvelteKit, Svelte 5 Runes (`$state`, `$derived`, `$effect`, `$props`), Tailwind CSS v4 (`@theme` di `src/app.css`), Lucide Svelte, TypeScript, Bun (tetap kompatibel dengan `npm`/`pnpm`).

## Commands

```bash
bun run dev       # http://localhost:5173
bun run build
bun run check     # svelte-check
bun run lint      # prettier --check . && eslint .
bun run format    # prettier --write .
bun run verify    # eslint . && svelte-check && vite build
```

## Konvensi Kode

- Wajib sintaks **Svelte 5 Runes** (`$props`, `$state`, `$derived`, `$effect`, `Snippet`). Hindari `export let` dan `$:`.
- Gunakan `cn()` dari `#lib/utils/cn` untuk class merging.
- Gunakan design token Wee UI (`bg-background`, `bg-surface`, `bg-surface-subtle`, `border-border`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `pop-mint`, `pop-amber`, `pop-coral`, `pop-sky`).
- Angka KPI, ID, dan timestamp wajib pakai `font-mono tabular-nums`.
- Elemen interaktif (tombol, nav item) menggunakan mikro-interaksi tactile `active:scale-[0.98] transition-all duration-150`.
- Keputusan arsitektur penting dicatat sebagai ADR di `docs/decisions/`.
