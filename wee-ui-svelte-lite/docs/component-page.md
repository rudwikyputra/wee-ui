# Cara menambah halaman komponen di /docs

Panduan ini untuk siapa pun (orang atau agent) yang menambah komponen baru ke Wee UI Lite. Satu komponen = satu folder. Navigasi docs terisi otomatis, jadi PR yang berjalan bersamaan tidak saling bentrok di file navigasi.

## 1. Komponennya

1. Tulis komponen di `src/lib/components/ui/<Nama>.svelte` (runes, `cn()`, token Wee UI, lihat `Button.svelte`).
2. Export di `src/lib/components/ui/index.ts`, **di akhir grup kategorinya sendiri** (Forms and input, Overlay, Feedback, Navigation, Data display).
3. Tambah item jsrepo di file kategorinya: `registry/ui-forms.ts`, `ui-overlay.ts`, `ui-feedback.ts`, `ui-navigation.ts` atau `ui-display.ts`. Jangan edit `jsrepo.config.ts` atau `registry.json` dengan tangan.
4. Jalankan `bun run registry:build`. Kalau `registry.json` bentrok saat rebase, ambil versi mana saja lalu jalankan perintah itu lagi.

## 2. Halamannya

Salin folder `src/routes/docs/components/button/` lalu ganti isinya:

```
src/routes/docs/components/<slug>/
├── meta.ts          # data halaman (tipe ComponentMeta)
├── +page.svx        # isi halaman (mdsvex)
└── examples/
    ├── Demo.svelte  # contoh utama di atas halaman
    └── ...svelte    # satu file per varian atau contoh
```

- `<slug>` = nama folder = `meta.slug` = URL `/docs/components/<slug>`, huruf kecil dengan tanda hubung (`slide-over-drawer`).
- `meta.ts` mengekspor `meta: ComponentMeta` (lihat `src/lib/docs/types.ts`). `category` menentukan grup di sidebar: `forms`, `overlay`, `feedback`, `navigation`, `display`. `tier` = `lite` atau `pro`.
- Halaman muncul di sidebar, pencarian (⌘K), indeks `/docs/components` dan tombol sebelumnya/berikutnya begitu `meta.ts` ada.

## 3. Contoh (examples)

Setiap contoh adalah file `.svelte` biasa yang import komponen dengan `#lib/components/ui/<Nama>.svelte`. Di `+page.svx` import dengan query `?example`:

```svelte
<script lang="ts">
	import demo from './examples/Demo.svelte?example';
</script>

<ComponentPreview example={demo} />
```

`?example` memberi `{ component, code, html }`: komponen hidup untuk tab Preview dan kode yang di-highlight saat build untuk tab Code, dari file yang sama, jadi kode tidak pernah beda dengan demo. `?highlight` memberi `{ code, html }` saja (dipakai untuk source komponen di tab Manual). Plugin-nya ada di `vite/docs-code.ts`.

Pakai `align="start"` di `ComponentPreview` untuk contoh lebar seperti tabel.

## 4. Urutan bagian di +page.svx

Ikuti urutan yang sama di semua halaman:

1. `<ComponentPreview example={demo} />`
2. `## Installation` → `<InstallTabs {meta} {source} />`
3. `## Usage` → blok kode ```svelte (import pakai `$lib/...`, seperti di project pengguna)
4. `## Variants` → `### <nama varian>` + `ComponentPreview`
5. `## Examples` → contoh nyata
6. `## API Reference` → `<ApiReference {meta} />`
7. `## Accessibility` → `<A11yReference {meta} />`
8. `## Theming` → `<ThemeTokens {meta} />`

Bagian Variants atau Examples boleh dilewati kalau memang tidak ada isinya; urutan sisanya tetap.

Judul halaman, deskripsi, badge Lite/Pro dan link Source dibuat otomatis oleh `src/routes/docs/components/+layout.svelte` dari `meta.ts`. Jangan tulis `# Judul` sendiri.

## 5. Cek sebelum PR

```bash
bun run format && bun run lint && bun run registry:build && bun run verify
BASE_PATH=/wee-ui bun run build
```

Buka halamannya di `bun run dev` dalam mode light dan dark, lalu coba dengan keyboard saja.
