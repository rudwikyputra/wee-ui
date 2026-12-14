# DESIGN.md — Wee UI Brand & Design System

**Wee UI** — *Tiny footprint, big personality.*
Sistem desain **Playful Minimalism** dengan identitas visual **Wave Spark** dan palet **Full Teal Flow (`#069494`)**.

---

## 1. Identitas Visual & Logo

### Icon: Wave Spark
- Huruf `W` berkurva organik dengan gradien horizontal teal + titik *spark* amber di puncak tengah.
- Aset vektor tersedia di `wee-ui-svelte-lite/src/lib/assets/brand/`:
  - `wee-icon-light.svg` (Warm Paper / light surfaces)
  - `wee-icon-dark.svg` (Deep Charcoal / dark surfaces)
  - `wee-icon-mono.svg` (monokrom `currentColor`)
- Favicon & touch icons di `wee-ui-svelte-lite/static/`: `favicon.svg`, `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`.

### Wordmark: `[W]ee UI` — Floating Superscript (Airy Index)
Wordmark horizontal pure-vector yang memadukan Wave Spark sebagai `W` dengan huruf `ee` dan `UI` bergaya *geometric rounded sans*, serta tanda edisi bergaya **Floating Superscript (Airy Index)**:

| Edisi | Label | Aksen Light | Aksen Dark | Aset SVG |
| --- | --- | --- | --- | --- |
| **Core** | `Wee UI` | `#069494` | `#20CFCB` | `wee-ui-{light,dark,mono}.svg` |
| **Lite** | `Wee UI •LITE` | `#069494` / `#057070` | `#2DD4BF` / `#5EEAD4` | `wee-ui-lite-{light,dark,mono}.svg` |
| **Pro** | `Wee UI ✦PRO` | `#F59E0B` / `#B45309` | `#FBBF24` / `#FDE68A` | `wee-ui-pro-{light,dark,mono}.svg` |
| **SaaS** | `Wee UI ◆SAAS` | `#0EA5E9` / `#0369A1` | `#38BDF8` / `#7DD3FC` | `wee-ui-saas-{light,dark,mono}.svg` |

### Komponen `<WeeBrand />`
Gunakan `src/lib/components/layout/WeeBrand.svelte` untuk merender icon atau wordmark secara responsif terhadap light/dark mode (`dark:hidden` + `hidden dark:block`) tanpa FOUC saat SSR/prerender.

---

## 2. Palet Warna — Full Teal Flow (`#069494`)

### Surface & Brand Tokens (`src/app.css`)

| Token Tailwind | CSS Variable | Light Mode (*Warm Paper*) | Dark Mode (*Deep Charcoal*) | Kegunaan |
| --- | --- | --- | --- | --- |
| `bg-background` | `--background` | `#FAFAF9` | `#0E0E11` | Kanvas halaman utama |
| `bg-surface` | `--surface` | `#FFFFFF` | `#16161A` | Card, sidebar, header, dialog, popover |
| `bg-surface-subtle` | `--surface-subtle` | `#F4F4F2` | `#1F1F24` | Input container, segmented pill, hover surface |
| `text-foreground` | `--foreground` | `#073B3A` | `#E6FAF8` | Teks utama dan heading |
| `text-muted-foreground` | `--muted-foreground` | `#5B7473` | `#8DA6A5` | Deskripsi, label sekunder, placeholder |
| `border-border` | `--border` | `#E4E4E7` | `#27272E` | Hairline border `1px` pemisah permukaan |
| `bg-primary` | `--primary` | `#069494` | `#20CFCB` | Aksi utama, fokus, indikator aktif |
| `bg-primary-hover` | `--primary-hover` | `#057878` | `#14B8B4` | Hover aksi utama |
| `text-primary-tint` | `--primary-tint` | `#12B8B8` | `#67E8F9` | Highlight ujung gradien `W–ee` |
| `text-primary-ink` | `--primary-ink` | `#084C4C` | `#CCFBF1` | Teks aksen `UI` berkontras tinggi |
| `text-primary-foreground` | `--primary-foreground` | `#FFFFFF` | `#062828` | Teks di atas `bg-primary` |
| `text-brand-spark` | `--brand-spark` | `#F59E0B` | `#FBBF24` | Titik spark Wave Spark |

### Gradien Wordmark `W–ee`
- **Light:** `linear-gradient(90deg, #057878 0%, #069494 55%, #12B8B8 100%)`
- **Dark:** `linear-gradient(90deg, #0A9E9E 0%, #20CFCB 55%, #67E8F9 100%)`

### Aksen Edisi & Pop Accents
- **Edition tokens:** `--edition-lite` (`#069494` / `#2DD4BF`), `--edition-pro` (`#F59E0B` / `#FBBF24`), `--edition-saas` (`#0EA5E9` / `#38BDF8`).
- **Playful Pop Accents (Status, Badge, Chart):**
  - `pop-mint`: `#10B981` (Sukses / Positif)
  - `pop-amber`: `#F59E0B` (Peringatan / Pending / Spark)
  - `pop-coral`: `#F43F5E` (Destructive / Error)
  - `pop-sky`: `#0EA5E9` (Info / Target Series)

---

## 3. Tipografi, Radius & Mikro-Interaksi

- **UI & Heading:** `Plus Jakarta Sans`, fallback `Outfit`, `system-ui`, `sans-serif` dengan `tracking-tight` untuk heading.
- **Angka & Kode:** `JetBrains Mono` dengan `font-mono tabular-nums` wajib untuk angka KPI, nominal, ID, timestamp, counter, dan pagination.
- **Border Radius:**
  - `rounded-xl` (`1rem`) untuk Card, Dialog, Popover, Menu, Alert.
  - `rounded-lg` (`0.75rem`) untuk Button, Input, Select, Tab, Nav item.
  - `rounded-full` untuk Badge, Avatar, Switch, Slider thumb.
- **Tactile Micro-Interactions:**
  - Tombol dan item navigasi menggunakan `active:scale-[0.98] transition-all duration-150`.
  - Hormati `prefers-reduced-motion` (`motion-reduce:animate-none` / `motion-reduce:transition-none`).
- **Layered Surfaces:** Kontras antar permukaan dibentuk dengan perbedaan tone (`background` → `surface` → `surface-subtle`) dan hairline border `1px`, bukan bayangan berat.
