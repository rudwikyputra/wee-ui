# Toast store sendiri dengan Svelte 5 runes

Tanggal: 2026-12-13 · Diputuskan: Rudwiky Putra · Issue: https://github.com/rudwikyputra/wee-ui/issues/40

## Konteks

Wee UI Lite membutuhkan komponen notifikasi `Toast` yang mendukung varian status (`default`, `success`, `error`, `warning`, `info`, `loading`), `toast.promise()`, tombol aksi (`Undo`), 6 posisi layar, pause-on-hover, serta aman terhadap SSR dan mounting ganda di halaman dokumentasi. Perlu diputuskan apakah memakai paket eksternal seperti `svelte-sonner` atau membangun store Svelte 5 runes dan komponen UI sendiri.

## Keputusan

1. Membangun store reaktif berbasis Svelte 5 runes (`$state`) di `src/lib/components/ui/toast.svelte.ts` dan komponen host `<Toast />` di `src/lib/components/ui/Toast.svelte` memakai transisi bawaan Svelte (`fly` dan `fade`) serta ikon `lucide-svelte`.
2. Menaruh `toast.svelte.ts` berdampingan dengan `Toast.svelte` di `src/lib/components/ui/` dalam satu item jsrepo (`toast`), sehingga pengguna mendapat kedua file sekaligus tanpa dependency runtime tambahan.
3. Menyediakan mekanisme deduplikasi host (`registerToastHost` / `unregisterToastHost`) di store agar meskipun `<Toast />` ter-mount di layout aplikasi maupun di beberapa preview contoh sekaligus, hanya satu host aktif yang me-render stack toast.

## Alternatif yang ditolak

- **Menggunakan `svelte-sonner`**: ditolak karena menambah dependency eksternal ke project pengguna, DOM serta styling bawaannya berada di luar kepemilikan penuh token Tailwind v4 Wee UI (`surface`, `border`, `pop-mint`, `pop-coral`, `pop-amber`, `pop-sky`), dan kurang transparan untuk pola copy-paste jsrepo.
- **Memakai Bits UI**: Bits UI v2 tidak menyediakan primitif Toast tersendiri; menambah wrapper eksternal lain bertentangan dengan prinsip bundle ringan Wee UI Lite.
- **Memisah store ke `src/lib/stores/toast.svelte.ts`**: ditolak agar komponen `Toast` dan store-nya membentuk satu unit mandiri di folder `ui/` dengan import relatif `./toast.svelte.ts`, sehingga mudah disalin manual maupun dikelola jsrepo.

## Akibat

- Nol dependency npm baru: `Toast` hanya memakai `svelte/transition`, `lucide-svelte`, dan helper `cn` yang sudah menjadi fondasi Wee UI Lite.
- Tim dan pengguna memiliki kendali penuh atas token warna, animasi `prefers-reduced-motion`, timer pause-on-hover, `toast.promise()`, serta peran ARIA (`role="status"` / `role="alert"`).
- Komponen `Toast.svelte` dan `toast.svelte.ts` harus disalin berpasangan bila di-install secara manual tanpa jsrepo.
