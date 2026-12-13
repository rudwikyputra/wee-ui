# Arsitektur Awal Wee UI (`wee-ui-svelte-lite`)

Tanggal: 2026-12-13 · Diputuskan: Rudwiky Putra · Status: Diterima

## Konteks

Dibutuhkan pondasi dashboard UI kit dan boilerplate SvelteKit yang ringan, cepat diadopsi oleh indie hacker maupun tim kecil, sekaligus memiliki identitas visual yang hangat (_Playful Minimalism_) serta jalur pemisahan yang jelas antara versi open-source (`wee-ui-svelte-lite`) dan komersial (`wee-ui-svelte-pro`).

## Keputusan

1. **Svelte 5 Runes & Tailwind CSS v4**: Seluruh komponen memakai sintaks Svelte 5 modern (`$props`, `$state`, `$derived`, `$effect`, `$bindable`, `Snippet`) dan tema Tailwind CSS v4 berbasis `@theme` serta CSS variables di `src/app.css`.
2. **Bits UI v2 & LayerChart v2**: Primitif aksesibel (`Dialog`, `Tabs`, `DropdownMenu`) menggunakan `bits-ui`, sedangkan visualisasi data (`KpiSparkline`, `RevenueChart`) menggunakan `layerchart` (mode client render `ssr={false}` dalam container berdimensi tetap agar aman terhadap SSR SvelteKit).
3. **Subpath Imports `#lib/*` & Kompatibilitas Multi-Package-Manager**: Menggunakan `#lib/*` sesuai standar SvelteKit 3.2 dengan `bun` sebagai primary runner namun `package.json` tetap kompatibel penuh dengan `npm` dan `pnpm`.
4. **Pemisahan Lisensi Per Subfolder**: `wee-ui-svelte-lite/` memiliki file `LICENSE` MIT tersendiri agar mudah didistribusikan secara publik maupun di-clone melalui `degit` tanpa mencampurkan lisensi dengan modul komersial di masa depan.

## Alternatif yang ditolak

- **Tailwind CSS v3 (`tailwind.config.js`)**: Ditolak karena Tailwind v4 `@theme` lebih ringkas untuk tokenisasi warna _Playful Minimalism_ dan selaras dengan LayerChart v2.
- **Menaruh seluruh backend (Drizzle + MySQL + Better-Auth) di Fase 1 Lite**: Ditolak agar fokus Fase 1 tetap ringan sebagai UI kit murni; integrasi full-stack dijadwalkan pada Fase 2.

## Akibat

- Seluruh komponen selanjutnya di repo ini wajib mengikuti Svelte 5 Runes mode dan konvensi import `#lib/...` dengan ekstensi file eksplisit (`.ts`/`.svelte`).
- Pemeriksaan kualitas kode dikunci oleh `bun run lint` dan `bun run verify` di GitHub Actions CI.
