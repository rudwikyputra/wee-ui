# Docs site di /docs dengan mdsvex

Tanggal: 2026-12-13 · Diputuskan: Rudwiky Putra · Issue: https://github.com/rudwikyputra/wee-ui/issues/8

## Konteks

Wee UI butuh halaman docs per komponen (penjelasan, varian, contoh, kode, API, aksesibilitas) dan halaman panduan (introduction, installation). Fase 1, 2 dan 3 akan menambah banyak komponen secara paralel, sering oleh agent yang berbeda, jadi struktur docs harus gampang disalin dan jarang bentrok saat merge.

## Keputusan

1. Docs digabung ke situs demo di route `/docs`, ditulis dengan **mdsvex** (`.svx`), didaftarkan sebagai plugin Vite di `vite.config.ts`.
2. Satu folder per komponen: `src/routes/docs/components/<slug>/` berisi `meta.ts`, `+page.svx` dan `examples/*.svelte`. Navigasi dibangun otomatis lewat `import.meta.glob` atas `meta.ts`, bukan daftar manual.
3. Contoh adalah file `.svelte` yang di-import dengan `?example` (komponen + kode yang di-highlight saat build) lewat plugin `vite/docs-code.ts`, memakai highlighter bawaan mdsvex. Tidak ada highlighter di browser.
4. Item jsrepo dipecah per kategori di `registry/*.ts`; `jsrepo.config.ts` hanya menggabungkan. Export di `ui/index.ts` dikelompokkan per kategori.
5. Dua komponen baru masuk registry: `CodeBlock` dan `Kbd`.

## Alternatif yang ditolak

- **Situs docs terpisah (repo atau app lain)**: ditolak, Wee memilih digabung supaya demo dan docs satu deploy.
- **Halaman `.svelte` biasa tanpa mdsvex**: ditolak, prosa panjang lebih enak ditulis di Markdown.
- **Import `?raw` + highlight di browser (Shiki)**: ditolak, menambah JavaScript di client dan kedip saat load. Highlight saat build lebih ringan.
- **Satu file navigasi yang diedit tiap PR**: ditolak, PR paralel pasti bentrok di file itu.

## Akibat

- Menambah komponen = menambah satu folder, satu item di `registry/<kategori>.ts` dan satu export di grupnya. Panduan: `docs/component-page.md`.
- `registry.json` tetap file hasil build; kalau bentrok, jalankan ulang `bun run registry:build`.
- Showcase lama `/components` tetap ada untuk sementara; link "Docs" ditambah di sidebar app.
